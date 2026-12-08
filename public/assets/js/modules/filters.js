/**
 * Reusable list filter (DONE projects, NOW stories, later BUILD designs).
 *
 * Markup:
 *   <div class="filter-bar" data-filter="list-id">
 *     <button class="filter-chip" data-filter-key="pillar" data-filter-value="all" aria-pressed="true">All</button>
 *     <button class="filter-chip" data-filter-key="pillar" data-filter-value="inside">Inside ADDA</button>
 *     <select class="select" data-filter-key="county">…<option value="all">All counties</option>…</select>
 *     <p class="filter-status" data-filter-status aria-live="polite"></p>
 *   </div>
 *   <ul id="list-id"> <li data-pillar="inside" data-county="cork">…</li> </ul>
 *
 * An item matches when, for every key, the chosen value is "all" or appears in
 * the item's data-<key> (space-separated). Without JavaScript all items show.
 */
export function initFilters() {
  document.querySelectorAll('[data-filter]').forEach((bar) => {
    const list = document.getElementById(bar.dataset.filter);
    if (!list) return;
    const items = [...list.children];
    const status = bar.querySelector('[data-filter-status]');
    const chosen = {};

    const apply = () => {
      let shown = 0;
      items.forEach((item) => {
        const match = Object.entries(chosen).every(([key, value]) => {
          if (!value || value === 'all') return true;
          return (item.dataset[key] || '').split(/\s+/).includes(value);
        });
        item.hidden = !match;
        if (match) shown += 1;
      });
      if (status) {
        status.textContent = shown
          ? `Showing ${shown} of ${items.length}`
          : 'No items match these filters.';
      }
    };

    bar.querySelectorAll('button[data-filter-key]').forEach((btn) => {
      const key = btn.dataset.filterKey;
      if (btn.getAttribute('aria-pressed') === 'true') chosen[key] = btn.dataset.filterValue;
      btn.addEventListener('click', () => {
        bar.querySelectorAll(`button[data-filter-key="${key}"]`).forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        );
        chosen[key] = btn.dataset.filterValue;
        apply();
      });
    });

    bar.querySelectorAll('select[data-filter-key]').forEach((select) => {
      chosen[select.dataset.filterKey] = select.value;
      select.addEventListener('change', () => {
        chosen[select.dataset.filterKey] = select.value;
        apply();
      });
    });

    apply();
  });
}
