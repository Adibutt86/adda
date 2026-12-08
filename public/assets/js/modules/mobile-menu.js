/**
 * Full-screen mobile menu: toggle, scroll lock, focus trap, Esc to close,
 * auto-close when the viewport grows to the desktop navigation breakpoint.
 */
const DESKTOP_NAV = window.matchMedia('(min-width: 1200px)');

export function initMobileMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (!toggle || !menu) return;

  const focusables = () =>
    [...menu.querySelectorAll('a[href], button:not([disabled])'), toggle].filter((el) => el.offsetParent !== null);

  const open = () => {
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('is-locked', 'menu-open');
    menu.querySelector('a[href]')?.focus();
  };

  const close = (returnFocus = true) => {
    if (menu.hidden) return;
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('is-locked', 'menu-open');
    if (returnFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => (menu.hidden ? open() : close()));

  document.addEventListener('keydown', (event) => {
    if (menu.hidden) return;
    if (event.key === 'Escape') {
      close();
      return;
    }
    if (event.key === 'Tab') {
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Any link inside the menu closes it (route guard or in-page navigation follows).
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a[href]')) close(false);
  });

  DESKTOP_NAV.addEventListener('change', (event) => {
    if (event.matches) close(false);
  });
}
