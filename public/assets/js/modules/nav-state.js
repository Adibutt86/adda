/**
 * Marks the current page in the shared header, mobile menu and footer
 * (aria-current="page" → pink underline / highlight). Keeps the partials
 * identical on every page – no per-page edits needed.
 * Detail and flow pages highlight their parent section (/build/start/ → BUILD).
 */
import { pagePath } from './route-guard.js';

export function initNavState() {
  const current = pagePath(window.location.pathname);
  if (current === '/') return;
  const section = `/${current.split('/').filter(Boolean)[0]}/`;

  const selector = '.primary-nav a[href], .dropdown a[href], .header-actions a.header-link[href], .mobile-menu a[href], .footer-list a[href]';
  document.querySelectorAll(selector).forEach((link) => {
    const target = pagePath(new URL(link.getAttribute('href'), window.location.href).pathname);
    if (target === section) link.setAttribute('aria-current', current === section ? 'page' : 'true');
  });

  // Section inside the MORE dropdown → highlight the MORE button as well
  const more = document.querySelector('[data-dropdown]');
  if (more?.querySelector('.dropdown [aria-current]')) {
    more.querySelector('.primary-nav__link')?.classList.add('is-current');
  }
}
