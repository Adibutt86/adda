/**
 * Accessible tabs (WAI-ARIA tabs pattern) – ADDA-ME register / sign-in.
 *
 *   <div data-tabs>
 *     <div role="tablist" aria-label="…">
 *       <button role="tab" id="tab-a" aria-controls="panel-a" aria-selected="true" data-tab-hash="register">…</button>
 *       <button role="tab" id="tab-b" aria-controls="panel-b" aria-selected="false" tabindex="-1" data-tab-hash="signin">…</button>
 *     </div>
 *     <div role="tabpanel" id="panel-a" aria-labelledby="tab-a">…</div>
 *     <div role="tabpanel" id="panel-b" aria-labelledby="tab-b" hidden>…</div>
 *   </div>
 *
 * Click or ←/→/Home/End to switch. A matching URL hash (#signin) selects a tab,
 * and links to that hash elsewhere on the page switch tabs too. Without JS every
 * panel is visible (the hidden attribute is added by this script only).
 */
export function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    if (!tabs.length) return;
    const panelOf = (tab) => document.getElementById(tab.getAttribute('aria-controls'));

    const select = (tab, focus = false) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = panelOf(t);
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (event) => {
        const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
        if (!(event.key in keys)) return;
        event.preventDefault();
        select(tabs[(keys[event.key] + tabs.length) % tabs.length], true);
      });
    });

    const fromHash = () => {
      const hash = window.location.hash.slice(1);
      const match = tabs.find((t) => t.dataset.tabHash === hash);
      if (match) {
        select(match);
        root.scrollIntoView({ block: 'start' });
      }
    };
    window.addEventListener('hashchange', fromHash);

    select(tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0]);
    fromHash();
  });
}
