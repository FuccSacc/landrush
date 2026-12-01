# Landrush

A register reader, not a registrar. Type a word, get brandable candidates, and
every verdict comes from the registry that runs the TLD, read over RDAP in the
browser. Taken names come back as leads: registrar, registration date, expiry,
parking state, and the way out (register, backorder, watch).

Static output. No server, no key, no build dependency, no framework.

## Run it

```
node build.js
python3 -m http.server 8899     # then open http://127.0.0.1:8899
```

`build.js` writes `index.html` plus 268 trade, registry, and field-note pages,
`robots.txt`, `sitemap.xml`, and `.nojekyll`. Every page carries a relative
`<base>` so the same output works at a domain root and under a project path.

## Layout

```
config.js            money rails: affiliate IDs, payment links, contact, origin
build.js             generator; reads data/, writes HTML
data/                trades (40), registries (10), field notes (12), lexicon
pages/               page templates, one module per route family
assets/css/          register.css + the three self-hosted faces
assets/js/           rdap.js (registry reads), rname.js (coining), checker.js (UI)
review/direction.md  the design contract this was built against
```

## How the checker stays truthful

`assets/js/rdap.js` queries the authoritative RDAP endpoint per registry — not a
reseller. Each endpoint in its map was checked before build for
`access-control-allow-origin: *` on both the `200` record and the `404` that
means "nothing registered". Requests are paced per registry host and back off on
`429` using `Retry-After`.

Registries with no public endpoint (`.co`, `.sh`) are not guessed at: the query
falls back to the `rdap.org` bootstrap, and a `404` from the bootstrap itself is
labelled **no mapping**, not available. `200`-with-record is the only thing that
proves a name is held; only an authoritative `404` proves it is free.

## Making it earn

Nothing here is live until three accounts exist. In order of money per hour:

1. **Registrar commission.** Apply to the Namecheap programme (run through
   Impact; 20% of a new customer's first domain order, 35% on hosting and SSL).
   Replace `NAMECHEAP_AFF_ID` in `config.js`. Sav runs its own programme.
   Porkbun has none — it stays a plain link, which is why it is listed first:
   at-cost is the honest recommendation and the commission comes from the others.
2. **Payment links.** Put a Stripe Payment Link (or Gumroad URL) per pack in
   `config.packs`. Until then the order buttons open a prefilled `mailto:` that
   works today.
3. **The naming job.** `config.namingJobLink` for the $95 deposit.

`PLAYBOOK.md` has the numbers and the order of operations.

## Distribution

- `scripts/submit-indexnow.js` — pushes every sitemap URL to IndexNow (Bing,
  Yandex, Seznam, Naver). `node scripts/submit-indexnow.js` is a dry run;
  `--send` submits. Google ignores IndexNow and follows the sitemap.

## Known limits

- ccTLD coverage is uneven by nature; `.co` and `.sh` have no endpoint at all.
- Trademarks are not checked.
- Registry rate limits make a 60-name run on one page slow; the paid files absorb
  that, which is part of why they exist.
- Prices in `data/` are ranges as of build time and drift.
- `origin` in `config.js` is still the placeholder Pages URL; change it when a
  domain is attached, then rebuild.
