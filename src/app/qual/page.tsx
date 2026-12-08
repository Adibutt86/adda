import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA-QUAL – Excellence you can measure | ADDA",
  description:
    "Quality starts with design and continues through manufacturing and installation. Explore the technical information and quality processes relevant to your project.",
};

export default function QualPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* SECTION HERO ======================================================= */}
        <section className="page-hero theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Qual
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">ADDA-QUAL</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--pink">ADDA-QUAL</span>
                <span className="page-hero__tagline">Certification, testing, quality and technical performance.</span>
              </p>
              <h1 id="page-title">Excellence you can measure.</h1>
              <p className="lead">
                Quality starts with design and continues through manufacturing and installation. Explore the technical
                information and quality processes relevant to your project.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="/ask/?enquiry=technical">
                  Request technical information{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="#library">
                  {"Certification & testing"}
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="Quality from start to finish">
                {" "}
                <li>Design</li>
                <li>Manufacture</li>
                <li>Installation</li>{" "}
              </ul>{" "}
              <a className="link-arrow" href="#faq">
                Technical FAQ{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* QUALITY PROCESS ==================================================== */}
        <section className="section section--lg process theme-silver" id="process" aria-labelledby="process-title">
          <div className="container">
            <div className="section-head section-head--center">
              <div className="section-head__text">
                <p className="eyebrow">Quality process</p>
                <h2 id="process-title">Quality at every stage.</h2>
                <p className="lead">Quality starts with design and continues through manufacturing and installation.</p>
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
                  <span className="sb-tag">Design</span> <h3>Designed and engineered</h3>
                  <p>Every configuration is indicative until professionally reviewed by engineering.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  2
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">Manufacture</span> <h3>Manufactured offsite</h3>
                  <p>Engineered timber systems produced for your approved design.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  3
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">Installation</span> <h3>Installed on site</h3>
                  <p>Installation of your engineered timber-frame solution.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  4
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">ADDA-DONE</span> <h3>Measured outcomes</h3>
                  <p>Verified outcomes and feedback from completed projects.</p>
                </div>{" "}
              </li>{" "}
            </ol>
            <div className="process__foot">
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Detailed quality procedures for each stage will be published once approved.
              </p>{" "}
              <span className="pending-tag">Quality process detail – client input required</span>{" "}
            </div>
          </div>
        </section>
        {/* CERTIFICATION & TESTING LIBRARY ==================================== */}
        <section className="section section--lg theme-light" id="library" aria-labelledby="library-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">{"Certification & testing library"}</p>
                <h2 id="library-title">Only current, approved documents.</h2>
                <p className="lead">
                  Each certificate will show its title, issuing body, scope, expiry, file and verification date.
                </p>
              </div>
            </div>
            <div className="empty-state">
              <div className="empty-state__text">
                <h3>Certificates and test reports will be published here.</h3>
                <p>
                  No certifications, U-values, fire ratings or warranties are shown until ADDA supplies approved,
                  assembly-specific evidence linked to the applicable standards.
                </p>{" "}
                <span className="pending-tag">[CLIENT INPUT REQUIRED] Certificates and test reports</span>{" "}
              </div>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/ask/?enquiry=technical">
                  Request technical information
                </a>{" "}
              </div>
            </div>
            {/* Document cards – hidden until approved documents exist (?review=1 to preview) */}
            <ul
              className="doc-grid"
              role="list"
              data-gate="qual-library"
              hidden
              style={{ marginTop: "var(--sp-7)" } as React.CSSProperties}
            >
              {" "}
              <li>
                <article className="doc-card">
                  <div className="doc-card__head">
                    <span className="doc-card__type">CERT</span>
                    <span className="status status--operational">Current</span>
                  </div>
                  <h3>[Certificate title]</h3>
                  <dl className="summary-list">
                    <div>
                      <dt>Issuing body</dt>
                      <dd>[Issuing body]</dd>
                    </div>
                    <div>
                      <dt>Scope</dt>
                      <dd>[Scope]</dd>
                    </div>
                    <div>
                      <dt>Expiry</dt>
                      <dd>[Expiry date]</dd>
                    </div>
                    <div>
                      <dt>Verified</dt>
                      <dd>[Verification date]</dd>
                    </div>
                  </dl>{" "}
                  <a className="link-arrow" href="#library">
                    View certificate{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                </article>
              </li>{" "}
              <li>
                <article className="doc-card">
                  <div className="doc-card__head">
                    <span className="doc-card__type">CERT</span>
                    <span className="status status--operational">Current</span>
                  </div>
                  <h3>[Certificate title]</h3>
                  <dl className="summary-list">
                    <div>
                      <dt>Issuing body</dt>
                      <dd>[Issuing body]</dd>
                    </div>
                    <div>
                      <dt>Scope</dt>
                      <dd>[Scope]</dd>
                    </div>
                    <div>
                      <dt>Expiry</dt>
                      <dd>[Expiry date]</dd>
                    </div>
                    <div>
                      <dt>Verified</dt>
                      <dd>[Verification date]</dd>
                    </div>
                  </dl>{" "}
                  <a className="link-arrow" href="#library">
                    View certificate{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                </article>
              </li>{" "}
              <li>
                <article className="doc-card">
                  <div className="doc-card__head">
                    <span className="doc-card__type">TEST</span>
                    <span className="status status--operational">Current</span>
                  </div>
                  <h3>[Test report title]</h3>
                  <dl className="summary-list">
                    <div>
                      <dt>Test method</dt>
                      <dd>[Method]</dd>
                    </div>
                    <div>
                      <dt>Assembly</dt>
                      <dd>[Assembly specification]</dd>
                    </div>
                    <div>
                      <dt>Result</dt>
                      <dd>[Result]</dd>
                    </div>
                    <div>
                      <dt>Limitations</dt>
                      <dd>[Limitations]</dd>
                    </div>
                  </dl>{" "}
                  <a className="link-arrow" href="#library">
                    View report{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                </article>
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* PERFORMANCE INFORMATION / GOVERNANCE =============================== */}
        <section className="section section--lg theme-dark" aria-labelledby="performance-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Performance information</p>
              <h2 id="performance-title">Evidence linked to each assembly.</h2>
              <p className="lead">
                Performance information will be published for specific assemblies, with the evidence behind every
                figure.
              </p>{" "}
              <span className="pending-tag">Performance data – client input required</span>{" "}
            </div>
            <div>
              <p className="eyebrow">Every result will show</p>
              <ul className="feature-list" role="list" style={{ marginTop: "var(--sp-5)" } as React.CSSProperties}>
                {" "}
                <li>Test method</li> <li>Assembly specification</li> <li>Result</li> <li>Limitations</li>{" "}
                <li>Applicable standard</li>{" "}
              </ul>
              <p className="notice" style={{ marginTop: "var(--sp-5)" } as React.CSSProperties}>
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Claims are linked to approved, assembly-specific evidence and applicable standards – never generalised.
              </p>
            </div>
          </div>
        </section>
        {/* TECHNICAL FAQ ====================================================== */}
        <section className="section section--lg theme-dark" id="faq" aria-labelledby="faq-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Technical FAQ</p>
              <h2 id="faq-title">Common technical questions.</h2>
              <p className="lead">Can't find what you need? Our team will help with your specification.</p>
              <div className="btn-row">
                {" "}
                <a className="btn btn--outline" href="/ask/?enquiry=technical">
                  Ask a technical question
                </a>{" "}
              </div>{" "}
              <span className="pending-tag">Further technical FAQs – client input required</span>{" "}
            </div>
            <div className="accordion">
              <details>
                <summary>Are ADDA-BUILD configurations final?</summary>
                <div className="accordion__body">
                  <p>
                    No. All configurations are indicative until professionally reviewed. ADDA-BUILD does not provide
                    automatic planning approval, structural sign-off or a binding quotation.
                  </p>
                </div>
              </details>
              <details>
                <summary>Which certificates are published?</summary>
                <div className="accordion__body">
                  <p>
                    Only current, approved documents are published in the certification and testing library, each with
                    its issuing body, scope, expiry and verification date.
                  </p>
                </div>
              </details>
              <details>
                <summary>Where can I find U-values, fire ratings or warranty information?</summary>
                <div className="accordion__body">
                  <p>
                    Performance information is published only with approved, assembly-specific evidence. Until then,
                    please{" "}
                    <a href="/ask/?enquiry=technical" className="link-arrow">
                      request technical information
                    </a>
                    .
                  </p>
                </div>
              </details>
              <details>
                <summary>Are BIM files and datasheets available?</summary>
                <div className="accordion__body">
                  <p>
                    Datasheets, assembly details and BIM files are published in{" "}
                    <a href="/tek/#downloads" className="link-arrow">
                      ADDA-TEK technical downloads
                    </a>{" "}
                    once approved by engineering.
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
              <p className="eyebrow">ADDA-QUAL</p>
              <h2 id="cta-title" className="cta-band__title">
                Request technical information.
              </h2>
              <p className="lead">Tell us about your project and the technical information you need.</p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/ask/?enquiry=technical">
                Request technical information{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href="/tek/">
                Explore ADDA-TEK
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
