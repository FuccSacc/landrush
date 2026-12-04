'use strict';
const parts = require('./_parts');
const guidance = require('../data/naming-guidance.json');

exports.index = (ctx, industries) => {
  const body = `
<p class="official" style="margin-top:1.2rem">Index of trades</p>
<h1 class="lede">Forty trades, forty vocabularies. Start where your buyer is.</h1>
<p class="dek">Each entry carries the words that trade actually uses and the reason its naming is hard. Every page drives the same register check.</p>

<div class="spread" style="padding-top:1rem">
  <ul class="index-list plain">
    ${industries
      .map((i) => `<li><a href="names/${ctx.esc(i.slug)}/">${ctx.esc(i.label)}</a></li>`)
      .join('\n    ')}
  </ul>
</div>

<section>
  <h2 class="official">Not listed</h2>
  <div class="prose">
    <p>Use the register directly on the front page — the generator takes any word, including a trade nobody has written an entry for yet.</p>
    <p><a class="btn" href="./">Open the register</a></p>
  </div>
</section>`;

  return ctx.page(
    {
      title: 'Names by trade — Landrush',
      desc: 'Forty trades with the vocabulary each one actually uses, and a live register check on every page.',
      canonical: ctx.url('/names/'),
      base: ctx.base,
    },
    body
  );
};

const tradeBlock = (ctx, ind, tld, snap) => `
<p class="official" style="margin-top:1.2rem">Trade ${ctx.esc(ind.slug)}${tld ? ` · .${tld.tld}` : ''}</p>
<h1 class="lede">${ctx.esc(ind.label)}</h1>
<p class="dek">${ctx.esc(ind.angle)}</p>
<p class="fine">Bought by ${ctx.esc(ind.buyer)}. Roots in use: ${ind.roots.map((r) => ctx.esc(r)).join(', ')}.</p>

${snap ? `<h2 class="official">Ten in the register now</h2>${parts.snapshotList(ctx, snap)}` : ''}

<h2 class="official">Read your own word</h2>
${parts.registerForm(ctx, { value: ind.roots[0], tld: tld ? tld.tld : 'com' })}
${parts.entries()}`;

exports.industry = (ctx, ind, snap) => {
  const others = ind.slug;
  const body = `${tradeBlock(ctx, ind, null, snap)}

<section>
  <h2 class="official">What to avoid when choosing a name</h2>
  <div class="prose">
    ${guidance[ind.slug].map((paragraph) => `<p>${ctx.esc(paragraph)}</p>`).join('\n    ')}
  </div>
</section>

<section>
  <h2 class="official">Read it under another registry</h2>
  <div class="prose">
    <ul class="plain index-list">
      <li><a href="./">All trades</a></li>
      ${['com', 'io', 'ai', 'dev', 'co']
        .map((t) => `<li><a href="names/${ctx.esc(ind.slug)}/${t}/">${ctx.esc(ind.label)} under .${t}</a></li>`)
        .join('\n      ')}
    </ul>
  </div>
</section>

<section>
  <h2 class="official">Take the whole file</h2>
  <div class="prose">
    <p>Sixty names in ${ctx.esc(ind.label)}, every one read against the register and stamped with the time it was read, delivered as a page you keep. $19.</p>
    <p><a class="btn" href="packs/">Packs</a></p>
  </div>
</section>
${parts.disclosure()}`;

  return ctx.page(
    {
      title: `${ind.label} names — live availability — Landrush`,
      desc: `${ind.angle} Live register check for ${ind.label.toLowerCase()} names.`,
      canonical: ctx.url(`/names/${others}/`),
      base: ctx.base,
      scripts: '<script type="module" src="assets/js/checker.js"></script>',
    },
    body
  );
};

exports.industryTld = (ctx, ind, tld) => {
  const body = `${tradeBlock(ctx, ind, tld, null)}

<section>
  <h2 class="official">.${ctx.esc(tld.tld)} as a choice</h2>
  <div class="prose">
    <p>${ctx.esc(tld.note)}</p>
    <p class="fine">${ctx.esc(tld.fact)}</p>
    <p class="fine">${ctx.esc(tld.label)} is run by ${ctx.esc(tld.operator)}. Expect ${ctx.esc(tld.price)}.</p>
  </div>
</section>

<section>
  <h2 class="official">Elsewhere on this trade</h2>
  <div class="prose">
    <ul class="plain index-list">
      <li><a href="./">${ctx.esc(ind.label)}, any registry</a></li>
      <li><a href="tlds/${ctx.esc(tld.tld)}/">More on .${ctx.esc(tld.tld)}</a></li>
      <li><a href="names/">All trades</a></li>
    </ul>
  </div>
</section>
${parts.disclosure()}`;

  return ctx.page(
    {
      title: `${ind.label} names under .${tld.tld} — availability — Landrush`,
      desc: `Live .${tld.tld} availability for ${ind.label.toLowerCase()} names, with the registry record behind every taken answer.`,
      canonical: ctx.url(`/names/${ind.slug}/${tld.tld}/`),
      base: ctx.base,
      scripts: '<script type="module" src="assets/js/checker.js"></script>',
    },
    body
  );
};
