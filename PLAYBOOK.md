# Playbook — turning Landrush into income

Written to be executed, not admired. Each step has an owner (you), a cost, and
the evidence that it worked. Numbers marked *target* are assumptions, not results.

## The model, plainly

The register is public and free to read, so the read is free and ungated — that
is what makes the page worth visiting. Money comes from what happens *after*
someone decides a name is good:

| Rail | Paid by | Realistic value | Status |
|---|---|---|---|
| Registrar commission | Namecheap via Impact, 20% of a first domain order; 35% on hosting and SSL | $2.40 on a $12 domain; $1.75–$3.50 on hosting | Not enrolled |
| $19 name file | Buyer, direct | $19 net of Stripe's 2.9% + 30¢ → ~$18.15 | No payment link |
| $95 naming job | Buyer, direct | $95 → ~$92 | No payment link |
| Backorder clicks | Registry/registrar partner | $1–$3 per conversion | Not enrolled |

Break-even is trivial: hosting is $0 (Pages/CDN), so every commission is margin.
The real cost is attention.

## Order of operations

**1. Deploy first.** A site that is not up cannot earn.
`gh repo create landrush --public --source . --push`, then enable Pages on the
default branch. Ship it before it is perfect; the register pages are what get
indexed.

**2. Enrol in the affiliate programme (highest expected value).**
Namecheap's programme is run through Impact and pays 20% on domains, 35% on
hosting/SSL, one-time, 30-day cookie. Apply with the live URL as the traffic
example. Approval is not instant — that is why step 1 comes before it.
Replace the two `NAMECHEAP_AFF_ID` placeholders in `config.js` and rebuild.
Sav runs its own programme; the same treatment. Porkbun pays nothing, so it is
listed as the at-cost option and keeps the recommendations honest.

**3. Add payment links.** Create three Stripe Payment Links ($19, $39, $95) and
paste them into `config.packs` / `config.namingJobLink`. Stripe hosts the
checkout; no card data ever touches this site. Use Stripe's own file/receipt
email for delivery, and keep the mailto fallback for people who want to talk
first.

**4. Get the pages indexed.** 269 pages exist; the trade pages ("coffee",
"bakeries", "gyms" …) are the ones with search demand behind them. Submit
`sitemap.xml` in Search Console, verify the property, and request indexing on
the twelve pages you would actually want to rank. Nothing about the layout will
help until these pages are in the index.

**5. Fix the origin.** Set `origin` in `config.js` to the real URL, rebuild, so
canonicals and the sitemap stop pointing at a placeholder.

## Where traffic actually comes from

In rough order of reliability for a tool like this:

- **The long tail of trade + "name ideas" searches.** "coffee shop name ideas",
  "bakery name generator" — high volume, wrong intent-heavy, but the trade pages
  are built for exactly this and it compounds.
- **Reddit and forums answered properly.** r/smallbusiness, r/Entrepreneur,
  r/JustStarted — paste a shortlist built with the tool, link once.
- **Programmatic TLD pages** ranking for "is .dev good" style questions.
- **Pack buyers from the trade pages**, which is where the $19 sits.

Do not buy ads until a page converting from search is found; a small exact-match
test on three trade terms is the only ad spend worth starting with
($5/day, two weeks, *target* — measure clicks to registrar, not clicks).

## Honest expectations

A new tool with no backlinks ranks slowly. Month one is indexation and a handful
of pack sales if the trade pages land. The affiliate rail needs a registration
to pay, and registration intent is a small slice of visitors — a *target* of
0.5–1% of visitors reaching a registrar click, and 10–30% of those actually
buying, is normal for this category. One hundred visitors a day at the low end
is roughly $1–$3 a day in commission. Files and jobs are what make a bad month
survivable.

## Guardrails

- Never claim a name is available on a bootstrap `404`; say "no mapping".
- Keep the check free. An email wall on a check halves the value of the page.
- Label commissions in the footer — done in `how/` and the colophon.
- Re-read the prices in `data/tlds.js` quarterly; drift makes the site wrong.
- If a registry moves its endpoint (Google and Identity Digital both have), the
  failure is visible as a wall of "no answer" — check `assets/js/rdap.js` first.
