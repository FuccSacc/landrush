'use strict';
// Static build. Reads the content files, emits real HTML, and exports the
// browser modules. No dependencies, no bundler, no framework.
//
// Paths are relative and every page carries a <base>, so the same output works
// at a domain root and under a GitHub Pages project path.

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = ROOT;

const industries = require('./data/industries');
const tlds = require('./data/tlds');
const guides = require('./data/guides');
const lexicon = require('./data/lexicon');
const snapshot = require('./snapshot');

// One source of truth for the generator: load the browser module's source and
// strip its import/export keywords rather than keeping a second copy.
const rnameSrc = fs
  .readFileSync(path.join(__dirname, 'assets', 'js', 'rname.js'), 'utf8')
  .replace(/^import .*$/m, '')
  .replace(/export (function|const) /g, '$1 ');
const rname = new Function(
  'ONSETS', 'NUCLEI', 'CODAS', 'TAILS', 'CHUNKS',
  rnameSrc + '\nreturn { ordered, clean };'
)(lexicon.ONSETS, lexicon.NUCLEI, lexicon.CODAS, lexicon.TAILS, lexicon.CHUNKS);

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const write = (p, s) => {
  const full = path.join(OUT, p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, s);
};

// ---- config ----------------------------------------------------------------
const cfgSrc = read('config.js');
// Evaluate config.js as JSON by hand: take the balanced object literal, drop
// comment lines, quote keys, normalise quotes.
const start = cfgSrc.indexOf('{', cfgSrc.indexOf('export const CONFIG'));
let depth = 0;
let end = start;
for (let i = start; i < cfgSrc.length; i++) {
  if (cfgSrc[i] === '{') depth++;
  else if (cfgSrc[i] === '}' && --depth === 0) { end = i; break; }
}
const jsonish = cfgSrc
  .slice(start, end + 1)
  .split('\n')
  .filter((line) => !line.trim().startsWith('//'))
  .join('\n')
  .replace(/([{,]\s*)([A-Za-z_]\w*):/g, '$1"$2":')
  .replace(/'/g, '"')
  .replace(/,\s*([}\]])/g, '$1');
const CFG = JSON.parse(jsonish);
const cfg = (k) => k.split('.').reduce((o, x) => (o == null ? o : o[x]), CFG);

