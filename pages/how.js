'use strict';

exports.how = (ctx) => {
  const body = `
<p class="official" style="margin-top:1.2rem">Mechanism</p>
<p class="lede">The check is free because the register is public. The site is paid when you register.</p>
<p class="dek">This page is the whole economic model, written out, because a free tool that hides how it eats is worth less than one that says so.</p>

<div class="prose" style="margin-top:1.4rem">
  <h2>What is read, and from where</h2>
  <p>Every verdict here is the registry's own answer, fetched over RDAP — the public record protocol that replaced port-43 WHOIS for gTLDs in January 2025. A <code>200</code> with a JSON body means a record exists, and the body is where the registrar, the dates and the nameservers come from. A <code>404</code> means the registry holds nothing for that string.</p>
  <p>The browser asks directly. <code>rdap.org</code> is only a redirector that sends the query to the authoritative server for the TLD; the answer arrives from that server, not from a middleman with a cache and a quota. That is why the page can check two dozen names at once without an account, a key, or a wait.</p>

  <h2>What it cannot do</h2>
  <p>ccTLD operators adopt RDAP at very uneven speed. Where a registry declines the query you get <em>no answer</em>, which is a different thing from <em>available</em> and is labelled as such. Trademarks are not checked at all — a live .com says nothing about whether somebody's lawyer will write to you. Registries also rate-limit, so a long sweep can throttle and the tail of a list will time out before it fills.</p>

  <h2>Where the money comes from</h2>
  <p>Three rails, in order of how much they actually pay:</p>
  <p><strong>Registrar commissions.</strong> When a live name is clicked through to a registrar and a new customer registers it, the registrar pays a commission — around 20% of a first domain order, and more on hosting and certificates, which is why those are offered on every live hit. Nothing is added to the registrar's price.</p>
  <p><strong>Files.</strong> The $19 and $39 checked lists, and the $95 naming job, are paid directly. They exist because 24 names is a browse and 60 is a decision.</p>
  <p><strong>Nothing else.</strong> No ads, no data brokerage, no email wall in front of a check, no "premium" unlocks for a name the registry already answers for.</p>

  <h2>Why it is built this way</h2>
  <p>No server, no framework, no build dependency: a static page and a browser that can reach the registry. It costs almost nothing to run, so it does not have to squeeze a visitor to survive, and there is no cache that can lie about a name that dropped an hour ago.</p>

  <h2>Corrections</h2>
  <p>If a record is wrong, a price has drifted, or a registry has moved, write to <a href="mailto:${ctx.esc(ctx.cfg('contactEmail'))}">${ctx.esc(ctx.cfg('contactEmail'))}</a>. Corrections are made the same day and credited if you want to be named.</p>

  <h2>What this is not</h2>
  <p>Landrush is not a registrar and never takes a card for a domain. Registration happens at the registrar you click through to; the record here is reading, not transacting. It is also not an appraisal service: the dates and the parking signal narrow down who you are dealing with, and that is all.</p>
</div>

<section>
  <h2 class="official">Read before you buy a TLD</h2>
  <div class="prose">
    <p><a href="../tlds/">Registries on file</a> · <a href="../guides/how-to-value-a-taken-domain/">Reading a taken domain</a> · <a href="../guides/approach-a-domain-owner/">Approaching an owner</a></p>
  </div>
</section>`;

  return ctx.page(
    {
      title: 'Mechanism — how Landrush reads the register and how it is paid — Landrush',
      desc: 'The public RDAP register is read in the browser; the site is paid by registrar commissions and paid name files. The full economic model, written out.',
      canonical: ctx.url('/how/'),
      base: ctx.base,
    },
    body
  );
};
