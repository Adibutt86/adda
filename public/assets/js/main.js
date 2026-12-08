/**
 * ADDA – site entry point.
 * Each module is self-contained so it can be reused on inner pages.
 */
import { initHeader } from './modules/header.js';
import { initMobileMenu } from './modules/mobile-menu.js';
import { initDropdowns } from './modules/dropdown.js';
import { initStickyCta } from './modules/sticky-cta.js';
import { initMotion } from './modules/motion.js';
import { initNomicsCalculator } from './modules/nomics.js';
import { initRouteGuard } from './modules/route-guard.js';
import { initContentGate } from './modules/content-gate.js';
import { initFooter } from './modules/footer.js';
import { initNavState } from './modules/nav-state.js';
import { initBuildIntake } from './modules/build-intake.js';
import { initNomicsPage } from './modules/nomics-page.js';
import { initFilters } from './modules/filters.js';
import { initProtoForms } from './modules/proto-form.js';
import { initTabs } from './modules/tabs.js';
import { initCopyLink } from './modules/copy-link.js';

const run = (name, fn) => {
  try {
    fn();
  } catch (error) {
    console.error(`[ADDA] ${name} failed to initialise`, error);
  }
};

run('content gate', initContentGate); // first: may reveal sections that other modules observe
run('header', initHeader);
run('dropdowns', initDropdowns);
run('mobile menu', initMobileMenu);
run('sticky CTA', initStickyCta);
run('motion', initMotion);
run('route guard', initRouteGuard);
run('footer', initFooter);
run('nav state', initNavState);
document.querySelectorAll('[data-calc]').forEach((form) => run('NOMICS calculator', () => initNomicsCalculator(form)));
run('NOMICS page', initNomicsPage); // after the calculator: may prefill it
run('BUILD intake', initBuildIntake);
run('filters', initFilters);
run('prototype forms', initProtoForms);
run('tabs', initTabs);
run('copy link', initCopyLink);
