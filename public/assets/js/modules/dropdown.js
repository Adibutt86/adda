/**
 * Disclosure dropdowns (header "MORE" menu).
 * Click / Enter / Space toggles; Esc closes and returns focus;
 * clicking outside or tabbing away closes; ArrowDown opens and focuses the first item.
 */
export function initDropdowns() {
  document.querySelectorAll('[data-dropdown]').forEach((wrapper) => {
    const button = wrapper.querySelector('[aria-controls]');
    const panel = button && document.getElementById(button.getAttribute('aria-controls'));
    if (!button || !panel) return;

    const links = () => [...panel.querySelectorAll('a, button')];
    const isOpen = () => button.getAttribute('aria-expanded') === 'true';

    const open = (focusFirst = false) => {
      button.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
      if (focusFirst) links()[0]?.focus();
    };
    const close = (returnFocus = false) => {
      if (!isOpen()) return;
      button.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
      if (returnFocus) button.focus();
    };

    button.addEventListener('click', () => (isOpen() ? close() : open()));

    button.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        open(true);
      }
    });

    panel.addEventListener('keydown', (event) => {
      const items = links();
      const index = items.indexOf(document.activeElement);
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        items[(index + 1) % items.length].focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        items[(index - 1 + items.length) % items.length].focus();
      }
    });

    wrapper.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close(true);
    });

    wrapper.addEventListener('focusout', (event) => {
      if (!wrapper.contains(event.relatedTarget)) close();
    });

    document.addEventListener('click', (event) => {
      if (!wrapper.contains(event.target)) close();
    });

    panel.addEventListener('click', (event) => {
      if (event.target.closest('a')) close();
    });
  });
}
