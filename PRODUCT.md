# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: zero-dependency Node HTTP server (node:http, node:fs, node:dns, global fetch) serving static files and JSON endpoints, with vanilla HTML/CSS and hand-written ES modules on the client. No framework, no bundler, no build step, no npm dependencies, so the whole site deploys to any Node host (Fly, Railway, Render, a $4 VPS) by `node server.js`.

## Users

Solo founders, indie hackers, and small-agency brand people who need a name for a real project this week and cannot afford a naming agency. They work late, in a browser, with twenty tabs open, after a brandable name has already been lost once. They are cost-sensitive and mildly hostile to registrar upsells.

Second audience: people who already have a name idea and only want to know who owns it, when it dropped, and whether it is worth buying.

## Product Purpose

Landrush generates brandable name candidates, checks them against the live registry in bulk, and reports who holds each taken name and when it was created. Success is a visitor arriving with no name and leaving with a shortlist of live-available names they would actually register, plus a click to a registrar.

## Positioning

The cheap, key-less bulk check. Most name tools proxy a paid registrar API with tight quotas and hide the ownership data; Landrush reads the public RDAP protocol directly, so it can check hundreds of candidates per request, for free, and expose creation date and registrar on every taken name — turning "taken" into actionable squatter intelligence instead of a dead end.

## Operating Context

Used at a desk, at night, mid-project. The visitor iterates: keyword in, dozens of candidates out, filter, favour, copy, register. The register step leaves the site — Landrush never asks for a card.

## Capabilities and Constraints

- Name generation: syllable/root/prefix/suffix composition plus keyword mutation, filtered to pronounceable output.
- Bulk availability: server-side RDAP against `rdap.org` (universal redirector) with direct registry fallback, status-code only (200 taken / 404 available), concurrency-capped, cached, and rate-limited per IP.
- Ownership intel on taken names: registrar, creation date, expiry, status, nameservers where the registry publishes them.
- Digital products: generated "available .com packs" per industry, sold through Stripe Payment Link, fulfilled by tokenised download on order intake. No card data touches the server.
- Email capture ("daily drops") appended to a local JSONL store with CSV export.
- Embeddable widget: one `<script>` tag that injects an iframe-style checker on third-party sites.
- Programmatic pages: industry, TLD, and how-to routes generated from a data file at boot.
- Constraints: no npm dependencies, no build step; RDAP rate limits are the primary external failure mode, so every result path has a cached and an error state. Affiliate IDs are placeholders until the user joins the programs.

## Brand Commitments

Name: Landrush. Voice: terse, adversarial, insider — speaks like someone who has lost a name to a squatter and is not over it. No exclamation marks, no "supercharge", no emoji.

## Evidence on Hand

No real customers, testimonials, or revenue yet. Prices ($19 packs), affiliate commission ranges, and any traffic claims must be labelled as targets, not proven numbers. Live RDAP data is real and verifiable at build time.

## Product Principles

1. The tool answers before the pitch. A visitor can check a name without reading a word of copy.
2. Every "taken" is a lead, not a wall: always show who and when.
3. Never gate a check. Gate only the bulk pack and the daily list.
4. Cheapest mechanism that stays truthful — free protocol first, paid service only where it wins.
5. Fast or dead: a slow check loses the visitor before the result renders.

## Accessibility & Inclusion

Keyboard-complete operation of the checker, visible focus rings, `aria-live` on result regions, contrast at 4.5:1 or better on all text including placeholder and table numerals, and a working layout at 320px.
