// Registry truth, straight from the registry, in the browser.
//
// Verified before build with curl, one name per TLD: every endpoint below
// answers RDAP over HTTPS with `access-control-allow-origin: *` on both the 200
// record and the 404 that means "nothing registered". That is what makes a
// static page able to read a register at all — no server, no key, no quota.
//
// Where a registry publishes no usable endpoint the query falls back to the
// rdap.org redirector, which also 404s for names it has no bootstrap for. Those
// 404s are labelled unverified rather than available, because a bootstrap miss
// is not the registry saying "free".

const RDAP = {
  com: 'https://rdap.verisign.com/com/v1/domain/',
  net: 'https://rdap.verisign.com/net/v1/domain/',
  dev: 'https://pubapi.registry.google/rdap/domain/',
  app: 'https://pubapi.registry.google/rdap/domain/',
  xyz: 'https://rdap.centralnic.com/xyz/domain/',
  io: 'https://rdap.identitydigital.services/rdap/domain/',
  ai: 'https://rdap.identitydigital.services/rdap/domain/',
  studio: 'https://rdap.identitydigital.services/rdap/domain/',
};

const BOOT = 'https://rdap.org/domain/';
const TTL = 10 * 60 * 1000;
const MAX = 600;
const GAP = 140;

const cache = new Map();
const inflight = new Map();
const gates = new Map(); // host -> { last, until }

const PARK = [
  'sedoparking', 'parkingcrew', 'bodis', 'above.com', 'parklogic', 'afternic',
  'dan.com', 'hugedomains', 'domainmarket', 'buydomains', 'parked.com',
  'uniregistry', 'rookmedia', 'sav.com', 'namebright', 'perfectdomain',
  'domainspricedright', 'undeveloped',
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function cacheGet(k) {
  const hit = cache.get(k);
  if (!hit) return null;
  if (Date.now() - hit.t > TTL) { cache.delete(k); return null; }
  return hit.v;
}
function cacheSet(k, v) {
  if (cache.size > MAX) cache.delete(cache.keys().next().value);
  cache.set(k, { t: Date.now(), v });
}

function vcardName(ent) {
  const v = ent && ent.vcardArray && ent.vcardArray[1];
  if (!Array.isArray(v)) return null;
  const fn = v.find((row) => row[0] === 'fn');
  if (fn && fn[3]) return String(fn[3]);
  const org = v.find((row) => row[0] === 'org');
  return org && org[3] ? String(org[3]) : null;
}

function summarize(name, json) {
  const out = {
    name, status: 'taken', owner: null, created: null, expires: null,
    registrar: null, nameservers: [], statuses: [], parked: false,
  };
  for (const ent of json.entities || []) {
    const roles = ent.roles || [];
    if (roles.includes('registrar') && !out.registrar) out.registrar = vcardName(ent);
    if (roles.includes('registrant') && !out.owner) out.owner = vcardName(ent);
  }
  for (const ev of json.events || []) {
    if (ev.eventAction === 'registration') out.created = ev.eventDate || null;
    if (ev.eventAction === 'expiration') out.expires = ev.eventDate || null;
  }
  out.nameservers = (json.nameservers || []).map((n) => String(n.ldhName || '').toLowerCase()).filter(Boolean);
  out.parked = out.nameservers.length > 0 && out.nameservers.every((h) => PARK.some((p) => h.includes(p)));
  out.statuses = (json.status || []).map((s) => String(s).toLowerCase());
  if (out.statuses.some((s) => /pendingdelete|redemptionperiod|pendingrestore|pendingcreate/.test(s))) {
    out.status = 'dropping';
  }
  if (!out.owner || /redacted|privacy|withheld|not disclosed|stats protect/i.test(out.owner)) out.owner = null;
  return out;
}

function endpoint(fqdn) {
  const tld = fqdn.split('.').pop().toLowerCase();
  return { url: (RDAP[tld] || BOOT) + encodeURIComponent(fqdn), direct: Boolean(RDAP[tld]) };
}

// One lane per registry host: a gap between requests, and a back-off the whole
// lane respects when a 429 arrives.
async function acquire(host) {
  for (;;) {
    const g = gates.get(host) || { last: 0, until: 0 };
    const now = Date.now();
    const wait = Math.max(0, g.until - now, g.last + GAP - now);
    if (wait === 0) { g.last = now; gates.set(host, g); return; }
    await sleep(Math.min(wait, 800));
  }
}

function backoff(host, headerValue) {
  const g = gates.get(host) || { last: 0, until: 0 };
  const secs = Number(headerValue);
  g.until = Date.now() + (Number.isFinite(secs) && secs > 0 ? Math.min(secs * 1000, 8000) : 1200);
  gates.set(host, g);
}

async function query(fqdn) {
  const { url, direct } = endpoint(fqdn);
  const host = new URL(url).host;

  for (let attempt = 1; attempt <= 3; attempt++) {
    await acquire(host);
    try {
      const r = await fetch(url, {
        redirect: 'follow',
        headers: { accept: 'application/rdap+json, application/json;q=0.9' },
        signal: AbortSignal.timeout(8000),
      });
      if (r.status === 404) {
        // A 404 from the bootstrap itself means "no mapping", not "free".
        const viaBootstrap = !direct && new URL(r.url).host === 'rdap.org';
        return { name: fqdn, status: viaBootstrap ? 'unverified' : 'available' };
      }
      if (r.status === 429) { backoff(host, r.headers.get('retry-after')); continue; }
      if (!r.ok) return { name: fqdn, status: 'unknown', code: r.status };
      const json = await r.json().catch(() => null);
      if (!json) return { name: fqdn, status: 'unknown', code: 'json' };
      if (json.errorCode === 404) return { name: fqdn, status: 'available' };
      return summarize(fqdn, json);
    } catch (e) {
      if (attempt === 3) {
        return { name: fqdn, status: 'unknown', code: e.name === 'TimeoutError' ? 'timeout' : 'neterr' };
      }
      await sleep(500);
    }
  }
  return { name: fqdn, status: 'unknown', code: '429' };
}

export async function check(fqdn) {
  const k = fqdn.toLowerCase();
  const hit = cacheGet(k);
  if (hit) return hit;
  if (inflight.has(k)) return inflight.get(k);
  const p = query(k)
    .then((res) => { cacheSet(k, res); return res; })
    .finally(() => inflight.delete(k));
  inflight.set(k, p);
  return p;
}

// Bounded fan-out. Direct registry endpoints take six at a time; the read is
// paced by acquire(), so this stays inside burst limits while a 24-name sweep
// finishes in a couple of seconds.
export async function checkAll(list, onResult, limit = 6) {
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, list.length) }, async () => {
      while (i < list.length) {
        const idx = i++;
        const res = await check(list[idx]);
        if (onResult) onResult(res, idx);
      }
    })
  );
}

export function forget() { cache.clear(); }
