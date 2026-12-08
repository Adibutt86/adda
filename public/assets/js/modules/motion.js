/**
 * ADDA – motion hooks (design-system.md §9; styles in assets/css/motion.css).
 *
 * 1. Measures every `.draw` SVG shape so technical drawings can draw
 *    themselves (stroke-dasharray / --len).
 * 2. `[data-motion]` elements get `.is-in` once when they enter the viewport
 *    (process line, drawings, ICE status). CSS animates only under
 *    `prefers-reduced-motion: no-preference`; without IntersectionObserver,
 *    or with reduced motion, everything is shown in its final state at once.
 * 3. NOMICS results cross-fade briefly when a value changes discretely
 *    (typing, example, clear). While a slider is dragged the figures update
 *    live without animation – tabular figures keep them steady.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function measureDrawings() {
  document.querySelectorAll('.draw').forEach((shape) => {
    if (typeof shape.getTotalLength === 'function') {
      shape.style.setProperty('--len', Math.ceil(shape.getTotalLength()) + 1);
    }
  });
}

function observeInView() {
  const items = document.querySelectorAll('[data-motion]');
  if (!items.length) return;

  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.35, rootMargin: '0px 0px -10% 0px' }
  );
  items.forEach((el) => observer.observe(el));

  // If the visitor switches reduced motion on mid-visit, finish everything.
  reduceMotion.addEventListener?.('change', (event) => {
    if (event.matches) items.forEach((el) => el.classList.add('is-in'));
  });
}

function crossFadeCalcResults() {
  const outputs = document.querySelectorAll('[data-calc-out]');
  if (!outputs.length || typeof Element.prototype.animate !== 'function') return;

  let lastChange = 0;
  let dragging = false;
  document.addEventListener('pointerdown', (event) => {
    if (event.target instanceof Element && event.target.matches('input[type="range"]')) dragging = true;
  });
  document.addEventListener('pointerup', () => { dragging = false; });
  document.addEventListener('pointercancel', () => { dragging = false; });

  const observer = new MutationObserver((mutations) => {
    const now = performance.now();
    const rapid = now - lastChange < 250;
    lastChange = now;
    if (reduceMotion.matches || dragging || rapid) return;
    const changed = new Set(mutations.map((m) => (m.target.nodeType === 1 ? m.target : m.target.parentElement)));
    changed.forEach((el) => {
      if (!el || !el.matches('[data-calc-out]')) return;
      el.animate(
        [{ opacity: 0.35, transform: 'translateY(3px)' }, { opacity: 1, transform: 'none' }],
        { duration: 180, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
      );
    });
  });
  outputs.forEach((el) => observer.observe(el, { childList: true, characterData: true, subtree: true }));
}

export function initMotion() {
  measureDrawings();
  observeInView();
  crossFadeCalcResults();
}
