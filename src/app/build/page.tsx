import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA-BUILD – Bring your project to life | ADDA",
  description:
    "Explore house designs, upload your own plans or configure a development. Choose your preferences and take the next step towards an engineered timber-frame solution.",
};

export default function BuildPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* SECTION HERO ======================================================= */}
        <section className="page-hero theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Build
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">ADDA-BUILD</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--pink">ADDA-BUILD</span>
                <span className="page-hero__tagline">Bring your vision to life.</span>
              </p>
              <h1 id="page-title">Bring your project to life.</h1>
              <p className="lead">
                Explore house designs, upload your own plans or configure a development. Choose your preferences and
                take the next step towards an engineered timber-frame solution.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="/build/start/">
                  Start your project{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="/nomics/">
                  Continue to ADDA-NOMICS
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="Three ways to start">
                {" "}
                <li>Browse designs</li>
                <li>Upload plans</li>
                <li>Configure a development</li>{" "}
              </ul>{" "}
              <a className="link-arrow" href="#how-it-works">
                How it works{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* THREE WAYS TO START ================================================ */}
        <section className="section audience theme-dark" aria-labelledby="routes-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Three ways to start</p>
                <h2 id="routes-title">Choose how you want to begin.</h2>
              </div>
            </div>
            <ul className="audience-grid" role="list">
              {" "}
              <li>
                {" "}
                <a className="audience-card" href="#designs">
                  {" "}
                  <div className="media">
                    {" "}
                    <img
                      src="/assets/img/concept/concept-home-exterior.webp"
                      width="853"
                      height="235"
                      loading="lazy"
                      decoding="async"
                      alt="Concept image (not an ADDA project): contemporary timber-clad home at dusk"
                    />{" "}
                    <span className="concept-label concept-label--top">Concept image</span>{" "}
                  </div>
                  <div className="audience-card__body">
                    {" "}
                    <span className="audience-card__index">01</span>{" "}
                    <h3 className="audience-card__title">Browse designs</h3>
                    <p className="audience-card__text">
                      Explore approved house designs, each with floor area, bedrooms, drawings and images.
                    </p>{" "}
                    <span className="audience-card__cta">
                      Browse designs{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </span>{" "}
                  </div>{" "}
                </a>{" "}
              </li>{" "}
              <li>
                {" "}
                <a className="audience-card" href="/build/start/?route=upload">
                  {" "}
                  <div className="media">
                    {" "}
                    <img
                      src="/assets/img/concept/concept-cad-design.webp"
                      width="500"
                      height="170"
                      loading="lazy"
                      decoding="async"
                      alt="Concept image (not an ADDA project): timber-frame wall drawing on a digital design screen"
                    />{" "}
                    <span className="concept-label concept-label--top">Concept image</span>{" "}
                  </div>
                  <div className="audience-card__body">
                    {" "}
                    <span className="audience-card__index">02</span>{" "}
                    <h3 className="audience-card__title">Upload your plans</h3>
                    <p className="audience-card__text">
                      Already have drawings? Upload your PDF plans and tell us about your site and requirements.
                    </p>{" "}
                    <span className="audience-card__cta">
                      Upload plans{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </span>{" "}
                  </div>{" "}
                </a>{" "}
              </li>{" "}
              <li>
                {" "}
                <a className="audience-card" href="/build/start/?route=development">
                  {" "}
                  <div className="media">
                    {" "}
                    <img
                      src="/assets/img/concept/concept-panel-production.webp"
                      width="500"
                      height="170"
                      loading="lazy"
                      decoding="async"
                      alt="Concept image (not an ADDA facility): timber-frame panel on an automated production line"
                    />{" "}
                    <span className="concept-label concept-label--top">Concept image</span>{" "}
                  </div>
                  <div className="audience-card__body">
                    {" "}
                    <span className="audience-card__index">03</span>{" "}
                    <h3 className="audience-card__title">Configure a development</h3>
                    <p className="audience-card__text">
                      Planning multiple homes? Enter units, site county, target date and requirements for your
                      development.
                    </p>{" "}
                    <span className="audience-card__cta">
                      Configure a development{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </span>{" "}
                  </div>{" "}
                </a>{" "}
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* DESIGN LIBRARY ===================================================== */}
        <section className="section section--lg theme-light" id="designs" aria-labelledby="designs-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Design library</p>
                <h2 id="designs-title">Browse house designs.</h2>
                <p className="lead">
                  Select a design as the starting point for your project, then choose your preferences.
                </p>
              </div>
            </div>
            <div className="empty-state">
              <div className="empty-state__text">
                <h3>The ADDA design library is being prepared.</h3>
                <p>
                  Approved house designs – each with floor area, bedrooms, drawings and images – will be published here.
                  Until then, upload your own plans or describe your project and our team will help you identify the
                  next step.
                </p>{" "}
                <span className="pending-tag">
                  [CLIENT INPUT REQUIRED] Design library: names, floor plans, floor areas, bedrooms, images
                </span>{" "}
              </div>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/build/start/?route=upload">
                  Upload your plans{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </div>
            </div>
            {/* Library layout – hidden until approved designs exist (?review=1 to preview) */}
            <div className="design-library" data-gate="designs" hidden>
              <div className="filter-bar" role="group" aria-label="Filter designs">
                {" "}
                <button className="filter-chip" type="button" aria-pressed="true">
                  All designs
                </button>{" "}
                <button className="filter-chip" type="button" aria-pressed="false">
                  Homeowners
                </button>{" "}
                <button className="filter-chip" type="button" aria-pressed="false">
                  Developers
                </button>{" "}
                <button className="filter-chip" type="button" aria-pressed="false">
                  [Bedrooms]
                </button>{" "}
              </div>
              <ul className="design-grid" role="list">
                {" "}
                <li>
                  <article className="design-card">
                    <div className="img-placeholder">
                      <span className="pending-tag">Design image – client input required</span>
                    </div>
                    <div className="design-card__body">
                      <h3>[Design name]</h3>
                      <div className="chip-list">
                        <span className="chip">[Floor area] m²</span>
                        <span className="chip">[Bedrooms] bedrooms</span>
                      </div>{" "}
                      <a className="link-arrow" href="/build/design-name/">
                        View design{" "}
                        <svg aria-hidden="true">
                          <use href="#i-arrow" />
                        </svg>
                      </a>{" "}
                    </div>
                  </article>
                </li>{" "}
                <li>
                  <article className="design-card">
                    <div className="img-placeholder">
                      <span className="pending-tag">Design image – client input required</span>
                    </div>
                    <div className="design-card__body">
                      <h3>[Design name]</h3>
                      <div className="chip-list">
                        <span className="chip">[Floor area] m²</span>
                        <span className="chip">[Bedrooms] bedrooms</span>
                      </div>{" "}
                      <a className="link-arrow" href="/build/design-name/">
                        View design{" "}
                        <svg aria-hidden="true">
                          <use href="#i-arrow" />
                        </svg>
                      </a>{" "}
                    </div>
                  </article>
                </li>{" "}
                <li>
                  <article className="design-card">
                    <div className="img-placeholder">
                      <span className="pending-tag">Design image – client input required</span>
                    </div>
                    <div className="design-card__body">
                      <h3>[Design name]</h3>
                      <div className="chip-list">
                        <span className="chip">[Floor area] m²</span>
                        <span className="chip">[Bedrooms] bedrooms</span>
                      </div>{" "}
                      <a className="link-arrow" href="/build/design-name/">
                        View design{" "}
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
        {/* HOW IT WORKS ======================================================= */}
        <section className="section section--lg process theme-silver" id="how-it-works" aria-labelledby="process-title">
          <div className="container">
            <div className="section-head section-head--center">
              <div className="section-head__text">
                <p className="eyebrow">How it works</p>
                <h2 id="process-title">Four steps to your project summary.</h2>
                <p className="lead">
                  Project › Design › Specification › Review – then continue to ADDA-NOMICS or request a quote.
                </p>
              </div>
            </div>
            <ol className="process-steps" role="list" data-motion="">
              {" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  1
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag">Project</span> <h3>Tell us who you are</h3>
                  <p>Choose your audience – developer, architect or homeowner – and your project type.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  2
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">Design</span> <h3>Choose a starting point</h3>
                  <p>Select an approved design or upload your own PDF plans.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  3
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">Specification</span> <h3>Add your requirements</h3>
                  <p>Enter your site county, number of units, target date and requirements.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  4
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">Review</span> <h3>Review and continue</h3>
                  <p>Review your summary, then continue to ADDA-NOMICS or request a quote.</p>
                </div>{" "}
              </li>{" "}
            </ol>
            <div className="process__foot">
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                All configurations are indicative until professionally reviewed.
              </p>{" "}
              <a className="btn btn--primary" href="/build/start/">
                Start your project{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* ENGINEERING BOUNDARY + LATER PHASE ================================= */}
        <section className="section section--lg theme-dark" aria-labelledby="boundary-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Engineering boundary</p>
              <h2 id="boundary-title">Indicative until professionally reviewed.</h2>
              <p className="lead">
                All configurations are indicative until professionally reviewed. ADDA-BUILD does not provide automatic
                planning approval, structural sign-off or a binding quotation.
              </p>
              <p className="text-muted">
                Transfer of validated designs to engineering, BIM and hsbCAD is a later, feasibility-led integration.
                Professional engineering review remains essential.
              </p>
              <div className="btn-row">
                {" "}
                <a className="btn btn--outline" href="/tek/">
                  Explore ADDA-TEK
                </a>{" "}
              </div>
            </div>
            <div>
              <p className="eyebrow">Coming in a later phase</p>
              <ul className="feature-list" role="list" style={{ marginTop: "var(--sp-5)" } as React.CSSProperties}>
                {" "}
                <li>
                  Interactive 3D visualisation <span className="status status--planned">Planned</span>
                </li>{" "}
                <li>
                  Approved layout and specification options <span className="status status--planned">Planned</span>
                </li>{" "}
                <li>
                  Multi-unit schedules <span className="status status--planned">Planned</span>
                </li>{" "}
                <li>
                  Saved versions in ADDA-ME <span className="status status--planned">Planned</span>
                </li>{" "}
                <li>
                  Downloadable project summaries <span className="status status--planned">Planned</span>
                </li>{" "}
              </ul>
              <p className="notice" style={{ marginTop: "var(--sp-5)" } as React.CSSProperties}>
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Only validated combinations will be offered; unavailable options will be shown clearly.
              </p>
            </div>
          </div>
        </section>
        {/* CTA ================================================================ */}
        <section className="cta-band theme-dark" aria-labelledby="cta-title">
          <div className="container cta-band__inner">
            <div>
              <p className="eyebrow">ADDA-BUILD</p>
              <h2 id="cta-title" className="cta-band__title">
                Start your project.
              </h2>
              <p className="lead">
                Choose your preferences and take the next step towards an engineered timber-frame solution.
              </p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/build/start/">
                Start your project{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href="/nomics/">
                Continue to ADDA-NOMICS
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
