import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA-NOW – See what is happening | ADDA",
  description:
    "Go behind the scenes at ADDA. Discover project updates, engineering insights, innovation news and the people helping shape a better way to build.",
};

export default function NowPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* SECTION HERO ======================================================= */}
        <section className="page-hero theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Now
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">ADDA-NOW</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--pink">ADDA-NOW</span>
                <span className="page-hero__tagline">Shaping tomorrow, today.</span>
              </p>
              <h1 id="page-title">See what is happening.</h1>
              <p className="lead">
                Go behind the scenes at ADDA. Discover project updates, engineering insights, innovation news and the
                people helping shape a better way to build.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="#follow">
                  Follow ADDA{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="/build/">
                  Explore ADDA-BUILD
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="Content pillars">
                {" "}
                <li>Inside ADDA</li>
                <li>In Action</li>
                <li>Insights</li>
                <li>ADDA-BOY</li>
                <li>ADDA-GRAM</li>{" "}
              </ul>{" "}
              <a className="link-arrow" href="#stories">
                Latest stories{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* CONTENT PILLARS ==================================================== */}
        <section className="section section--lg theme-dark" id="pillars" aria-labelledby="pillars-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Content pillars</p>
                <h2 id="pillars-title">Five ways to go behind the scenes.</h2>
                <p className="lead">
                  The ADDA-NOW content programme is set out in the ADDA digital strategy. Publishing begins once content
                  is approved.
                </p>
              </div>
            </div>
            <ul className="topic-grid" role="list">
              {" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">01</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-factory" />
                  </svg>
                </span>{" "}
                <h3>Inside ADDA</h3>
                <p>Factory tours and the people behind ADDA.</p>{" "}
                <span className="status status--planned">Planned content</span>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">02</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-play" />
                  </svg>
                </span>{" "}
                <h3>ADDA in Action</h3>
                <p>Installation and time-lapse.</p> <span className="status status--planned">Planned content</span>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">03</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-cube" />
                  </svg>
                </span>{" "}
                <h3>ADDA Insights</h3>
                <p>Research and housing economics.</p>{" "}
                <span className="status status--planned">Planned content</span>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">04</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-people" />
                  </svg>
                </span>{" "}
                <h3>ADDA-BOY</h3>
                <p>Success stories: approved customer feedback, employee achievements and project milestones.</p>{" "}
                <a className="link-arrow" href="/done/#adda-boy">
                  ADDA-BOY on ADDA-DONE{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">05</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-instagram" />
                  </svg>
                </span>{" "}
                <h3>ADDA-GRAM</h3>
                <p>Branded Instagram content and visual inspiration.</p>{" "}
                <span className="status status--planned">Planned content</span>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">06</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </span>{" "}
                <h3>Every story leads somewhere</h3>
                <p>Each article links to the relevant next step – ADDA-BUILD, ADDA-NOMICS or ADDA-ASK.</p>{" "}
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* STORIES ============================================================ */}
        <section className="section section--lg theme-silver" id="stories" aria-labelledby="stories-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow">Latest stories</p>
                <h2 id="stories-title">News, video and insights.</h2>
                <p className="lead">Project updates, engineering insights, innovation news and success stories.</p>
              </div>
            </div>
            <div className="empty-state">
              <div className="empty-state__text">
                <h3>No stories have been published yet.</h3>
                <p>
                  Launch articles and videos will appear here once approved. Follow ADDA to hear when they go live.
                </p>{" "}
                <span className="pending-tag">[CLIENT INPUT REQUIRED] Launch articles, videos and images</span>{" "}
              </div>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="#newsletter">
                  Get updates by email
                </a>{" "}
              </div>
            </div>
            {/* Story grid – hidden until approved content exists (?review=1 to preview) */}
            <div data-gate="now-stories" hidden style={{ marginTop: "var(--sp-7)" } as React.CSSProperties}>
              <div className="filter-bar" data-filter="now-list" role="group" aria-label="Filter stories">
                {" "}
                <button
                  className="filter-chip"
                  type="button"
                  data-filter-key="pillar"
                  data-filter-value="all"
                  aria-pressed="true"
                >
                  All
                </button>{" "}
                <button
                  className="filter-chip"
                  type="button"
                  data-filter-key="pillar"
                  data-filter-value="inside"
                  aria-pressed="false"
                >
                  Inside ADDA
                </button>{" "}
                <button
                  className="filter-chip"
                  type="button"
                  data-filter-key="pillar"
                  data-filter-value="action"
                  aria-pressed="false"
                >
                  ADDA in Action
                </button>{" "}
                <button
                  className="filter-chip"
                  type="button"
                  data-filter-key="pillar"
                  data-filter-value="insights"
                  aria-pressed="false"
                >
                  ADDA Insights
                </button>{" "}
                <button
                  className="filter-chip"
                  type="button"
                  data-filter-key="pillar"
                  data-filter-value="boy"
                  aria-pressed="false"
                >
                  ADDA-BOY
                </button>{" "}
                <p className="filter-status" data-filter-status="" aria-live="polite" />
              </div>
              <ul className="project-grid" id="now-list" role="list">
                {" "}
                <li data-pillar="inside">
                  <article className="news-card">
                    <div className="img-placeholder">
                      <span className="pending-tag">Featured image – client input required</span>
                    </div>
                    <div className="news-card__body">
                      <div className="news-card__meta">
                        <span className="chip chip--plain">Inside ADDA</span>
                        <span>[Date]</span>
                      </div>
                      <h3>[Featured story title]</h3>{" "}
                      <a className="link-arrow" href="/now/article-name/">
                        Read story{" "}
                        <svg aria-hidden="true">
                          <use href="#i-arrow" />
                        </svg>
                      </a>{" "}
                    </div>
                  </article>
                </li>{" "}
                <li data-pillar="action">
                  <article className="news-card">
                    <div className="img-placeholder">
                      <span className="pending-tag">Video thumbnail – client input required</span>
                    </div>
                    <div className="news-card__body">
                      <div className="news-card__meta">
                        <span className="chip chip--plain">ADDA in Action</span>
                        <span>[Date]</span>
                      </div>
                      <h3>[Video title]</h3>{" "}
                      <a className="link-arrow" href="/now/article-name/">
                        Watch{" "}
                        <svg aria-hidden="true">
                          <use href="#i-arrow" />
                        </svg>
                      </a>{" "}
                    </div>
                  </article>
                </li>{" "}
                <li data-pillar="insights">
                  <article className="news-card">
                    <div className="img-placeholder">
                      <span className="pending-tag">Image – client input required</span>
                    </div>
                    <div className="news-card__body">
                      <div className="news-card__meta">
                        <span className="chip chip--plain">ADDA Insights</span>
                        <span>[Date]</span>
                      </div>
                      <h3>[Article title]</h3>{" "}
                      <a className="link-arrow" href="/now/article-name/">
                        Read article{" "}
                        <svg aria-hidden="true">
                          <use href="#i-arrow" />
                        </svg>
                      </a>{" "}
                    </div>
                  </article>
                </li>{" "}
              </ul>
            </div>
          </div>
        </section>
        {/* FOLLOW + NEWSLETTER ================================================ */}
        <section className="section section--lg theme-dark" id="follow" aria-labelledby="follow-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Follow ADDA</p>
                <h2 id="follow-title">The website is the destination.</h2>
                <p className="lead">Social media is the distribution network – each channel has a clear purpose.</p>
              </div>
            </div>
            <ul className="topic-grid topic-grid--2" role="list">
              {" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__icon topic-card__icon--social" aria-hidden="true">
                  <svg>
                    <use href="#i-linkedin" />
                  </svg>
                </span>{" "}
                <h3>LinkedIn</h3>
                <p>
                  For developers, architects and investors: industry media, research and ADDA-ICE announcements.
                </p>{" "}
                <a className="link-arrow" href="#" data-pending="social" data-label="LinkedIn">
                  Follow on LinkedIn{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__icon topic-card__icon--social" aria-hidden="true">
                  <svg>
                    <use href="#i-instagram" />
                  </svg>
                </span>{" "}
                <h3>Instagram</h3>
                <p>Visual inspiration and ADDA-GRAM.</p>{" "}
                <a className="link-arrow" href="#" data-pending="social" data-label="Instagram">
                  Follow on Instagram{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__icon topic-card__icon--social" aria-hidden="true">
                  <svg>
                    <use href="#i-youtube" />
                  </svg>
                </span>{" "}
                <h3>YouTube</h3>
                <p>Factory tours, time-lapse installation and technical demonstrations.</p>{" "}
                <a className="link-arrow" href="#" data-pending="social" data-label="YouTube">
                  Watch on YouTube{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__icon topic-card__icon--social" aria-hidden="true">
                  <svg>
                    <use href="#i-facebook" />
                  </svg>
                </span>{" "}
                <h3>Facebook</h3>
                <p>Visual inspiration for homeowners.</p>{" "}
                <a className="link-arrow" href="#" data-pending="social" data-label="Facebook">
                  Follow on Facebook{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </li>{" "}
            </ul>
            <div className="process__foot" style={{ borderTopColor: "var(--adda-panel-2)" } as React.CSSProperties}>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Social content is shown as static previews that link to each platform – no tracking embeds without
                consent.
              </p>{" "}
              <span className="pending-tag">Social profile URLs – client input required</span>{" "}
            </div>
            {/* Newsletter */}
            <div className="split" id="newsletter" style={{ marginTop: "var(--sp-9)" } as React.CSSProperties}>
              <div className="split__text">
                <p className="eyebrow eyebrow--pink eyebrow--ruled">Newsletter</p>
                <h2>Updates by email.</h2>
                <p className="lead">
                  Permission-based updates on projects, insights and innovation. Unsubscribe at any time.
                </p>{" "}
                <span className="pending-tag">Newsletter platform – client input required</span>{" "}
              </div>
              <div>
                <form
                  className="flow__panel inline-form"
                  data-proto-form=""
                  data-success="newsletter-success"
                  noValidate
                  aria-label="Newsletter sign-up"
                >
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="nl-email">
                      Email address
                    </label>{" "}
                    <div className="inline-form__row">
                      {" "}
                      <input
                        className="input"
                        id="nl-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        data-message="Enter your email address."
                      />{" "}
                      <button className="btn btn--primary" type="submit">
                        Subscribe
                      </button>{" "}
                    </div>
                    <p className="field__error" data-error-for="email" role="alert" />
                  </div>{" "}
                  <label className="checkbox">
                    <input
                      type="checkbox"
                      name="consent"
                      required
                      data-message="Please confirm you would like to receive ADDA news."
                    />{" "}
                    <span>
                      I would like to receive ADDA news by email. See our{" "}
                      <a href="/privacy/" style={{ textDecoration: "underline" }}>
                        privacy policy
                      </a>
                      .
                    </span>
                  </label>{" "}
                  <p className="field__error" data-error-for="consent" role="alert" />
                  <p className="notice">
                    <svg aria-hidden="true">
                      <use href="#i-info" />
                    </svg>
                    Website prototype: no subscription is created.
                  </p>
                </form>
                <div className="flow__panel flow__confirm" id="newsletter-success" hidden>
                  <p className="eyebrow">Subscribed – prototype</p>
                  <h3 tabIndex={-1}>Thank you.</h3>
                  <p className="notice">
                    <svg aria-hidden="true">
                      <use href="#i-info" />
                    </svg>
                    Website prototype: no subscription has been created. On the live site you will receive a
                    confirmation email.
                  </p>
                  <div className="btn-row">
                    <button className="btn btn--outline btn--sm" type="button" data-proto-reset="">
                      Use another address
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CTA ================================================================ */}
        <section className="cta-band theme-dark" aria-labelledby="cta-title">
          <div className="container cta-band__inner">
            <div>
              <p className="eyebrow">ADDA-BUILD</p>
              <h2 id="cta-title" className="cta-band__title">
                Bring your project to life.
              </h2>
              <p className="lead">Explore house designs, upload your own plans or configure a development.</p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/build/">
                Explore ADDA-BUILD{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href="/ask/">
                Request a consultation
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
