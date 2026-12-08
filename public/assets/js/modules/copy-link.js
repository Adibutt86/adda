/**
 * "Copy link" button on article pages ([data-copy-link]).
 * Uses the Clipboard API; shows the result in the button label.
 */
export function initCopyLink() {
  document.querySelectorAll('[data-copy-link]').forEach((btn) => {
    const original = btn.textContent;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        btn.textContent = 'Link copied';
      } catch {
        btn.textContent = 'Copy failed – use the address bar';
      }
      window.setTimeout(() => (btn.textContent = original), 2500);
    });
  });
}
