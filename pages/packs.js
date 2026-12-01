'use strict';

const PACKS = [
  {
    slug: 'coffee',
    name: 'Trade file — 60 checked names',
    price: 19,
    body: 'Sixty brandable names for one trade, each read against the registry at build time. Every live name carries the registry it was read from, every taken one carries the owner, the date and whether it is parked. Delivered as a page you keep, and the same list as plain text.',
    who: 'A shop, cart or studio naming itself this week.',
  },
  {
    slug: 'three',
    name: 'Three-trade file — 180 checked names',
    price: 39,
    body: 'Three trades in one file, or one trade across three registries. Same read, same stamps, three times the ground. Useful when the business is not pinned to a category yet.',
    who: 'Anyone deciding between two directions.',
  },
  {
    slug: 'naming',
    name: 'Naming job — five days, three finalists',
    price: 95,
    body: 'A brief, forty checked names, a written cut down to three finalists with the register read again on delivery, and the reasoning for each. Naming is the part a generator cannot finish: the shortlist is chosen, not printed.',
    who: 'A real launch with a deadline and somebody to answer to.',
  },
];

const orderHref = (ctx, p) => {
  const link = ctx.cfg('packs.' + p.slug) || '';
  if (link) return link;
  const subject = encodeURIComponent(`Order: ${p.name}`);
  const body = encodeURIComponent(
    `Pack: ${p.name} ($${p.price})\nTrade or brief:\nRegistries to include:\n\nI will send payment on your reply.`
  );
  return `mailto:${ctx.cfg('contactEmail')}?subject=${subject}&body=${body}`;
};

exports.packs = (ctx, industries) => {
  const body = `
<p class="official" style="margin-top:1.2rem">Packs</p>
<h1 class="lede">One read is free. A file is for the day you actually have to pick.</h1>
<p class="dek">The register changes hourly and a checked list has a shelf life, so every pack is stamped with the minute it was read and sold as a dated document, not as an evergreen PDF.</p>

<div class="spread" style="padding-top:1rem">
  ${PACKS.map(
    (p) => `<div class="pack">
    <div class="pack__head">
      <h2 class="pack__name">${ctx.esc(p.name)}</h2>
      <span class="pack__price">$${p.price}</span>
    </div>
    <p class="fine">${ctx.esc(p.who)}</p>
    <p class="prose">${ctx.esc(p.body)}</p>
    <p><a class="btn" href="${ctx.esc(orderHref(ctx, p))}"${orderHref(ctx, p).startsWith('http') ? ' rel="noopener"' : ''}>Order — $${p.price}</a></p>
  </div>`
  ).join('\n  ')}
</div>

<section>
  <h2 class="official">What happens after you order</h2>
  <div class="spread prose">
    <div>
      <h3>Delivery</h3>
      <p>Trade files are built and sent within one working day, as a page and as plain text. The naming job runs five days from the brief, which is why it is the only thing here with a wait attached.</p>
    </div>
    <div>
      <h3>The rule</h3>
      <p>If a pack arrives and the register has already moved under half of it, it gets rebuilt once, free. If it is simply the wrong trade, say so inside 48 hours and it is swapped rather than refunded — a file is only worth the read.</p>
    </div>
  </div>
</section>

<section>
  <h2 class="official">Pick a trade</h2>
  <div class="prose">
    <ul class="plain index-list">
      ${industries
        .slice(0, 18)
        .map((i) => `<li>${ctx.esc(i.label)}</li>`)
        .join('\n      ')}
    </ul>
    <p class="fine">Anything else is fine as well: say the trade in the order mail. Packs are built from the register, not from a list of trades.</p>
  </div>
</section>

<section>
  <h2 class="official">Free, still</h2>
  <div class="prose">
    <p>None of this replaces the front page. Twenty-four names, live from the registry, no account, no email wall.</p>
    <p><a class="btn btn--ghost" href="./">Open the register</a></p>
  </div>
</section>`;

  return ctx.page(
    {
      title: 'Packs — checked name files — Landrush',
      desc: 'Dated, register-checked name files: $19 for sixty names in one trade, $39 for three trades, $95 for a naming job with three finalists.',
      canonical: ctx.url('/packs/'),
      base: ctx.base,
    },
    body
  );
};
