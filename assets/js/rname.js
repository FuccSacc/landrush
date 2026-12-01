// Brandable composition, browser build. Deterministic per seed so a shared URL
// reproduces the same list for everybody who opens it.

import { ONSETS, NUCLEI, CODAS, TAILS, CHUNKS } from './lexicon.js';

function rng(seed) {
  let a = seed >>> 0 || 1;
  return function () {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hash = (s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
};

const pick = (r, arr) => arr[Math.floor(r() * arr.length)];

const BAD = ['qk', 'zx', 'vv', 'jj', 'qq', 'hyphy', 'yy', 'ww', 'kx', 'xc', 'zz', 'aeae', 'ii', 'uu', 'eo', 'ouu'];
const VOWELS = 'aeiouy';
const LEAD = ['b', 'd', 'f', 'g', 'k', 'l', 'm', 'n', 'p', 's', 't', 'v', 'z'];
const WORDS = ['works', 'labs', 'shop', 'studio', 'room', 'haus', 'house', 'guild', 'post', 'yard'];

function mint(r) {
  let w = pick(r, ONSETS) + pick(r, NUCLEI);
  if (w.length <= 4 && r() < 0.5) w += pick(r, CODAS);
  return w;
}

export function ok(w) {
  if (w.length < 4 || w.length > 13) return false;
  if (/[^a-z]/.test(w)) return false;
  if (/(.)\1\1/.test(w)) return false;
  if (!/[aeiouy]/.test(w)) return false;
  if (/[bcdfghjklmnpqrstvwxz]{3,}/.test(w)) return false;
  if (VOWELS.includes(w[0]) && VOWELS.includes(w[1])) return false;
  if (BAD.some((b) => w.includes(b))) return false;
  if (/[aeiouy]{3}/.test(w)) return false;
  return true;
}

export const clean = (s) => String(s || '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 12);

function pair(r) {
  const a = mint(r);
  const b = mint(r);
  return a.length + b.length <= 11 ? a + b : a + pick(r, TAILS);
}

function build(keyword, count, seed) {
  const k = clean(keyword);
  const r = rng(hash(k + ':' + (seed || 0)));
  const stem = k.length > 9 ? k.slice(0, 8) : k;
  const out = new Set();
  const strat = [
    () => stem,
    () => stem + pick(r, TAILS),
    () => stem + pick(r, WORDS),
    () => pick(r, CHUNKS) + stem,
    () => stem + pick(r, CHUNKS),
    () => pick(r, CHUNKS) + pick(r, TAILS),
    () => pair(r),
    () => pick(r, CHUNKS) + pick(r, CHUNKS),
    () => stem.slice(0, Math.max(3, stem.length - 2)) + pick(r, TAILS),
    () => stem.slice(0, Math.max(3, stem.length - 1)) + pick(r, NUCLEI) + pick(r, CODAS),
    () => pick(r, LEAD) + stem,
    () => pick(r, CHUNKS) + stem.slice(0, 4),
  ];
  let guard = 0;
  while (out.size < count * 4 && guard++ < count * 120) {
    const w = strat[Math.floor(r() * strat.length)]();
    if (!w || w === k) continue;
    if (!ok(w)) continue;
    out.add(w);
  }
  return [...out];
}

// Order: keyword presence, short length, clean endings; then thin out runs of the
// same opening letter so a list never reads like alphabet soup.
export function ordered(keyword, count, seed) {
  const k = clean(keyword);
  const seen = new Map();
  return build(keyword, count, seed)
    .map((w) => {
      let s = hash(w) / 4294967296;
      if (w.includes(k)) s += 1.4;
      if (w.length <= 8) s += 0.7;
      else if (w.length > 11) s -= 0.5;
      if (/[aeo]$/.test(w)) s += 0.25;
      if (k.length && !w.includes(k)) s += 0.1;
      return { w, s };
    })
    .sort((a, b) => b.s - a.s)
    .filter(({ w }) => {
      const letterPrefix = LEAD.includes(w[0]) && w.slice(1).startsWith(k) && k.length > 2;
      if (letterPrefix) {
        const n = (seen.get('~lead') || 0) + 1;
        if (n > 2) return false;
        seen.set('~lead', n);
        return true;
      }
      const n = (seen.get(w[0]) || 0) + 1;
      if (n > 2) return false;
      seen.set(w[0], n);
      return true;
    })
    .slice(0, count)
    .map((x) => x.w);
}
