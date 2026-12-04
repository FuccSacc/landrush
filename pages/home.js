'use strict';
const parts = require('./_parts');

exports.home = (ctx) => {
  const body = `
<div class="masthead-rule"></div>
<p class="official" style="margin-top:1.2rem">The register · bulk check · no account</p>
<h1 class="lede">Every taken name is somebody's asset. Here is whose.</h1>
<p class="dek">Type a word. Landrush mints brandable variants, asks the registry about each one, and shows you the owner, the date, and whether it is about to drop — for free, in bulk, without a registrar's sales page in the way.</p>

${parts.registerForm(ctx)}
${parts.entries()}

<section>
  <h2 class="official">Specimen</h2>
  ${parts.specimen(ctx)}
  <p class="fine">Twelve names from the file. Click one to read it.</p>
</section>

<section>
  <h2 class="official">The mechanism, in three moves</h2>
  <div class="spread spread--3 prose">
    <div>
      <h3>1 · The registry answers</h3>
      <p>Availability is not a registrar's opinion. It is the registry's record, read over RDAP: <code>200</code> means somebody holds it, <code>404</code> means nothing does. No key, no quota, no reseller cache.</p>
    </div>
    <div>
      <h3>2 · A "taken" is a lead</h3>
      <p>Instead of a dead end you get the registrar, the registration date, the expiry and the nameservers. Invented last month at a parking registrar reads differently to 2009 at a real company.</p>
    </div>
    <div>
      <h3>3 · You act</h3>
      <p>Live names go to a registrar in one click. Names in redemption get backordered. Names somebody wants stay on a watchlist. Nothing is gated to make you sign up.</p>
    </div>
  </div>
  ${parts.disclosure()}
</section>

<section id="packs">
  <h2 class="official">If 24 is not enough</h2>
  <div class="spread">
    <div class="prose">
      <p>One read is free and stays free. Sixty checked names in a single trade, with the register read and the owners recorded, is a <strong>$19 pack</strong> — a page you keep, not a PDF of guesses.</p>
      <p>Names in a pack are checked at the moment it is built and stamped with the read time, because a checked list is only worth what it was worth on the day.</p>
      <p><a class="btn" href="packs/">See the packs</a></p>
    </div>
    <div class="prose">
      <h3>Or hand it over</h3>
      <p>A naming job is $${
        // price from config, printed plainly
        ctx.cfg('namingJobPrice')
      } flat: five days, forty checked names, three finalists with the register read on delivery, and the reasoning written out. Pay only when a shortlist lands.</p>
      <p><a href="mailto:${ctx.esc(ctx.cfg('contactEmail'))}?subject=Naming%20job&body=Trade%3A%0AWhat%20it%20is%20for%3A%0ADeadline%3A">Brief a naming job</a></p>
    </div>
  </div>
</section>

<section>
  <h2 class="official">Field notes</h2>
  <div class="prose">
    <p><a href="weekly.xml">Subscribe to the weekly naming guide (RSS)</a></p>
    <p><a href="guides/what-is-rdap/">What RDAP is, and why WHOIS is going away</a> — the protocol this page is built on, and the one replacing port 43.</p>
    <p><a href="guides/check-if-a-domain-is-available/">How to check whether a domain is available</a> — the registrar search box is not a check; it is a sales page with a cache in front of it.</p>
    <p><a href="guides/how-to-value-a-taken-domain/">Reading a taken domain</a> — squatter or real owner; the record tells you before you email anyone.</p>
  </div>
</section>

<section>
  <h2 class="official">Corrections</h2>
  <div class="prose">
    <p>Registries answer inconsistently. ccTLDs adopt RDAP at uneven speed, so some names come back "no answer" rather than live or taken — that is the registry declining, not a guess. Prices are ranges and drift. If a record here is wrong, write to <a href="mailto:${ctx.esc(ctx.cfg('contactEmail'))}">${ctx.esc(ctx.cfg('contactEmail'))}</a> and it gets fixed the same day.</p>
  </div>
</section>`;

  return ctx.page(
    {
      title: 'Landrush — read the register, find out who is sitting on the name',
      desc: 'Bulk domain availability from the registry itself: live RDAP checks, the owner, the registration date, and backorder routes on names that are dropping. Free, no account.',
      canonical: ctx.url('/'),
      extraHead: '<link rel="alternate" type="application/rss+xml" title="Landrush weekly naming guide" href="weekly.xml">',
      base: ctx.base,
      scripts: '<script type="module" src="assets/js/checker.js"></script>',
    },
    body
  );
};
