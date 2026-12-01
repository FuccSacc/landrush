'use strict';
const parts = require('./_parts');

exports.index = (ctx, tlds) => {
  const rows = tlds
    .slice()
    .sort((a, b) => b.weight - a.weight)
    .map(
      (t) => `<tr>
      <td><a href="tlds/${ctx.esc(t.tld)}/">${ctx.esc(t.label)}</a></td>
      <td>${ctx.esc(t.operator)}</td>
      <td>${ctx.esc(t.kind)}</td>
      <td class="num">${ctx.esc(t.price)}</td>
    </tr>`
    )
    .join('\n');

  const body = `
<p class="official" style="margin-top:1.2rem">Registries on file</p>
<h1 class="lede">Ten registries, and what each one says about you.</h1>
<p class="dek">A TLD is a claim about the buyer, not a decoration. These are the ones worth a decision, ranked by how often they are the right answer.</p>

<table>
  <caption>Registry · operator · kind · going rate</caption>
  <thead><tr><th>Registry</th><th>Run by</th><th>Kind</th><th>Per year</th></tr></thead>
  <tbody>${rows}</tbody>
</table>

<p class="fine">Prices are ranges and drift. Check the registry's own page before you commit to a multi-year term.</p>

${parts.registerForm(ctx, { value: 'newco' })}
${parts.entries()}
${parts.disclosure()}`;

  return ctx.page(
    {
      title: 'Registries on file — Landrush',
      desc: 'Ten TLDs, who operates each one, what it signals, and the going rate — with a live register check.',
      canonical: ctx.url('/tlds/'),
      base: ctx.base,
      scripts: '<script type="module" src="assets/js/checker.js"></script>',
    },
    body
  );
};

exports.tld = (ctx, t, snap) => {
  const body = `
<p class="official" style="margin-top:1.2rem">Registry ${ctx.esc(t.tld)}</p>
<h1 class="lede">${ctx.esc(t.label)}</h1>
<p class="dek">${ctx.esc(t.note)}</p>

<table style="margin:1rem 0">
  <tbody>
    <tr><th>Operator</th><td>${ctx.esc(t.operator)}</td></tr>
    <tr><th>Kind</th><td>${ctx.esc(t.kind)}</td></tr>
    <tr><th>Going rate</th><td class="num">${ctx.esc(t.price)}</td></tr>
  </tbody>
</table>

<p class="fine">${ctx.esc(t.fact)}</p>

${snap ? `<h2 class="official">Ten ${ctx.esc(t.label)} names, read at build</h2>${parts.snapshotList(ctx, snap)}` : ''}

<h2 class="official">Read a word</h2>
${parts.registerForm(ctx, { value: 'newco', tld: t.tld })}
${parts.entries()}

<section>
  <h2 class="official">When it is the wrong answer</h2>
  <div class="prose">
    <p>If the name will be said out loud on a call, a two-letter code that is not the obvious one costs you a correction every time. If it is infrastructure or mail, the oldest fallback still reads as infrastructure. If it is a cheap experiment, pay the cheap price and expect to move later.</p>
    <p><a href="./">All registries</a> · <a href="names/">Names by trade</a></p>
  </div>
</section>
${parts.disclosure()}`;

  return ctx.page(
    {
      title: `${t.label} — the registry, and what it signals — Landrush`,
      desc: `${t.note} Operator: ${t.operator}. Live register check for ${t.label}.`,
      canonical: ctx.url(`/tlds/${t.tld}/`),
      base: ctx.base,
      scripts: '<script type="module" src="assets/js/checker.js"></script>',
    },
    body
  );
};
