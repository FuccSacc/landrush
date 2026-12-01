'use strict';
const parts = require('./_parts');
const industries = require('../data/industries');

exports.index = (ctx, guides) => {
  const body = `
<p class="official" style="margin-top:1.2rem">Field notes</p>
<h1 class="lede">How the register works, and how people lose names to it.</h1>
<div class="spread prose" style="padding-top:1rem">
  ${guides
    .map(
      (g) => `<div>
    <h2 style="font-family:var(--display);font-size:1.35rem;letter-spacing:-0.02em"><a href="guides/${ctx.esc(g.slug)}/">${ctx.esc(g.title)}</a></h2>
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

// Four trades per note, chosen deterministically so the links are stable and
// every trade gains inbound links from a page that is actually about names.
const related = (g) => {
  let h = 0;
  for (const ch of g.slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return Array.from({ length: 4 }, (_, i) => industries[(h + i * 7) % industries.length]);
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
  <h2 class="official">Read it in a trade</h2>
  <div class="prose">
    <ul class="plain index-list">
      ${related(g).map((i) => `<li><a href="names/${ctx.esc(i.slug)}/">${ctx.esc(i.label)}</a></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section>
  <h2 class="official">Read the register now</h2>
  <div class="prose">
    <p>Everything above is a claim you can check in one click: type a word, get the registry's answer, and its record if somebody holds it.</p>
    <p><a href="./">All field notes</a> · <a href="names/">Names by trade</a></p>
  </div>
</section>
${parts.disclosure()}`;

  return ctx.page(
    {
      title: `${g.title} — Landrush`,
      desc: g.dek,
      canonical: ctx.url(`/guides/${g.slug}/`),
      base: ctx.base,
      scripts: '<script type="module" src="assets/js/checker.js"></script>',
    },
    body
  );
};
