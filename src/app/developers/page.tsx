import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "Developers – Build smarter at scale | ADDA",
  description:
    "Explore timber-frame solutions for your next housing development. Compare options and programme economics with ADDA.",
};

export default function DevelopersPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* AUDIENCE HERO ====================================================== */}
        <section className="page-hero theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Developers
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">Developers</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="eyebrow">For developers</span>
                <span className="page-hero__tagline">Build faster; improve commercial returns.</span>
              </p>
              <h1 id="page-title">Build smarter at scale.</h1>
              <p className="lead">
                Explore timber-frame solutions for your next housing development. Compare options and programme
                economics.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href={"/build/start/?audience=developer&route=development"}>
                  Plan a development{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="/nomics/">
                  Calculate your savings
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="Your journey">
                {" "}
                <li>{"Units & house types"}</li>
                <li>Plans</li>
                <li>Economics</li>
                <li>Consultation</li>{" "}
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
                <h2 id="journey-title">From units to a project consultation.</h2>
                <p className="lead">
                  Configure your development, compare the economics and talk to the ADDA team – before specifications
                  are fixed.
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
                  <span className="sb-tag">ADDA-BUILD</span> <h3>Units and house types</h3>
                  <p>Enter your units, site county, target date and requirements.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  2
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag">ADDA-BUILD</span> <h3>Upload plans</h3>
                  <p>Add your PDF drawings to your project.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  3
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">ADDA-NOMICS</span> <h3>Compare the economics</h3>
                  <p>Explore direct and financing savings for your scale and programme.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  4
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag">ADDA-ASK</span> <h3>Project consultation</h3>
                  <p>Request a consultation and a formal quote after engineering review.</p>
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
              <a className="btn btn--primary" href={"/build/start/?audience=developer&route=development"}>
                Plan a development{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* WHAT YOU CAN DO ==================================================== */}
        <section className="section section--lg theme-light" aria-labelledby="offer-title">
          <div className="container grid value__grid">
            <div className="col-full col-md-5 value__intro">
              <p className="eyebrow eyebrow--ruled">For developers</p>
              <h2 id="offer-title">Configure, compare, decide.</h2>
              <p className="lead">
                Tools for the decisions that matter on a housing development – all results indicative until
                professionally reviewed.
              </p>{" "}
              <a className="link-arrow" href="/difference/">
                Why build any other way?{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
            <ol className="col-full col-md-7 value-list" role="list">
              {" "}
              <li className="value-item">
                {" "}
                <span className="numeral" aria-hidden="true">
                  01
                </span>{" "}
                <h3>Configure a development</h3>
                <p>
                  Set out units, site county, target date and requirements in ADDA-BUILD, and upload your plans.
                </p>{" "}
              </li>{" "}
              <li className="value-item">
                {" "}
                <span className="numeral" aria-hidden="true">
                  02
                </span>{" "}
                <h3>Compare programme and cost</h3>
                <p>Explore direct and financing savings in ADDA-NOMICS with a transparent methodology.</p>{" "}
              </li>{" "}
              <li className="value-item">
                {" "}
                <span className="numeral" aria-hidden="true">
                  03
                </span>{" "}
                <h3>Export a business case</h3>
                <p>
                  Download an indicative summary with your assumptions, method and disclaimer for boards and investors.
                </p>{" "}
              </li>{" "}
              <li className="value-item">
                {" "}
                <span className="numeral" aria-hidden="true">
                  04
                </span>{" "}
                <h3>Request a project quotation</h3>
                <p>A formal quote follows engineering review, compared on equivalent scope and specification.</p>{" "}
              </li>{" "}
            </ol>
          </div>
        </section>
        {/* EARLY ENGAGEMENT =================================================== */}
        <section className="section section--lg theme-dark" aria-labelledby="engage-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Early project engagement</p>
              <h2 id="engage-title">Engage before specifications are fixed.</h2>
              <p className="lead">
                Talk to the ADDA team early – with a tailored ADDA-NOMICS business case for your development.
              </p>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href={"/ask/?enquiry=consultation&audience=developer"}>
                  Request a project consultation
                </a>{" "}
              </div>
            </div>
            <div>
              <p className="eyebrow">For developer accounts</p>
              <ul className="feature-list" role="list" style={{ marginTop: "var(--sp-5)" } as React.CSSProperties}>
                {" "}
                <li>Early project engagement</li> <li>Tailored ADDA-NOMICS business cases</li>{" "}
                <li>
                  Demonstrations <span className="pending-tag">Availability – client to confirm</span>
                </li>{" "}
                <li>
                  Multi-unit schedules in ADDA-BUILD <span className="status status--planned">Planned</span>
                </li>{" "}
                <li>
                  Saved projects and quote status in ADDA-ME <span className="status status--planned">Planned</span>
                </li>{" "}
              </ul>
            </div>
          </div>
        </section>
        {/* PROJECTS =========================================================== */}
        <section className="section section--lg theme-dark" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">ADDA-DONE</p>
                <h2 id="projects-title">Housing developments.</h2>
              </div>{" "}
              <a className="link-arrow" href="/done/">
                Explore projects{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
            <div className="empty-state">
              <div className="empty-state__text">
                <h3>Development case studies will be published once approved.</h3>
                <p>
                  Each will show units, scope, timeline and verified outcomes – published with client permission.
                </p>{" "}
                <span className="pending-tag">[CLIENT INPUT REQUIRED] Development case studies</span>{" "}
              </div>
            </div>
          </div>
        </section>
        {/* FAQ ================================================================ */}
        <section className="section section--lg theme-light" aria-labelledby="faq-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Developer FAQ</p>
              <h2 id="faq-title">Common questions.</h2>{" "}
              <span className="pending-tag">Further developer FAQs – client input required</span>{" "}
            </div>
            <div className="accordion">
              <details>
                <summary>Is the ADDA-NOMICS result a guaranteed saving?</summary>
                <div className="accordion__body">
                  <p>
                    No. Results are illustrative and indicative. Compare equivalent scope and specification, validate
                    programme and capital assumptions, and avoid double-counting. A formal quote follows engineering
                    review.
                  </p>
                </div>
              </details>
              <details>
                <summary>Can I configure several house types?</summary>
                <div className="accordion__body">
                  <p>
                    At launch you can describe your development – units, county, target date and requirements – and
                    upload plans. Multi-unit schedules are planned for a later phase.
                  </p>
                </div>
              </details>
              <details>
                <summary>Does ADDA-BUILD give planning approval or structural sign-off?</summary>
                <div className="accordion__body">
                  <p>
                    No. All configurations are indicative until professionally reviewed. There is no automatic planning
                    approval, structural sign-off or binding quotation.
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
              <p className="eyebrow">For developers</p>
              <h2 id="cta-title" className="cta-band__title">
                Plan your next development.
              </h2>
              <p className="lead">Configure your development in ADDA-BUILD, or talk to the team about your project.</p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href={"/build/start/?audience=developer&route=development"}>
                Plan a development{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href={"/ask/?enquiry=consultation&audience=developer"}>
                Request a consultation
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
