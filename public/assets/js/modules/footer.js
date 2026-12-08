/**
 * Footer: link groups are open on desktop and collapse into accordions on
 * mobile (they stay open if JavaScript is unavailable). Also sets the year.
 */
const MOBILE = window.matchMedia('(max-width: 899.98px)');

export function initFooter() {
  const groups = document.querySelectorAll('[data-footer-group]');
  const apply = () =>
    groups.forEach((group) => {
      group.open = !MOBILE.matches;
      // On desktop the summary is only a heading – take it out of the tab order
      const summary = group.querySelector('summary');
      if (summary) summary.tabIndex = MOBILE.matches ? 0 : -1;
    });
  apply();
  MOBILE.addEventListener('change', apply);

  // Desktop: keep groups open (summary is not interactive there)
  groups.forEach((group) =>
    group.addEventListener('toggle', () => {
      if (!MOBILE.matches && !group.open) group.open = true;
    })
  );

  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}
