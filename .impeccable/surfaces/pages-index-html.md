---
version: 1
slug: "pages-index-html"
primary_target: "pages/index.html"
related_targets: []
---

# Direction contract — "The Register" (landing, `/`)

**World.** A government gazette for names, set on aged newsprint: two-column legal setting, hairline rules between entries, small-caps officials headings, continuous entry numbering, typewritten record lines. The gazette is the register; the site is a page of it. The visitor is not on a startup landing page, they are reading the official list — and typing into it.

**Why this world.** The subject is typography printed by an authority that decides who holds each string. A register is exactly what RDAP is: a public record with an owner and a date. Newsprint gives the tool instant authority, dodges the near-black-plus-neon default, and lets the *names themselves* carry the page as specimen type.

**Scene.** 1am, founder, register open. Print was made for reference reading, so the surface stays paper-light; the only dark thing is ink. Spread is room-lit, never full-bleed white: aged stock, slight warm offset, real paper grain from CSS, not a photo.

**Palette (material roles, not hues-by-category).**
- `--stock` aged newsprint (#e8e2d5 family) as ground; `--stock-2` slightly cooler for insets and table stripes.
- `--ink` near-black brown-black (#14100c) for all body and rules — 14:1 on stock.
- `--ink-soft` 60% ink for secondary/record labels, still ≥4.5:1.
- `--stamp` a faded vermilion ink (#a8321d) reserved for exactly two things: the LIVE stamp and the drop clock. Never decoration.
- Hairlines are 1px `--ink` at 30% — the density of the page comes from rules, not boxes.
- No cards. No rounded corners beyond 2px. No shadows except the ink-spread of a stamp.

**Type.**
- Display: Bodoni Moda 700, optical sizing pushed to 96, tracking -0.03em, set at specimen scale (clamp to 6rem) for the candidate names — the names are the hero, not a claim.
- Body: Spectral 400/500, 17–19px, measure 66ch, hyphenated in columns.
- Records/data: Courier Prime 400/700 — typewritten entry lines, tabular numerals, dates, registrar handles. Mono is earned here because a court record is typewritten.
- Officials headings: Spectral 600, uppercase, 0.12em tracking, 13px, with a 1px rule under the full column.
- All four faces self-hosted woff2, `font-display: swap`, latin + latin-ext subsets.

**Layout.** Masthead (wordmark, drop clock, edition line, nav) over a full rule; ledger strip; the search form as a ruled "SEARCH THE REGISTER" record block; results as numbered entries in two columns; then the mechanism spread, packs, drop list, footer as colophon with fine-print.

**States as line form (donation from the emission-line rail).** Availability is never a colored pill. LIVE = solid full-height stamp + rule through; TAKEN = the name struck through with a 1px line and owner block indented; DROPPING = dashed rule and a "REDEMPTION" mark; UNKNOWN = dotted rule. Pending rows show half-height dashed rules while in flight.

**Donation from the bitmap specimen.** Candidate names are set at poster scale in shortlists and the pack pages, and the twelve best results on `/` ride a specimen strip so the letterforms are legible as design, not just as strings.

**Donation from the cassette deck.** One saturated signal reserved for the active channel only: `--stamp` is never used for anything but live state and the clock that drives urgency.

**The one authored moment.** The stamp. A LIVE verdict arrives after 220ms as a vermilion rectangular impression that lands 1.02 scale → 0.98, rotates -3deg, and settles with an ink-bleed shadow; if prefers-reduced-motion, it fades. Everything else is a single 120ms rule-draw. No entrance animation on every section.

**Copy.** Terse, adversarial, insider. "Every taken name is somebody's asset. Here is whose." No exclamation marks, no emoji, no "supercharge". Numbers are real and labelled.

**Constraints.** Works at 320px (columns collapse to one, stamp scales, entry numbers move inline). Keyboard complete, focus rings are 2px `--stamp` offset 2px. `aria-live="polite"` on the results region. Print stylesheet collapses to single column for people who actually print a register.

**Refused.** Kicker/eyebrow above headings, gradient text, glass, cards-in-a-grid, icon+heading+text triads, animated-on-scroll everything, hard offset shadows, blue-tinted "tech" grays.
