/**
 * Marks the current page in the shared header, mobile menu and footer
 * (aria-current="page" → pink underline / highlight). Keeps the partials
 * identical on every page – no per-page edits needed.
 * Detail and flow pages highlight their parent section (/build/start/ → BUILD).
 */
import { pagePath } from './route-guard.js';

export function initNavState() {
  const current = pagePath(window.location.pathname);
  const section = current === '/' ? '/' : `/${current.split('/').filter(Boolean)[0]}/`;

  const selector = '.primary-nav a[href], .dropdown a[href], .header-actions a.header-link[href], .mobile-menu a[href], .footer-list a[href]';
  document.querySelectorAll(selector).forEach((link) => {
    const target = pagePath(new URL(link.getAttribute('href'), window.location.href).pathname);
    // exact page → "page"; a page inside the section (/about/team/ → About Us, a blog post → Project Posts) → "true"
    if (target === current) link.setAttribute('aria-current', 'page');
    else if (target === section && section !== '/') link.setAttribute('aria-current', 'true');
  });

  // Current page inside a dropdown → highlight its button as well
  document.querySelectorAll('[data-dropdown]').forEach((dropdown) => {
    if (dropdown.querySelector('.dropdown [aria-current]')) {
      dropdown.querySelector('.primary-nav__link')?.classList.add('is-current');
    }
  });
}
