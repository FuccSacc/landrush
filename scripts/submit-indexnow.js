'use strict';
// Push every URL in the sitemap to IndexNow (Bing, Yandex, Seznam, Naver).
// Google ignores IndexNow; it follows the sitemap.
//
//   node scripts/submit-indexnow.js            dry run, prints counts
//   node scripts/submit-indexnow.js --send     actually submits

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const ORIGIN = 'https://fuccsacc.github.io/landrush';

const keyFile = fs.readdirSync(ROOT).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('no IndexNow key file at the repo root');
const key = fs.readFileSync(path.join(ROOT, keyFile), 'utf8').trim();

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) throw new Error('sitemap has no URLs');
if (!urls.every((u) => u.startsWith(ORIGIN))) throw new Error('sitemap URLs are not on the configured origin');

const send = process.argv.includes('--send');
console.log(`${urls.length} URLs on ${ORIGIN}, key ${key}`);

if (!send) {
  console.log('dry run — pass --send to submit');
  process.exit(0);
}

(function post(batch) {
  const body = JSON.stringify({
    host: new URL(ORIGIN).host,
    key,
    keyLocation: `${ORIGIN}/${keyFile}`,
    urlList: batch,
  });
  fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body,
  })
    .then(async (r) => {
      console.log(`batch of ${batch.length} -> ${r.status} ${r.status === 200 || r.status === 202 ? 'accepted' : await r.text()}`);
      const rest = urls.splice(0, 500);
      if (rest.length) post(rest);
    })
    .catch((e) => console.error('submit failed:', e.message));
})(urls.splice(0, 500));
