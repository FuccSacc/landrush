// Chrome that is not the checker: the sweep clock in the masthead and the
// specimen strip on the landing page.

const clockEl = document.querySelector('[data-clock]');
if (clockEl) {
  const tick = () => {
    const now = new Date();
    const next = new Date(now);
    next.setUTCHours(24, 0, 0, 0);
    const mins = Math.max(0, Math.round((next - now) / 60000));
    clockEl.textContent =
      String(Math.floor(mins / 60)).padStart(2, '0') + 'h ' + String(mins % 60).padStart(2, '0') + 'm';
  };
  tick();
  setInterval(tick, 30000);
}

// specimen strip: click a name to load it into the register box
const input = document.querySelector('[data-q]');
document.querySelectorAll('[data-specimen]').forEach((b) => {
  b.addEventListener('click', () => {
    if (!input) return;
    input.value = b.dataset.specimen;
    input.focus();
    document.querySelector('[data-go]')?.click();
  });
});

// year in footer
document.querySelectorAll('[data-year]').forEach((n) => (n.textContent = new Date().getFullYear()));
