/**
 * Full ADDA-NOMICS page extras (the calculator itself is nomics.js):
 *  - Prefill "Number of homes" from ?units= (sent by the BUILD intake flow).
 *  - "Download summary (PDF)": opens the browser print dialog with a print
 *    layout (inputs, results, date, methodology, disclaimer) – brief §09 output.
 *    Enabled only when results are shown.
 */
export function initNomicsPage() {
  const form = document.querySelector('[data-calc][data-calc-page]');
  if (!form) return;

  // Prefill from the BUILD flow
  const units = new URLSearchParams(window.location.search).get('units');
  if (units && /^\d+$/.test(units)) {
    const input = form.querySelector('[data-calc-input="units"]');
    if (input) {
      input.value = units;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const note = form.querySelector('[data-prefill-note]');
      if (note) {
        note.hidden = false;
        // The note only describes the carried-over value – hide it once that value changes
        const hide = () => (note.hidden = true);
        input.addEventListener('input', hide, { once: true });
        form.querySelector('[data-calc-example]')?.addEventListener('click', hide, { once: true });
        form.addEventListener('reset', hide, { once: true });
      }
    }
  }

  // Print / PDF summary
  const printBtn = document.querySelector('[data-calc-print]');
  const dateEl = document.querySelector('[data-print-date]');
  if (!printBtn) return;

  const sync = () => {
    const ready = ['user', 'example'].includes(form.dataset.calcState);
    printBtn.disabled = !ready;
    printBtn.title = ready ? '' : 'Enter all five assumptions first';
  };
  new MutationObserver(sync).observe(form, { attributes: true, attributeFilter: ['data-calc-state'] });
  sync();

  printBtn.addEventListener('click', () => {
    if (dateEl) {
      dateEl.textContent = new Intl.DateTimeFormat('en-IE', { dateStyle: 'long', timeStyle: 'short' }).format(new Date());
    }
    window.print();
  });
}
