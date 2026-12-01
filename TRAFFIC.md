# Traffic — what is done and what needs your login

Machine-side work is finished and verified. Everything below that needs an
account is written so it can be pasted without editing.

## Already pushed (no account needed)

- **IndexNow** — 268 URLs accepted twice by `api.indexnow.org` (200), key file
  verified live at `/90431b04fc86a8c9fd6852d1088b5eac.txt`. Bing, Yandex,
  Seznam and Naver crawl from this. Rerun after any content change:
  `node scripts/submit-indexnow.js --send`.
- **Ping-O-Matic** — 200, feeds the blog aggregators.
- **Sitemap + robots + canonicals** — live. Google has no ping endpoint any
  more, so it needs Search Console (below).
- **Crawlable content** — ten real registry reads per trade and per registry are
  rendered as static HTML with owner and date, plus breadcrumb and
  WebApplication JSON-LD and a 1200×630 social card.
- **Internal linking** — every field note links into four trades.

## Needs your account (highest yield first)

### 1. Google Search Console — do this first, 5 minutes
`https://search.google.com/search-console` → add property → **URL prefix**
`https://fuccsacc.github.io/landrush/` → verify with the HTML tag method (paste
the tag into `build.js`'s `<head>` as `extraHead`, rebuild, push) → submit
`sitemap.xml` → URL inspection on the twelve trade pages you care about, request
indexing. Nothing else in this file matters until the pages are in Google's
index.

### 2. Reddit — the realistic first traffic
Reddit blocks the automation browser, so post from your own account. Rules
matter: r/domainnames allows tool posts, r/smallbusiness and r/JustStarted want
a story not a link, r/Entrepreneur needs substance. Suggested post for
r/domainnames:

> **Title:** Built a register reader instead of another name generator — the
> "taken" answer now tells you who holds it
>
> Every name tool ends the same way: "taken, here are 40 more". Which is useless,
> because taken is where the work starts. So this one reads RDAP directly from
> the registry in the browser — no API key, no reseller cache — and returns the
> registrar, the registration date, and whether the nameservers are a parking
> service. Dropping names get a backorder link instead of a dead end.
>
> Free, no account: https://fuccsacc.github.io/landrush/
>
> Caveats I built in rather than hide: `.co` and `.sh` have no RDAP endpoint, so
> they read "no mapping" instead of pretending to be free, and trademarks are
> not checked.

For r/smallbusiness, lead with the loss ("lost a name to a squatter in 2019,
here's what the record can tell you") and drop the link in the body, not the
title.

### 3. Show HN — one shot, get it right
`https://news.ycombinator.com/submit`

> **Title:** Show HN: Landrush — registry-side domain availability with owner data
>
> RDAP is the WHOIS replacement and gTLD registries have to answer it. It sends
> `access-control-allow-origin: *` on both the 200 and the 404, so this reads
> the registry from a static page with no server, no key and no quota. The
> interesting part is what a 200 hands back: registrar, creation date, status
> flags, nameservers — enough to tell a parked squatter from a business before
> you email anyone. Verified per-registry endpoints with curl before shipping.
> `.co` and `.sh` publish no endpoint; those rows say so.

Post 08:00–10:00 US Eastern on a weekday. HN punishes marketing voice — the
text above is deliberately mechanism-first.

### 4. X — short, visual
Post the card image plus: "Every name tool says 'taken' and stops. The registry
record says who, since when, and whether it's parked — so this one returns that.
Bulk RDAP in the browser, no key: <url>". Reply with a screenshot of a real
record.

## One real gap

The trade pages are the SEO play and they are thin-ish: ten names, one angle
line, one registry note. The next content investment is per-trade "what to avoid
in this trade" prose (40 × ~120 words), then re-submit. Do that before spending
on ads.
