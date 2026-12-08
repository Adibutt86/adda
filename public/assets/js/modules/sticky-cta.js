/**
 * Sticky mobile "Start building" bar.
 * Appears once the hero buttons scroll out of view; hides while the mobile
 * menu is open or while a form field has focus (so it never covers inputs).
 */
export function initStickyCta() {
  const bar = document.querySelector('[data-sticky-cta]');
  if (!bar) return;

  const heroCta = document.getElementById('hero-cta');
  let heroVisible = Boolean(heroCta);
  let typing = false;

  const update = () => {
    const menuOpen = document.body.classList.contains('menu-open');
    bar.classList.toggle('is-visible', !heroVisible && !typing && !menuOpen);
  };

  if (heroCta && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0 }
    ).observe(heroCta);
  } else {
    heroVisible = false;
  }

  const isField = (el) => el && el.matches('input:not([type="range"]), select, textarea');
  document.addEventListener('focusin', (event) => {
    typing = isField(event.target);
    update();
  });
  document.addEventListener('focusout', () => {
    typing = false;
    // wait a tick: focus may move straight to another field
    window.setTimeout(() => {
      typing = isField(document.activeElement);
      update();
    }, 50);
  });

  new MutationObserver(update).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  update();
}
