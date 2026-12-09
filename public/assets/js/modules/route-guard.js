/**
 * Route guard for the phased build.
 *
 * Every link uses its final root-relative URL (sitemap.md), so nothing needs
 * rewriting as pages are built. Until a page exists, clicking its link opens an
 * accessible dialog naming the destination instead of a 404.
 * To release a page: add its path (with trailing slash) to BUILT_PAGES.
 */

const BUILT_PAGES = new Set([
  // Home and the ten ADDA destinations
  '/', '/build/', '/build/start/', '/nomics/', '/ice/', '/tek/', '/difference/', '/qual/', '/done/', '/now/', '/me/', '/ask/',
  // Audience landing pages
  '/developers/', '/architects/', '/homeowners/',
  // Detail pages (tools/build_details.py) – products, plus template previews
  '/tek/wall-panels/', '/tek/roof-trusses/', '/tek/posi-joists/',
  '/build/design-name/', '/ice/innovation-project/', '/done/project-name/', '/now/article-name/',
  // Company pages (About, Team, Project Blog, Benefits, Contact)
  '/about/', '/about/team/', '/projects/', '/benefits/', '/contact/',
  // Legal
  '/privacy/', '/cookies/', '/accessibility/',
]);

// Whole sections whose detail pages are all built (project blog posts)
const BUILT_PREFIXES = ['/projects/'];

const DETAIL_NAMES = {
  build: 'House design',
  ice: 'Innovation project',
  done: 'Case study',
  now: 'Article',
};

const ROUTES = {
  build: { title: 'ADDA-BUILD', tagline: 'Bring your vision to life.', colour: 'pink' },
  nomics: { title: 'ADDA-NOMICS', tagline: 'The economics of building smarter.', colour: 'gold' },
  ice: { title: 'ADDA-ICE', tagline: 'Engineering the future.', colour: 'pink' },
  tek: { title: 'ADDA-TEK', tagline: 'Technology meets construction.', colour: 'gold' },
  difference: { title: 'ADDA-DIFFERENCE', tagline: 'Why build any other way?', colour: 'pink' },
  qual: { title: 'ADDA-QUAL', tagline: 'Excellence you can measure.', colour: 'pink' },
  done: { title: 'ADDA-DONE', tagline: 'The proof is in the projects.', colour: 'gold' },
  now: { title: 'ADDA-NOW', tagline: 'Shaping tomorrow, today.', colour: 'pink' },
  me: { title: 'ADDA-ME', tagline: 'Your project. Your space.', colour: 'gold' },
  ask: { title: 'ADDA-ASK', tagline: "Let's build something together.", colour: 'pink' },
  developers: { title: 'Developers', tagline: 'Build smarter at scale.' },
  architects: { title: 'Architects', tagline: 'Design with confidence.' },
  homeowners: { title: 'Homeowners', tagline: 'Your home starts here.' },
  privacy: { title: 'Privacy policy', tagline: 'Policy text to be supplied by ADDA.' },
  cookies: { title: 'Cookie policy', tagline: 'Policy text to be supplied by ADDA.' },
  accessibility: { title: 'Accessibility statement', tagline: 'Statement to be supplied by ADDA.' },
};

const PRODUCT_NAMES = {
  'wall-panels': 'Wall panels',
  'roof-trusses': 'Roof trusses',
  'posi-joists': 'Posi-Joists',
};

/** Normalised page path: "/build/index.html" → "/build/", "/build" → "/build/". */
export function pagePath(pathname) {
  let path = pathname.replace(/index\.html$/, '');
  if (!path.endsWith('/')) path += '/';
  return path;
}

export function initRouteGuard() {
  const dialog = document.querySelector('[data-route-dialog]');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const els = {
    eyebrow: dialog.querySelector('[data-dialog-eyebrow]'),
    title: dialog.querySelector('[data-dialog-title]'),
    tagline: dialog.querySelector('[data-dialog-tagline]'),
    text: dialog.querySelector('[data-dialog-text]'),
  };
  let opener = null;

  const show = ({ eyebrow, title, tagline, text, colour }) => {
    els.eyebrow.textContent = eyebrow;
    els.title.textContent = title;
    els.title.className = `dialog__title${colour ? ` sb--${colour}` : ''}`;
    els.tagline.textContent = tagline;
    els.tagline.hidden = !tagline;
    els.text.textContent = text;
    dialog.showModal();
  };

  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;

    // Links or actions that depend on client input / a later phase
    //   data-pending="social"  → social profile URL not yet supplied
    //   data-pending="feature" → data-label (title) + data-pending-text (explanation)
    if (link.dataset.pending) {
      event.preventDefault();
      opener = link;
      const label = link.dataset.label || 'This link';
      if (link.dataset.pending === 'social') {
        show({
          eyebrow: 'Client input required',
          title: `ADDA on ${label}`,
          tagline: '',
          text: `The ${label} profile address has not been supplied yet. It will be linked here once ADDA confirms its social media URLs.`,
        });
      } else {
        show({
          eyebrow: link.dataset.pendingEyebrow || 'Later phase',
          title: label,
          tagline: '',
          text: link.dataset.pendingText || 'This feature is part of a later development phase.',
        });
      }
      return;
    }

    const url = new URL(link.getAttribute('href'), document.baseURI);
    if (url.origin !== window.location.origin) return; // external links behave normally
    const path = pagePath(url.pathname);
    if (BUILT_PAGES.has(path) || BUILT_PREFIXES.some((prefix) => path.startsWith(prefix))) return; // built pages & in-page anchors

    event.preventDefault();
    opener = link;
    const segments = path.split('/').filter(Boolean);
    const key = segments[0] ?? '';
    const route = ROUTES[key] ?? { title: 'Coming soon', tagline: '' };
    let sub = null;
    if (segments[1]) sub = key === 'tek' ? PRODUCT_NAMES[segments[1]] ?? 'Product' : DETAIL_NAMES[key] ?? null;
    show({
      eyebrow: 'Next development phase',
      title: sub ? `${route.title} · ${sub}` : route.title,
      tagline: route.tagline,
      colour: route.colour,
      text: 'This page is part of a later development batch. Approved pages are released one batch at a time.',
    });
  });

  dialog.querySelectorAll('[data-dialog-close]').forEach((btn) => btn.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close(); // click on backdrop
  });
  dialog.addEventListener('close', () => {
    opener?.focus();
    opener = null;
  });
}
