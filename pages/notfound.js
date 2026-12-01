'use strict';
const parts = require('./_parts');

exports.notFound = (ctx) => {
  const body = `
<p class="official" style="margin-top:1.2rem">No record</p>
<p class="lede">This page is not in the register.</p>
<p class="dek">Either it moved or it was never minted. Both are cheap to recover from.</p>

${parts.registerForm(ctx, { value: 'newco' })}
${parts.entries()}

<section>
  <h2 class="official">Sections</h2>
  <div class="prose">
    <p><a href="../">The register</a> · <a href="../names/">Names by trade</a> · <a href="../guides/">Field notes</a> · <a href="../packs/">Packs</a></p>
  </div>
</section>`;

  return ctx.page(
    {
      title: 'No record — Landrush',
      desc: 'That page is not in the register. Read a name instead.',
      canonical: ctx.url('/404'),
      base: '../',
      scripts: '<script type="module" src="../assets/js/checker.js"></script>',
    },
    body
  );
};
