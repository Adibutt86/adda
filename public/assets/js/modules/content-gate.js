/**
 * Content gate (approved rule: hide projects, news and testimonials until
 * approved content exists – no concept fillers on the live site).
 *
 * Sections carry data-gate and the hidden attribute in the HTML, so they stay
 * hidden even without JavaScript. Add ?review=1 to the URL to show the
 * placeholder layouts for design review.
 */
export function initContentGate() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has('review')) return;

  const gated = document.querySelectorAll('[data-gate]');
  gated.forEach((section) => {
    section.hidden = false;
    const flag = document.createElement('div');
    flag.className = 'review-flag';
    flag.innerHTML =
      '<span class="pending-tag">Review mode – hidden on the live site until approved content is supplied</span>';
    const target = section.querySelector('.container') ?? section;
    target.prepend(flag);
  });

  const banner = document.createElement('div');
  banner.className = 'review-banner';
  banner.setAttribute('role', 'status');
  const live = new URL(window.location.href);
  live.searchParams.delete('review');
  banner.innerHTML = `Review mode: ${gated.length} gated placeholder sections are visible. <a href="${live.pathname}${live.search}${live.hash}">View as live</a>`;
  document.body.prepend(banner);
}
