import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA-TEK – Engineered for excellence | ADDA",
  description:
    "Explore the engineered timber systems behind your project. From wall panels to roof trusses and floor joists, our approach connects design, manufacture and installation.",
};

export default function TekPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* SECTION HERO ======================================================= */}
        <section className="page-hero page-hero--gold theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Tek
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">ADDA-TEK</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--gold">ADDA-TEK</span>
                <span className="page-hero__tagline">Technology meets construction.</span>
              </p>
              <h1 id="page-title">Engineered for excellence.</h1>
              <p className="lead">
                Explore the engineered timber systems behind your project. From wall panels to roof trusses and floor
                joists, our approach connects design, manufacture and installation.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="/ask/?enquiry=specification">
                  Discuss your specification{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="#downloads">
                  Technical downloads
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="Engineered timber systems">
                {" "}
                <li>Wall panels</li>
                <li>Roof trusses</li>
                <li>Posi-Joists</li>{" "}
              </ul>{" "}
              <a className="link-arrow" href="#process">
                Design to manufacture{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* PRODUCTS =========================================================== */}
        <section className="section section--lg products theme-dark" id="systems" aria-labelledby="systems-title">
          <div className="container grid products__grid">
            <div className="col-full col-md-5 products__intro">
              <p className="eyebrow eyebrow--ruled">Engineered timber systems</p>
              <h2 id="systems-title">Three systems. One engineered approach.</h2>
              <p>
                Each product page will set out the description, applications, assembly diagram, approved specifications,
                limitations, datasheets and BIM files, with version and date.
              </p>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                All technical files require engineering approval before publication.
              </p>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/ask/?enquiry=specification">
                  Discuss your specification
                </a>{" "}
              </div>
            </div>
            <ul className="col-full col-md-7 product-list" role="list">
              {" "}
              <li className="product-card" data-motion="">
                {" "}
                <div className="product-card__visual" aria-hidden="true">
                  {" "}
                  <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square">
                    <g stroke="#DCE1E8" strokeWidth="2.5">
                      <rect className="draw" x="20" y="20" width="280" height="150" />
                      <path className="draw" d="M20 27h280M20 163h280" />
                      <path className="draw" d="M58 27v136M96 27v136M134 27v136M266 27v136" />
                      <path
                        className="draw"
                        d="M150 27v136M250 27v136M150 46h100M150 52h100M175 27v19M200 27v19M225 27v19M150 128h100M175 128v35M200 128v35M225 128v35"
                      />
                    </g>
                    <rect className="draw" x="156" y="58" width="88" height="64" stroke="#FF0095" strokeWidth="3" />
                    <g stroke="#FFD000" strokeWidth="1.5">
                      <path className="draw" d="M20 186h280M20 180v12M300 180v12" />
                    </g>
                  </svg>{" "}
                </div>
                <div className="product-card__body">
                  {" "}
                  <span className="product-card__index">01 / 03</span> <h3>Wall panels</h3>
                  <p>Engineered timber-frame wall panels for homes and housing developments.</p>{" "}
                  <span className="pending-tag">
                    {"Applications, specifications & datasheets – client input required"}
                  </span>{" "}
                  <a className="link-arrow" href="/tek/wall-panels/">
                    View wall panels{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                </div>{" "}
              </li>{" "}
              <li className="product-card" data-motion="">
                {" "}
                <div className="product-card__visual" aria-hidden="true">
                  {" "}
                  <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square" strokeLinejoin="miter">
                    <g stroke="#DCE1E8" strokeWidth="2.5">
                      <path className="draw" d="M8 166 160 52 312 166" />
                      <path className="draw" d="M24 154h272" />
                    </g>
                    <path className="draw" d="M86 107l27 47 47-102 47 102 27-47" stroke="#FF0095" strokeWidth="3" />
                    <g stroke="#FFD000" strokeWidth="1.5">
                      <path className="draw" d="M24 186h272M24 180v12M296 180v12" />
                    </g>
                  </svg>{" "}
                </div>
                <div className="product-card__body">
                  {" "}
                  <span className="product-card__index">02 / 03</span> <h3>Roof trusses</h3>
                  <p>Engineered timber roof trusses, designed and manufactured for your project.</p>{" "}
                  <span className="pending-tag">
                    {"Applications, specifications & datasheets – client input required"}
                  </span>{" "}
                  <a className="link-arrow" href="/tek/roof-trusses/">
                    View roof trusses{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                </div>{" "}
              </li>{" "}
              <li className="product-card" data-motion="">
                {" "}
                <div className="product-card__visual" aria-hidden="true">
                  {" "}
                  <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square" strokeLinejoin="miter">
                    <g stroke="#DCE1E8" strokeWidth="2.5">
                      <rect className="draw" x="14" y="58" width="292" height="14" />
                      <rect className="draw" x="14" y="128" width="292" height="14" />
                    </g>
                    <path
                      className="draw"
                      d="M24 72 46 128 68 72 90 128 112 72 134 128 156 72 178 128 200 72 222 128 244 72 266 128 288 72"
                      stroke="#FF0095"
                      strokeWidth="3"
                    />
                    <g stroke="#FFD000" strokeWidth="1.5">
                      <path className="draw" d="M14 172h292M14 166v12M306 166v12" />
                    </g>
                  </svg>{" "}
                </div>
                <div className="product-card__body">
                  {" "}
                  <span className="product-card__index">03 / 03</span> <h3>Posi-Joists</h3>
                  <p>Posi-Joist floor joist systems as part of an engineered timber-frame solution.</p>{" "}
                  <span className="pending-tag">
                    {"Applications, specifications & datasheets – client input required"}
                  </span>{" "}
                  <a className="link-arrow" href="/tek/posi-joists/">
                    View Posi-Joists{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                </div>{" "}
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* DESIGN TO MANUFACTURE ============================================== */}
        <section className="section section--lg process theme-silver" id="process" aria-labelledby="process-title">
          <div className="container">
            <div className="section-head section-head--center">
              <div className="section-head__text">
                <p className="eyebrow">Design to manufacture</p>
                <h2 id="process-title">One connected process.</h2>
                <p className="lead">
                  Our approach connects design, manufacture and installation – with professional engineering review at
                  its centre.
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
                  <span className="sb-tag">ADDA-BUILD</span> <h3>Design</h3>
                  <p>Your selected design, uploaded plans or development configuration.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  2
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">ADDA-TEK</span> <h3>{"Engineering & validation"}</h3>
                  <p>Professional engineering review before any quotation or manufacturing release.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  3
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">Manufacture</span> <h3>Engineered offsite</h3>
                  <p>Wall panels, roof trusses and floor joists manufactured as engineered timber systems.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  4
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">Installation</span> <h3>On site</h3>
                  <p>Installation of your engineered timber-frame solution.</p>{" "}
                  <span className="pending-tag">Contracted build scope – ADDA to confirm</span>{" "}
                </div>{" "}
              </li>{" "}
            </ol>
            <div className="process__foot">
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                No direct manufacturing release without authorised engineering sign-off.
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
        {/* DIGITAL ENGINEERING ================================================ */}
        <section className="section section--lg theme-dark" aria-labelledby="digital-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Digital engineering</p>
              <h2 id="digital-title">CAD, BIM and automation – shown only as verified.</h2>
              <p className="lead">ADDA-TEK brings together panels, trusses, Posi-Joists, CAD, BIM and automation.</p>
              <p className="text-muted">
                Capabilities are listed here once ADDA has verified them. Future integrations are marked as planned.
              </p>
              <div className="btn-row">
                {" "}
                <a className="btn btn--outline" href="/ice/">
                  Explore ADDA-ICE
                </a>{" "}
              </div>
            </div>
            <div>
              <p className="eyebrow">Capabilities</p>
              <ul className="feature-list" role="list" style={{ marginTop: "var(--sp-5)" } as React.CSSProperties}>
                {" "}
                <li>
                  CAD design and detailing <span className="pending-tag">Status – client to confirm</span>
                </li>{" "}
                <li>
                  BIM files for architects <span className="pending-tag">Status – client to confirm</span>
                </li>{" "}
                <li>
                  Automated production <span className="pending-tag">Status – client to confirm</span>
                </li>{" "}
                <li>
                  Validated design transfer to BIM / hsbCAD <span className="status status--planned">Planned</span>
                </li>{" "}
                <li>
                  Quotation and production-planning interfaces <span className="status status--planned">Planned</span>
                </li>{" "}
              </ul>
            </div>
          </div>
        </section>
        {/* TECHNICAL DOWNLOADS ================================================ */}
        <section className="section section--lg theme-light" id="downloads" aria-labelledby="downloads-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Technical downloads</p>
                <h2 id="downloads-title">Datasheets, details and BIM files.</h2>
                <p className="lead">
                  Approved technical files for architects, engineers and developers – each with version and date.
                </p>
              </div>
            </div>
            <div className="empty-state">
              <div className="empty-state__text">
                <h3>Technical files will be published after engineering approval.</h3>
                <p>
                  Need information for a live project now? Tell us about your specification and our team will respond.
                </p>{" "}
                <span className="pending-tag">
                  [CLIENT INPUT REQUIRED] Datasheets, assembly details and BIM files – engineering-approved, with
                  version/date
                </span>{" "}
              </div>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/ask/?enquiry=technical">
                  Request technical information
                </a>{" "}
              </div>
            </div>
            {/* Download cards – hidden until approved files exist (?review=1 to preview) */}
            <ul
              className="doc-grid"
              role="list"
              data-gate="tek-downloads"
              hidden
              style={{ marginTop: "var(--sp-7)" } as React.CSSProperties}
            >
              {" "}
              <li>
                <article className="doc-card">
                  <div className="doc-card__head">
                    <span className="doc-card__type">PDF</span>
                    <span className="status status--operational">Current</span>
                  </div>
                  <h3>[Datasheet title]</h3>
                  <dl className="summary-list">
                    <div>
                      <dt>Product</dt>
                      <dd>[Product]</dd>
                    </div>
                    <div>
                      <dt>Version</dt>
                      <dd>[Version]</dd>
                    </div>
                    <div>
                      <dt>Date</dt>
                      <dd>[Date]</dd>
                    </div>
                  </dl>{" "}
                  <a className="link-arrow" href="#downloads">
                    Download{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                </article>
              </li>{" "}
              <li>
                <article className="doc-card">
                  <div className="doc-card__head">
                    <span className="doc-card__type">BIM</span>
                    <span className="status status--operational">Current</span>
                  </div>
                  <h3>[BIM file title]</h3>
                  <dl className="summary-list">
                    <div>
                      <dt>Product</dt>
                      <dd>[Product]</dd>
                    </div>
                    <div>
                      <dt>Version</dt>
                      <dd>[Version]</dd>
                    </div>
                    <div>
                      <dt>Date</dt>
                      <dd>[Date]</dd>
                    </div>
                  </dl>{" "}
                  <a className="link-arrow" href="#downloads">
                    Download{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                </article>
              </li>{" "}
              <li>
                <article className="doc-card">
                  <div className="doc-card__head">
                    <span className="doc-card__type">DWG</span>
                    <span className="status status--operational">Current</span>
                  </div>
                  <h3>[Assembly detail title]</h3>
                  <dl className="summary-list">
                    <div>
                      <dt>Product</dt>
                      <dd>[Product]</dd>
                    </div>
                    <div>
                      <dt>Version</dt>
                      <dd>[Version]</dd>
                    </div>
                    <div>
                      <dt>Date</dt>
                      <dd>[Date]</dd>
                    </div>
                  </dl>{" "}
                  <a className="link-arrow" href="#downloads">
                    Download{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                </article>
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* RELATED PROJECTS – hidden until approved projects exist ============ */}
        <section
          className="section section--lg theme-silver"
          aria-labelledby="related-title"
          data-gate="tek-projects"
          hidden
        >
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">ADDA-DONE</p>
                <h2 id="related-title">Related projects.</h2>
              </div>{" "}
              <a className="link-arrow" href="/done/">
                Explore projects{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
            <ul className="project-grid" role="list">
              {" "}
              <li>
                <article className="project-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Project photography – client input required</span>
                  </div>
                  <div className="project-card__body">
                    <h3>[Project title]</h3>
                    <div className="chip-list">
                      <span className="chip">[County]</span>
                      <span className="chip">[System used]</span>
                    </div>
                  </div>
                </article>
              </li>{" "}
              <li>
                <article className="project-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Project photography – client input required</span>
                  </div>
                  <div className="project-card__body">
                    <h3>[Project title]</h3>
                    <div className="chip-list">
                      <span className="chip">[County]</span>
                    </div>
                  </div>
                </article>
              </li>{" "}
              <li>
                <article className="project-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Project photography – client input required</span>
                  </div>
                  <div className="project-card__body">
                    <h3>[Project title]</h3>
                    <div className="chip-list">
                      <span className="chip">[County]</span>
                    </div>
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
              <p className="eyebrow">ADDA-TEK</p>
              <h2 id="cta-title" className="cta-band__title">
                Discuss your specification.
              </h2>
              <p className="lead">
                Explore engineered timber systems, technical information and collaborative design support for your
                project.
              </p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/ask/?enquiry=specification">
                Discuss your specification{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href="/qual/">
                Explore ADDA-QUAL
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
