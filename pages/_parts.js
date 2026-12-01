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
