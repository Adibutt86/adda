import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA-DIFFERENCE – Building a Better Way | ADDA",
  description:
    "Building a Better Way. We believe the construction journey should be simpler, more transparent and more responsive to the needs of developers, architects and homeowners.",
};

export default function DifferencePage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* SECTION HERO ======================================================= */}
        <section className="page-hero theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Difference
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">ADDA-DIFFERENCE</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--pink">ADDA-DIFFERENCE</span>
                <span className="page-hero__tagline">Why build any other way?</span>
              </p>
              <h1 id="page-title">Building a Better Way.</h1>
              <p className="lead">
                We believe the construction journey should be simpler, more transparent and more responsive to the needs
                of developers, architects and homeowners.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="/build/">
                  Discover your options{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="#journey">
                  Compare the journey
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="Customer promise">
                {" "}
                <li>Designed by you</li>
                <li>Engineered by us</li>
                <li>Built for the future</li>{" "}
              </ul>{" "}
              <a className="link-arrow" href="#vision">
                Our vision{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* VISION + PROMISE =================================================== */}
        <section className="section section--lg theme-dark" id="vision" aria-labelledby="vision-title">
          <div className="container split split--wide-left">
            <div className="split__text">
              <p className="eyebrow eyebrow--pink eyebrow--ruled">Our vision</p>
              <h2 id="vision-title">To transform the way homes are designed, engineered and built.</h2>
              <p className="lead">Becoming Ireland's leading technology-driven timber construction brand.</p>
              <p>
                Through innovation, intelligent design, advanced manufacturing and customer empowerment, we will make
                high-quality, sustainable housing simpler, faster, more affordable and accessible.
              </p>
              <p>
                Our ambition is to set a new benchmark for construction excellence in Ireland and ultimately across
                Europe.
              </p>
              <p className="text-muted">A construction technology brand, not simply a timber-frame supplier.</p>
            </div>
            <div className="trust-card trust-card--promise">
              <p className="eyebrow">Our customer promise</p>
              <p className="trust-promise">
                <span>Designed by you.</span>
                <span>Engineered by us.</span>
                <span>Built for the future.</span>
              </p>
              <p className="motto trust-motto">
                <span className="motto__a">Adda excellence</span> <span className="motto__b">Adda space</span>
              </p>
            </div>
          </div>
        </section>
        {/* JOURNEY COMPARISON ================================================= */}
        <section className="section section--lg theme-silver" id="journey" aria-labelledby="journey-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow">Two journeys</p>
                <h2 id="journey-title">Engage before specifications are fixed.</h2>
                <p className="lead">
                  The traditional process is fragmented and often opaque. ADDA brings design, cost, engineering and
                  production into one connected journey.
                </p>
              </div>
            </div>
            <div className="compare">
              <div className="compare__col compare__col--traditional">
                <p className="eyebrow">The traditional market</p>
                <h3>Fragmented and often opaque.</h3>
                <ol className="journey" role="list">
                  {" "}
                  <li>Commission drawings</li> <li>Contact suppliers</li> <li>Wait for quotations</li>{" "}
                  <li>Struggle to compare equivalent specifications</li>{" "}
                </ol>
              </div>
              <div className="compare__col compare__col--adda is-dark">
                <p className="eyebrow">The ADDA difference</p>
                <h3>One connected journey.</h3>
                <ol className="journey" role="list">
                  {" "}
                  <li>
                    Digital design journey <span className="sb sb--pink">Build</span>
                  </li>{" "}
                  <li>
                    Transparent indicative economics <span className="sb sb--gold">Nomics</span>
                  </li>{" "}
                  <li>
                    Technical validation <span className="sb sb--gold">Tek</span>
                  </li>{" "}
                  <li>Route to factory production</li>{" "}
                </ol>
              </div>
            </div>
          </div>
        </section>
        {/* SIX DIFFERENCES ==================================================== */}
        <section className="section section--lg theme-dark" aria-labelledby="diff-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Customer-led differentiation</p>
                <h2 id="diff-title">Why build any other way?</h2>
                <p className="lead">We aim to demonstrate performance rather than claim superiority.</p>
              </div>
            </div>
            <ul className="topic-grid" role="list">
              {" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">01</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-layers" />
                  </svg>
                </span>{" "}
                <h3>Simpler design</h3>
                <p>
                  A guided digital design journey in ADDA-BUILD – browse designs, upload plans or configure a
                  development.
                </p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">02</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </span>{" "}
                <h3>Faster response</h3>
                <p>Engage before specifications are fixed, with a clear route to engineering review.</p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">03</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-info" />
                  </svg>
                </span>{" "}
                <h3>Measurable quality</h3>
                <p>Quality evidence and technical information published in ADDA-QUAL.</p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">04</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-user" />
                  </svg>
                </span>{" "}
                <h3>Flexibility</h3>
                <p>Customer-led design for developers, architects and homeowners.</p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">05</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-factory" />
                  </svg>
                </span>{" "}
                <h3>Agility</h3>
                <p>One platform connecting design, costing, engineering and manufacture.</p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">06</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-cube" />
                  </svg>
                </span>{" "}
                <h3>Credible cost comparisons</h3>
                <p>
                  Transparent, indicative economics in ADDA-NOMICS – compared on equivalent scope and specification.
                </p>{" "}
              </li>{" "}
            </ul>
            <div className="process__foot" style={{ borderTopColor: "var(--adda-panel-2)" } as React.CSSProperties}>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Speed, waste, quality and cost are quantified only where approved evidence exists.
              </p>{" "}
              <span className="pending-tag">Evidence data – client input required</span>{" "}
            </div>
          </div>
        </section>
        {/* PILLARS, VALUES, ARCHITECTURE ====================================== */}
        <section className="section section--lg theme-dark" aria-labelledby="values-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Vision and values</p>
                <h2 id="values-title">A brand with a purpose.</h2>
              </div>
            </div>
            <div className="trust-grid">
              <div className="trust-card">
                <p className="eyebrow">Six brand pillars</p>
                <ul className="pillar-list" role="list">
                  {" "}
                  <li>Innovation</li>
                  <li>Speed</li>
                  <li>Quality</li>
                  <li>Sustainability</li>
                  <li>Affordability</li>
                  <li>Customer empowerment</li>{" "}
                </ul>
              </div>
              <div className="trust-card">
                <p className="eyebrow">Our values</p>
                <ul className="pillar-list" role="list">
                  {" "}
                  <li>Customer-led design</li>
                  <li>Quality</li>
                  <li>Agility</li>
                  <li>Flexibility</li>
                  <li>Speed</li>
                  <li>Sustainability</li>
                  <li>Transparent value</li>{" "}
                </ul>
              </div>
              <div className="trust-card">
                <p className="eyebrow eyebrow--pink">Brand architecture</p>
                <h3>One master brand.</h3>
                <p>
                  <strong>ADDA Timber Engineering</strong> is the corporate identity. <strong>ADDA</strong> is the
                  customer-facing master brand, with ten extensions – each with a clear purpose for every customer
                  touchpoint.
                </p>{" "}
                <a className="link-arrow" href="/#explore">
                  Explore all ten{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </div>
            </div>
            {/* Evidence links */}
            <div className="section-head" style={{ marginTop: "var(--sp-9)" } as React.CSSProperties}>
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">See the evidence</p>
                <h2 id="evidence-title">Measured, not claimed.</h2>
                <p className="lead">Explore quality information, project outcomes and transparent economics.</p>
              </div>
            </div>
            <ul className="subbrand-grid subbrand-grid--3" role="list">
              {" "}
              <li>
                <a className="subbrand-tile" href="/qual/">
                  <span className="subbrand-tile__num">01</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>ADDA-</small>
                    Qual
                  </span>
                  <span className="subbrand-tile__tag">Excellence you can measure.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile subbrand-tile--gold" href="/done/">
                  <span className="subbrand-tile__num">02</span>
                  <span className="subbrand-tile__name sb sb--gold">
                    <small>ADDA-</small>
                    Done
                  </span>
                  <span className="subbrand-tile__tag">The proof is in the projects.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile subbrand-tile--gold" href="/nomics/">
                  <span className="subbrand-tile__num">03</span>
                  <span className="subbrand-tile__name sb sb--gold">
                    <small>ADDA-</small>
                    Nomics
                  </span>
                  <span className="subbrand-tile__tag">The economics of building smarter.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* LEADERSHIP – hidden until team content is supplied ================= */}
        <section className="section section--lg theme-light" aria-labelledby="team-title" data-gate="team" hidden>
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Our people</p>
                <h2 id="team-title">Leadership.</h2>
              </div>
            </div>
            <ul className="design-grid" role="list">
              {" "}
              <li>
                <article className="design-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Portrait – client input required</span>
                  </div>
                  <div className="design-card__body">
                    <h3>[Name]</h3>
                    <p>[Role]</p>
                  </div>
                </article>
              </li>{" "}
              <li>
                <article className="design-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Portrait – client input required</span>
                  </div>
                  <div className="design-card__body">
                    <h3>[Name]</h3>
                    <p>[Role]</p>
                  </div>
                </article>
              </li>{" "}
              <li>
                <article className="design-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Portrait – client input required</span>
                  </div>
                  <div className="design-card__body">
                    <h3>[Name]</h3>
                    <p>[Role]</p>
                  </div>
                </article>
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* CTA ================================================================ */}
        <section className="cta-band theme-dark" aria-labelledby="cta-title">
          <div className="container cta-band__inner">
            <div>
              <p className="eyebrow">Why build any other way?</p>
              <h2 id="cta-title" className="cta-band__title">
                {" "}
                <span className="punchline">
                  <span className="nowrap">You: Design it.</span> <span className="nowrap">Cost it.</span>{" "}
                  <span className="punchline__we nowrap">
                    We Build it.
                    <img
                      className="cta-band__smile"
                      src="/assets/img/brand/adda-smile.webp"
                      width="184"
                      height="170"
                      loading="lazy"
                      alt=""
                    />
                  </span>
                </span>{" "}
              </h2>
              <p className="lead">Discover your options in ADDA-BUILD, or explore the economics in ADDA-NOMICS.</p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/build/">
                Discover your options{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href="/nomics/">
                See your savings
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
