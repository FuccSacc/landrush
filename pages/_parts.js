'use strict';
// Shared blocks. Everything returns HTML strings with relative hrefs.

const TLD_CHOICES = ['com', 'io', 'ai', 'dev', 'co', 'app', 'net', 'xyz', 'sh', 'studio'];

exports.registerForm = (ctx, { value = '', tld = 'com', label = 'Search the register', hint = true } = {}) => {
  const opts = TLD_CHOICES.map(
    (t) => `<option value="${t}"${t === tld ? ' selected' : ''}>.${t}</option>`
  ).join('');
  return `<form class="register" data-form novalidate>
  <label class="register__label" for="q">${ctx.esc(label)}</label>
  <div class="register__row">
    <input id="q" type="search" name="q" value="${ctx.esc(value)}" placeholder="roastery" data-q
      autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="qhint">
    <select aria-label="Registry" data-tld>${opts}</select>
    <button class="btn btn--stamp" type="submit" data-go>Read the register</button>
  </div>
  ${hint ? `<p class="register__meta" id="qhint">
    <span>Free, ungated, no account. <b data-count>24</b> names per read.</span>
    <button class="btn btn--ghost" type="button" data-again disabled>Reshuffle</button>
    <button class="btn btn--ghost" type="button" data-copy>Copy live names</button>
    <button class="btn btn--ghost" type="button" data-bulk>Need 60?</button>
  </p>` : ''}
</form>`;
};

exports.entries = () => `<p class="live-region" role="status" aria-live="polite" data-status>
  Type a word and read the register. Every verdict comes straight from the registry running the TLD.
</p>
<ol class="entries entries--split" data-entries></ol>`;

exports.specimen = (ctx) => {
  const names = ['holm', 'cinderly', 'northloam', 'tallow', 'brimstone', 'kestrel', 'quarry', 'sedge', 'wickline', 'delve', 'ember', 'stook'];
  return `<div class="specimen" aria-label="Specimen names">
  ${names.map((n) => `<button type="button" data-specimen="${n}">${n}</button>`).join('\n  ')}
</div>`;
};

exports.disclosure = () => `<p class="fine">Registrar links are affiliate links. The price you pay is the registrar's own price; the commission comes out of it, not on top.</p>`;

// Static, build-time registry read. Rendered as HTML so crawlers and no-JS
// readers get real names and real owners, not an empty list.
exports.snapshotList = (ctx, rows) => {
  if (!rows || !rows.length) return '';
  const when = new Date(rows[0].at || Date.now()).toISOString().replace('T', ' ').slice(0, 16);

  const items = rows
    .map((r) => {
      if (r.status === 'available') {
        return `<li class="entry entry--live">
      <span class="entry__num"></span>
      <a class="entry__name" href="${ctx.esc(ctx.aff('porkbun', r.name))}" rel="sponsored noopener">${ctx.esc(r.name)}</a>
      <div class="entry__row"><span class="stamp">Live</span><span class="entry__note">no registry record</span></div>
      <div class="entry__act"><a href="${ctx.esc(ctx.aff('namecheap', r.name))}" rel="sponsored noopener">Namecheap</a></div>
    </li>`;
      }
      if (r.status === 'dropping') {
        return `<li class="entry entry--live">
      <span class="entry__num"></span>
      <a class="entry__name" href="${ctx.esc(ctx.aff('namecheap', r.name))}" rel="sponsored noopener">${ctx.esc(r.name)}</a>
      <div class="entry__row"><span class="stamp stamp--redemption">Redemption</span><span class="entry__note">expired, dropping</span></div>
    </li>`;
      }
      if (r.status === 'taken') {
        const yr = r.created ? (Date.now() - new Date(r.created)) / 31557600000 : 0;
        return `<li class="entry entry--taken">
      <span class="entry__num"></span>
      <span class="entry__name">${ctx.esc(r.name)}</span>
      <div class="entry__row"><span class="entry__note">taken</span></div>
      <div class="record">
        <span>Registrar <b>${ctx.esc(r.registrar || 'not published')}</b></span>
        ${r.created ? `<span>Registered <b>${ctx.esc(String(r.created).slice(0, 10))}</b>${yr >= 1 ? ` · ${yr.toFixed(1)} yr held` : ''}</span>` : ''}
        ${r.parked ? '<b>Parked — nothing is running here</b>' : ''}
      </div>
    </li>`;
      }
      return `<li class="entry"><span class="entry__num"></span><span class="entry__name">${ctx.esc(r.name)}</span>
      <div class="entry__row"><span class="tag">No answer</span></div></li>`;
    })
    .join('\n');

  return `<p class="fine">Read from the registry at ${ctx.esc(when)} UTC. The register moves; reread below before you act.</p>
<ol class="entries entries--split entries--static">
${items}
</ol>`;
};
