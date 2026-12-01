// The checker. Generate, render pending rows, let the registry answer each one.
// Every live verdict carries the registrar links; that is where the site earns.

import { CONFIG } from '../../config.js';
import { ordered, clean } from './rname.js';
import { checkAll, check } from './rdap.js';

const COUNT = 24;
const form = document.querySelector('[data-form]');
if (form) init();

function money(fmt, name) { return fmt.replace('{name}', encodeURIComponent(name)); }

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

const fmtDate = (iso) => {
  if (!iso) return 'not published';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'not published';
  return d.toISOString().slice(0, 10);
};

const years = (iso) => {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return Math.max(0, (Date.now() - d.getTime()) / 31557600000).toFixed(1);
};

function init() {
  const input = form.querySelector('[data-q]');
  const tldSel = form.querySelector('[data-tld]');
  const list = document.querySelector('[data-entries]');
  const status = document.querySelector('[data-status]');
  const bulk = document.querySelector('[data-bulk]');
  const count = document.querySelector('[data-count]');

  const hash = new URLSearchParams(location.hash.slice(1));
  if (hash.get('q')) input.value = hash.get('q');
  if (hash.get('tld') && tldSel) tldSel.value = hash.get('tld');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    run();
  });

  document.querySelector('[data-again]')?.addEventListener('click', () => run(true));
  document.querySelector('[data-copy]')?.addEventListener('click', async () => {
    const live = [...list.querySelectorAll('.entry--live')].map((n) => n.dataset.name);
    if (!live.length) return;
    try {
      await navigator.clipboard.writeText(live.join('\n'));
      status.textContent = `${live.length} live names copied.`;
    } catch {
      status.textContent = 'Clipboard blocked — select the names by hand.';
    }
  });

  bulk?.addEventListener('click', () => {
    document.querySelector('#packs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  if (hash.get('q')) run();

  async function run(reshuffle) {
    const q = clean(input.value) || 'bright';
    const tld = tldSel ? tldSel.value : 'com';
    const seed = reshuffle ? Math.floor(Math.random() * 1e6) : Number(hash.get('seed') || 1);
    input.value = q;

    history.replaceState(null, '', `#q=${q}&tld=${tld}&seed=${seed}`);
    const names = ordered(q, COUNT, seed).map((w) => `${w}.${tld}`);

    list.innerHTML = ''; // only clearing: no untrusted markup goes through innerHTML
    count.textContent = String(names.length);
    status.textContent = `Reading the register for ${names.length} names under .${tld}.`;
    list.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    document.querySelector('[data-again]')?.removeAttribute('disabled');

    const rows = new Map();
    for (const name of names) {
      const li = el('li', 'entry entry--pending');
      li.dataset.name = name;
      li.append(el('span', 'entry__num'));
      const btn = el('button', 'entry__name', name);
      btn.type = 'button';
      btn.setAttribute('aria-expanded', 'false');
      const row = el('div', 'entry__row');
      row.append(el('span', 'entry__note', 'in the queue'));
      li.append(btn, row, el('div', 'entry__act'));
      list.append(li);
      rows.set(name, li);

      btn.addEventListener('click', () => open(name, li));
    }

    let live = 0;
    let done = 0;
    let odd = 0;
    await checkAll(names, (res) => {
      done++;
      paint(rows.get(res.name), res);
      if (res.status === 'available') live++;
      if (res.status === 'unverified' || res.status === 'unknown') odd++;
      if (done === names.length) {
        status.textContent =
          `${live} of ${names.length} still live in the register under .${tld}.` +
          (odd ? ` ${odd} unconfirmed.` : '');
      } else if (done % 6 === 0) {
        status.textContent = `${done} of ${names.length} read · ${live} live.`;
      }
    });
  }

  function paint(li, res) {
    if (!li) return;
    li.classList.remove('entry--pending');
    const row = li.querySelector('.entry__row');
    const act = li.querySelector('.entry__act');
    row.innerHTML = '';
    act.innerHTML = '';

    if (res.status === 'available') {
      li.classList.add('entry--live');
      row.append(el('span', 'stamp', 'Live'));
      row.append(el('span', 'entry__note', 'no registry record'));
      for (const [which, label] of [['porkbun', 'Porkbun, at cost'], ['namecheap', 'Namecheap'], ['sav', 'Sav']]) {
        const a = el('a', null, label);
        a.href = money(CONFIG.affiliates[which], res.name);
        a.rel = 'sponsored noopener';
        a.target = '_blank';
        act.append(a);
      }
      const host = el('a', null, 'add hosting');
      host.href = CONFIG.hosting;
      host.rel = 'sponsored noopener';
      host.target = '_blank';
      act.append(host);
    } else if (res.status === 'dropping') {
      li.classList.add('entry--live');
      row.append(el('span', 'stamp stamp--redemption', 'Redemption'));
      row.append(el('span', 'entry__note', 'expired or mid-deletion — backorder it'));
      const a = el('a', null, 'backorder');
      a.href = money(CONFIG.affiliates.namecheap, res.name);
      a.rel = 'sponsored noopener';
      act.append(a);
    } else if (res.status === 'unverified') {
      li.classList.add('entry--unverified');
      row.append(el('span', 'tag', 'No mapping'));
      row.append(el('span', 'entry__note', 'this registry has no public endpoint — check before trusting'));
      const a = el('a', null, 'search it');
      a.href = money(CONFIG.affiliates.porkbun, res.name);
      a.rel = 'sponsored noopener';
      act.append(a);
    } else if (res.status === 'taken') {
      li.classList.add('entry--taken');
      const rec = el('div', 'record');
      rec.append(el('span', null, res.registrar ? `Registrar ${res.registrar}` : 'Registrar not published'));
      if (res.created) {
        const y = years(res.created);
        rec.append(el('span', null, `Registered ${fmtDate(res.created)}${y ? ` · ${y} yr held` : ''}`));
      }
      if (res.parked) rec.append(el('b', null, 'Parked — nothing is running here'));
      const act2 = el('button', null, 'who holds it');
      act2.type = 'button';
      act2.addEventListener('click', () => open(res.name, li));
      li.querySelector('.entry__row').append(el('span', 'entry__note', 'taken'));
      li.append(rec);
      act.append(act2);
    } else {
      row.append(el('span', 'tag', 'No answer'));
      row.append(el('span', 'entry__note', 'registry did not reply — try again'));
      const again = el('button', null, 're-read');
      again.type = 'button';
      again.addEventListener('click', async () => {
        li.classList.add('entry--pending');
        paint(li, await check(res.name));
      });
      act.append(again);
    }
  }

  // full record, fetched on demand — the detail behind "taken"
  async function open(name, li) {
    const btn = li.querySelector('.entry__name');
    if (btn.getAttribute('aria-expanded') === 'true') {
      btn.setAttribute('aria-expanded', 'false');
      li.querySelector('.full')?.remove();
      return;
    }
    btn.setAttribute('aria-expanded', 'true');
    const box = el('div', 'record record--drop full');
    box.textContent = 'Reading the record…';
    li.append(box);
    const res = await check(name);
    box.innerHTML = '';
    if (res.status !== 'taken' && res.status !== 'dropping') {
      box.textContent = res.status === 'available' ? 'No record: the registry holds nothing.' : 'The registry did not answer.';
      return;
    }
    const rows = [
      ['Registrar', res.registrar || 'not published'],
      ['Created', fmtDate(res.created)],
      ['Expires', fmtDate(res.expires)],
      ['Status', res.statuses.length ? res.statuses.join(', ') : 'none published'],
      ['Nameservers', res.nameservers.length ? res.nameservers.join(', ') : 'none'],
    ];
    for (const [k, v] of rows) {
      const line = el('span');
      line.append(el('b', null, k + ': '), document.createTextNode(v));
      box.append(line);
    }
    if (res.parked) box.append(el('b', null, 'Parked for sale — an inventory holder, not a business.'));
    const reg = el('a', null, 'Read the raw registry record');
    reg.href = `https://rdap.org/domain/${encodeURIComponent(name)}`;
    reg.target = '_blank';
    reg.rel = 'noopener';
    box.append(reg);
    const watch = el('button', null, 'Watch this name');
    watch.type = 'button';
    watch.addEventListener('click', () => {
      const w = JSON.parse(localStorage.getItem('lr-watch') || '[]');
      if (!w.includes(name)) w.push(name);
      localStorage.setItem('lr-watch', JSON.stringify(w.slice(-200)));
      watch.textContent = 'Watching.';
      watch.disabled = true;
    });
    box.append(watch);
  }
}
