import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "Architects – Design with confidence | ADDA",
  description: "Explore engineered timber systems, technical information and collaborative design support from ADDA.",
};

export default function ArchitectsPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* AUDIENCE HERO ====================================================== */}
        <section className="page-hero theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Architects
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">Architects</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="eyebrow">For architects</span>
                <span className="page-hero__tagline">Design smarter; simplify specification.</span>
              </p>
              <h1 id="page-title">Design with confidence.</h1>
              <p className="lead">
                Explore engineered timber systems, technical information and collaborative design support.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="/tek/#downloads">
                  Explore technical resources{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href={"/ask/?enquiry=specification&audience=architect"}>
                  Engineering enquiry
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="Your journey">
                {" "}
                <li>Technical resources</li>
                <li>Drawings</li>
                <li>Engineering</li>{" "}
              </ul>{" "}
              <a className="link-arrow" href="#journey">
                Your journey{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* JOURNEY ============================================================ */}
        <section className="section section--lg process theme-silver" id="journey" aria-labelledby="journey-title">
          <div className="container">
            <div className="section-head section-head--center">
              <div className="section-head__text">
                <p className="eyebrow">Your journey</p>
                <h2 id="journey-title">From technical resources to an engineering enquiry.</h2>
                <p className="lead">Explore the systems, share your drawings and collaborate with engineering.</p>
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
                  <span className="sb-tag sb-tag--gold">ADDA-TEK</span> <h3>Technical resources</h3>
                  <p>Engineered timber systems, technical information and downloads.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  2
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag">ADDA-BUILD</span> <h3>Upload drawings</h3>
                  <p>Share your PDF drawings as part of a project.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  3
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag">ADDA-BUILD</span> <h3>Describe the project</h3>
                  <p>Site county, units, target date and requirements.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  4
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag">ADDA-ASK</span> <h3>Engineering enquiry</h3>
                  <p>Collaborate with the ADDA engineering team on your specification.</p>
                </div>{" "}
              </li>{" "}
            </ol>
            <div className="process__foot">
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                All technical files require engineering approval before publication.
              </p>{" "}
              <a className="btn btn--primary" href={"/build/start/?audience=architect&route=upload"}>
                Upload drawings{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* SYSTEMS ============================================================ */}
        <section className="section section--lg theme-dark" aria-labelledby="systems-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">ADDA-TEK</p>
                <h2 id="systems-title">Engineered timber systems.</h2>
                <p className="lead">
                  From wall panels to roof trusses and floor joists, our approach connects design, manufacture and
                  installation.
                </p>
              </div>{" "}
              <a className="link-arrow" href="/tek/">
                All systems{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
            <ul className="subbrand-grid subbrand-grid--3" role="list">
              {" "}
              <li>
                <a className="subbrand-tile" href="/tek/wall-panels/">
                  <span className="subbrand-tile__num">01</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>System</small>
                    Wall panels
                  </span>
                  <span className="subbrand-tile__tag">Engineered timber-frame wall panels.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile subbrand-tile--gold" href="/tek/roof-trusses/">
                  <span className="subbrand-tile__num">02</span>
                  <span className="subbrand-tile__name sb sb--gold">
                    <small>System</small>
                    Roof trusses
                  </span>
                  <span className="subbrand-tile__tag">Engineered timber roof trusses.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile" href="/tek/posi-joists/">
                  <span className="subbrand-tile__num">03</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>System</small>
                    Posi-Joists
                  </span>
                  <span className="subbrand-tile__tag">Posi-Joist floor joist systems.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* RESOURCES & COLLABORATION ========================================== */}
        <section className="section section--lg theme-dark" aria-labelledby="resources-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Specification resources</p>
              <h2 id="resources-title">Technical information you can rely on.</h2>
              <p className="lead">
                Access BIM files, technical details and standard assemblies – each published only after engineering
                approval, with version and date.
              </p>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/tek/#downloads">
                  Technical downloads
                </a>{" "}
                <a className="btn btn--outline" href="/qual/#library">
                  {"Certification & testing"}
                </a>{" "}
              </div>
            </div>
            <div>
              <p className="eyebrow">For architects</p>
              <ul className="feature-list" role="list" style={{ marginTop: "var(--sp-5)" } as React.CSSProperties}>
                {" "}
                <li>
                  BIM files <span className="pending-tag">Client input required</span>
                </li>{" "}
                <li>
                  Technical details and standard assemblies <span className="pending-tag">Client input required</span>
                </li>{" "}
                <li>Upload drawings in ADDA-BUILD</li> <li>Collaborative project support from engineering</li>{" "}
                <li>
                  CPD-style technical sessions <span className="pending-tag">Proposed – client to confirm</span>
                </li>{" "}
              </ul>
            </div>
          </div>
        </section>
        {/* FAQ ================================================================ */}
        <section className="section section--lg theme-light" aria-labelledby="faq-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Architect FAQ</p>
              <h2 id="faq-title">Common questions.</h2>{" "}
              <span className="pending-tag">Further architect FAQs – client input required</span>{" "}
            </div>
            <div className="accordion">
              <details>
                <summary>Where can I find BIM files and datasheets?</summary>
                <div className="accordion__body">
                  <p>
                    In{" "}
                    <a className="link-arrow" href="/tek/#downloads">
                      ADDA-TEK technical downloads
                    </a>
                    , once approved by engineering – each with version and date.
                  </p>
                </div>
              </details>
              <details>
                <summary>Are U-values, fire ratings and certificates available?</summary>
                <div className="accordion__body">
                  <p>
                    Performance information and certificates are published in{" "}
                    <a className="link-arrow" href="/qual/">
                      ADDA-QUAL
                    </a>{" "}
                    only with approved, assembly-specific evidence.
                  </p>
                </div>
              </details>
              <details>
                <summary>Can I share drawings for a project?</summary>
                <div className="accordion__body">
                  <p>
                    Yes – upload PDF drawings in ADDA-BUILD or attach them to an engineering enquiry. Files are stored
                    privately on the live site.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        {/* CTA ================================================================ */}
        <section className="cta-band theme-dark" aria-labelledby="cta-title">
          <div className="container cta-band__inner">
            <div>
              <p className="eyebrow">For architects</p>
              <h2 id="cta-title" className="cta-band__title">
                Discuss your specification.
              </h2>
              <p className="lead">Collaborate with ADDA engineering on engineered timber systems for your design.</p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href={"/ask/?enquiry=specification&audience=architect"}>
                Engineering enquiry{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href="/tek/#downloads">
                Technical resources
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
