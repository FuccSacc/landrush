'use strict';
// Build-time registry snapshot. Real RDAP reads at build, cached to disk for a
// few hours, rendered into the page as static entries. Gives a crawler (and a
// reader with JS off) actual names and actual owners instead of a widget.

const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'data', 'snapshot.json');
const TTL = 6 * 60 * 60 * 1000;
const GAP = 130;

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

const PARK = [
  'sedoparking', 'parkingcrew', 'bodis', 'above.com', 'parklogic', 'afternic',
  'dan.com', 'hugedomains', 'domainmarket', 'buydomains', 'parked.com',
  'uniregistry', 'rookmedia', 'sav.com', 'namebright', 'underconstruction',
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const gates = new Map();

let cache = {};
try { cache = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { cache = {}; }

const fresh = (entry) => entry && Date.now() - entry.at < TTL;

function vcardName(ent) {
  const v = ent && ent.vcardArray && ent.vcardArray[1];
  if (!Array.isArray(v)) return null;
  const fn = v.find((row) => row[0] === 'fn');
  if (fn && fn[3]) return String(fn[3]);
  const org = v.find((row) => row[0] === 'org');
  return org && org[3] ? String(org[3]) : null;
}

async function acquire(host) {
  for (;;) {
    const g = gates.get(host) || { last: 0, until: 0 };
    const now = Date.now();
    const wait = Math.max(0, g.until - now, g.last + GAP - now);
    if (wait === 0) { g.last = now; gates.set(host, g); return; }
    await sleep(Math.min(wait, 700));
  }
}

function backoff(host, header) {
  const g = gates.get(host) || { last: 0, until: 0 };
  const secs = Number(header);
  g.until = Date.now() + (Number.isFinite(secs) && secs > 0 ? Math.min(secs * 1000, 8000) : 1500);
  gates.set(host, g);
}

async function query(name) {
  const tld = name.split('.').pop();
  const base = RDAP[tld];
  if (!base) return { name, status: 'unverified' };
  const host = new URL(base).host;

  for (let attempt = 1; attempt <= 3; attempt++) {
    await acquire(host);
    try {
      const r = await fetch(base + encodeURIComponent(name), {
        redirect: 'follow',
        headers: { accept: 'application/rdap+json', 'user-agent': 'Landrush/1.0 (+https://fuccsacc.github.io/landrush/)' },
        signal: AbortSignal.timeout(9000),
      });
      if (r.status === 404) return { name, status: 'available' };
      if (r.status === 429) { backoff(host, r.headers.get('retry-after')); continue; }
      if (!r.ok) return { name, status: 'unknown' };
      const json = await r.json();
      if (json.errorCode === 404) return { name, status: 'available' };
      let registrar = null;
      for (const ent of json.entities || []) {
        if ((ent.roles || []).includes('registrar')) { registrar = vcardName(ent); break; }
      }
      let created = null;
      for (const ev of json.events || []) if (ev.eventAction === 'registration') created = ev.eventDate;
      const ns = (json.nameservers || []).map((n) => String(n.ldhName || '').toLowerCase()).filter(Boolean);
      const parked = ns.length > 0 && ns.every((h) => PARK.some((p) => h.includes(p)));
      const status = (json.status || []).some((s) => /pendingdelete|redemptionperiod|pendingrestore/i.test(s))
        ? 'dropping' : 'taken';
      return { name, status, registrar, created, parked, at: Date.now() };
    } catch {
      if (attempt === 3) return { name, status: 'unknown' };
      await sleep(500);
    }
  }
  return { name, status: 'unknown' };
}

async function one(name) {
  const hit = cache[name];
  if (fresh(hit)) return hit;
  const res = await query(name);
  cache[name] = { ...res, at: Date.now() };
  return cache[name];
}

// Fetch a block of names with a little parallelism across registries.
async function many(names, concurrency = 5) {
  const out = new Array(names.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, names.length) }, async () => {
      while (i < names.length) {
        const idx = i++;
        out[idx] = await one(names[idx]);
      }
    })
  );
  return out;
}

function save() {
  const cutoff = Date.now() - 3 * 24 * 60 * 60 * 1000;
  const trimmed = {};
  for (const [k, v] of Object.entries(cache)) if (v.at > cutoff) trimmed[k] = v;
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(trimmed));
}

exports.many = many;
exports.save = save;
exports.at = () => Date.now();