// ---- shared bits -----------------------------------------------------------
const esc = (s) =>
  String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const url = (p) => cfg('origin') + '/' + p.replace(/^\//, '');
const aff = (which, name) => cfg('affiliates.' + which).replace('{name}', name);

const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;

// Breadcrumbs + application schema, built from the route itself.
function schemaFor(href, title) {
  const parts = href.split('/').filter(Boolean);
  const labels = { names: 'Names', tlds: 'Registries', guides: 'Field notes', packs: 'Packs', how: 'Mechanism' };
  const crumbs = [{ '@type': 'ListItem', position: 1, name: cfg('brand'), item: cfg('origin') + '/' }];
  parts.forEach((seg, i) => {
    crumbs.push({
      '@type': 'ListItem',
      position: i + 2,
      name: labels[seg] || seg.replace(/-/g, ' '),
      item: cfg('origin') + '/' + parts.slice(0, i + 1).join('/') + '/',
    });
  });
  const out = [ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs })];
  if (parts.length === 0) {
    out.push(
      ld({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: cfg('brand'),
        url: cfg('origin') + '/',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        description: 'Live domain availability read from the registry itself, with the owner and registration date of every taken name.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      })
    );
  }
  return out.join('\n');
}

function head({ title, desc, canonical, base, extraHead = '', href = '/' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<base href="${base}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="theme-color" content="#e8e2d5">
<meta property="og:site_name" content="${esc(cfg('brand'))}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonical)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/css/BodoniModa.css">
<link rel="stylesheet" href="assets/css/Spectral.css">
<link rel="stylesheet" href="assets/css/CourierPrime.css">
<link rel="stylesheet" href="assets/css/register.css">
<meta property="og:image" content="${esc(url('/assets/og.png'))}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:image" content="${esc(url('/assets/og.png'))}">
${schemaFor(href, title)}
${extraHead}
</head>
<body>
<a class="skip" href="#main">Skip to the register</a>`;
}

function masthead(active) {
  const nav = [
    ['names/', 'Names'],
    ['tlds/', 'Registries'],
    ['guides/', 'Field notes'],
    ['packs/', 'Packs'],
    ['how/', 'Mechanism'],
  ]
    .map(([href, label]) => `<a href="${href}"${href === active ? ' aria-current="page"' : ''}>${label}</a>`)
    .join('\n    ');

  return `<header class="masthead">
  <div class="masthead__top">
    <p class="edition">Edition ${new Date().toISOString().slice(0, 10)} · Public record · Free to read</p>
    <p class="clock">Next registry sweep <b data-clock></b></p>
  </div>
  <div class="masthead__mid">
    <a class="wordmark" href="">${esc(cfg('brand'))}</a>
    <p class="strap">Names, and who is sitting on them.</p>
  </div>
  <nav class="nav" aria-label="Sections">
    ${nav}
  </nav>
</header>`;
}

function footer() {
  return `<footer class="colophon">
  <div class="colophon__grid">
    <div>
      <h2 class="official">Colophon</h2>
      <p>Set in Bodoni Moda, Spectral and Courier Prime. Availability is read live from the registry over RDAP, the public record protocol; nothing is cached longer than ten minutes.</p>
      <p class="fine">Prices are ranges and drift. Registrar links are affiliate links — the site is paid a commission when one of them sells something. The check itself is never gated and never sold.</p>
    </div>
    <div>
      <h2 class="official">Sections</h2>
      <ul class="plain">
        <li><a href="names/">Names by trade</a></li>
        <li><a href="tlds/">Registries</a></li>
        <li><a href="guides/">Field notes</a></li>
        <li><a href="packs/">Packs</a></li>
        <li><a href="how/">Mechanism</a></li>
      </ul>
    </div>
    <div>
      <h2 class="official">Correspondence</h2>
      <p><a href="mailto:${esc(cfg('contactEmail'))}">${esc(cfg('contactEmail'))}</a></p>
      <p class="fine">Naming work, corrections, or a takedown: write plainly, expect a reply within a day.</p>
    </div>
  </div>
  <p class="imprint">${esc(cfg('brand'))} · <span data-year></span> · Not a registrar; never takes a card for a domain.</p>
</footer>`;
}

function page(meta, body) {
  return `${head({ href: meta.href || '/', ...meta })}${masthead(meta.active)}

<main id="main">
${body}
</main>

${footer()}
<script type="module" src="assets/js/ui.js"></script>
${meta.scripts || ''}
</body>
</html>`;
}

// ---- exports ---------------------------------------------------------------
write(
  'assets/js/lexicon.js',
  `// generated from data/lexicon.js\nexport const ONSETS = ${JSON.stringify(lexicon.ONSETS)};\nexport const NUCLEI = ${JSON.stringify(lexicon.NUCLEI)};\nexport const CODAS = ${JSON.stringify(lexicon.CODAS)};\nexport const TAILS = ${JSON.stringify(lexicon.TAILS)};\nexport const CHUNKS = ${JSON.stringify(lexicon.CHUNKS)};\n`
);
write(
  'assets/data/industries.json',
  JSON.stringify(industries.map((i) => ({ slug: i.slug, label: i.label, roots: i.roots })))
);

// ---- pages -----------------------------------------------------------------
const T = {
  home: require('./pages/home'),
  names: require('./pages/names'),
  tlds: require('./pages/tlds'),
  guides: require('./pages/guides'),
  packs: require('./pages/packs'),
  how: require('./pages/how'),
  notfound: require('./pages/notfound'),
};

const ctxFor = (href) => {
  // base must be relative to the page's directory: two segments deep -> ../../
  const depth = href.split('/').filter(Boolean).length;
  const base = depth <= 0 ? './' : '../'.repeat(depth);
  const routePage = (meta, body) => page({ ...meta, href }, body);
  return { CFG, cfg, esc, url, aff, base, head, masthead, footer, page: routePage, href };
};

const routes = [];
const add = (href, build) => routes.push({ href, build });

add('/', (c) => T.home.home(c));
add('/names/', (c) => T.names.index(c, industries));
for (const ind of industries) {
  add(`/names/${ind.slug}/`, (c) => T.names.industry(c, ind, ind.snap));
  for (const t of tlds.slice(0, 5)) add(`/names/${ind.slug}/${t.tld}/`, (c) => T.names.industryTld(c, ind, t));
}
add('/tlds/', (c) => T.tlds.index(c, tlds));
for (const t of tlds) add(`/tlds/${t.tld}/`, (c) => T.tlds.tld(c, t, t.snap));
add('/guides/', (c) => T.guides.index(c, guides));
for (const g of guides) add(`/guides/${g.slug}/`, (c) => T.guides.guide(c, g));
add('/packs/', (c) => T.packs.packs(c, industries));
add('/how/', (c) => T.how.how(c));

// Registry snapshot: ten names per trade, ten per registry, read once at build
// and rendered as static entries so the pages carry real data without JS.
async function snapshots() {
  const jobs = [];
  for (const ind of industries) {
    const names = rname.ordered(ind.roots, 10, 1).map((w) => `${w}.com`);
    jobs.push(snapshot.many(names).then((rows) => { ind.snap = rows; }));
  }
  for (const t of tlds) {
    const names = rname.ordered('newco', 10, 1).map((w) => `${w}.${t.tld}`);
    jobs.push(snapshot.many(names).then((rows) => { t.snap = rows; }));
  }
  await Promise.all(jobs);
}

(async () => {
  await snapshots();
  snapshot.save();

  for (const r of routes) {
    write(r.href.replace(/^\//, '') + 'index.html', r.build(ctxFor(r.href)));
  }
  write('404.html', T.notfound.notFound(ctxFor('/404')));

  // ---- plumbing ------------------------------------------------------------
  write('.nojekyll', '');

  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .map((r) => `  <url><loc>${esc(url(r.href))}</loc></url>`)
      .join('\n')}\n</urlset>\n`
  );
  write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url('/sitemap.xml')}\n`);
  write(
    'favicon.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#14100c"/><text x="16" y="23" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#e8e2d5" text-anchor="middle">L</text></svg>\n`
  );

  console.log(`built ${routes.length + 1} pages across ${industries.length} trades and ${tlds.length} registries`);
})();
