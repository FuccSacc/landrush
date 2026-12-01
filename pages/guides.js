'use strict';
const parts = require('./_parts');

exports.index = (ctx, guides) => {
  const body = `
<p class="official" style="margin-top:1.2rem">Field notes</p>
<p class="lede">How the register works, and how people lose names to it.</p>
<div class="spread prose" style="padding-top:1rem">
  ${guides
    .map(
      (g) => `<div>
    <h2 style="font-family:var(--display);font-size:1.35rem;letter-spacing:-0.02em"><a href="${ctx.esc(g.slug)}/">${ctx.esc(g.title)}</a></h2>
    <p class="fine">${ctx.esc(g.dek)}</p>
  </div>`
    )
    .join('\n  ')}
</div>
${parts.entries()}
${parts.disclosure()}`;

  return ctx.page(
    {
      title: 'Field notes — Landrush',
      desc: 'Short, accurate notes on the domain register: RDAP, availability, valuation, and approaching an owner.',
      canonical: ctx.url('/guides/'),
      base: ctx.base,
    },
    body
  );
};

exports.guide = (ctx, g) => {
  const body = `
<p class="official" style="margin-top:1.2rem">Field note · ${ctx.esc(g.slug)}</p>
<h1 class="lede">${ctx.esc(g.title)}</h1>
<p class="dek">${ctx.esc(g.dek)}</p>

<div class="prose" style="margin-top:1.4rem">
  ${g.body.map((p) => `<p>${ctx.esc(p)}</p>`).join('\n  ')}
</div>

${parts.registerForm(ctx, { value: 'newco' })}
${parts.entries()}

<section>
  <h2 class="official">Read the register now</h2>
  <div class="prose">
    <p>Everything above is a claim you can check in one click: type a word, get the registry's answer, and its record if somebody holds it.</p>
    <p><a href="../">All field notes</a> · <a href="../../names/">Names by trade</a></p>
  </div>
</section>
${parts.disclosure()}`;

  return ctx.page(
    {
      title: `${g.title} — Landrush`,
      desc: g.dek,
      canonical: ctx.url(`/guides/${g.slug}/`),
      base: ctx.base,
      scripts: '<script type="module" src="../../assets/js/checker.js"></script>',
    },
    body
  );
};
