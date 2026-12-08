import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA-DONE – The proof is in the projects | ADDA",
  description:
    "See how timber engineering comes to life. Explore completed homes and developments, discover the design and construction journey, and find inspiration for your own project.",
};

export default function DonePage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* SECTION HERO ======================================================= */}
        <section className="page-hero page-hero--gold theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Done
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">ADDA-DONE</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--gold">ADDA-DONE</span>
                <span className="page-hero__tagline">Case studies, completed homes and customer outcomes.</span>
              </p>
              <h1 id="page-title">The proof is in the projects.</h1>
              <p className="lead">
                See how timber engineering comes to life. Explore completed homes and developments, discover the design
                and construction journey, and find inspiration for your own project.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="/build/start/">
                  Start a similar project{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="#case-studies">
                  What each case study shows
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="Every case study">
                {" "}
                <li>Scope</li>
                <li>Challenge</li>
                <li>Solution</li>
                <li>Verified outcomes</li>{" "}
              </ul>{" "}
              <a className="link-arrow" href="#projects">
                Project library{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* PROJECT LIBRARY ==================================================== */}
        <section className="section section--lg theme-light" id="projects" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Project library</p>
                <h2 id="projects-title">Completed homes and developments.</h2>
                <p className="lead">Filter by audience, project type and county to find projects like yours.</p>
              </div>
            </div>
            <div className="empty-state">
              <div className="empty-state__text">
                <h3>Completed projects will be published once approved.</h3>
                <p>
                  Every project is published with client permission, approved photography and verified outcomes. No
                  project is shown until ADDA confirms it.
                </p>{" "}
                <span className="pending-tag">
                  [CLIENT INPUT REQUIRED] Completed projects, client permissions and photography
                </span>{" "}
              </div>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/build/start/">
                  Start your project{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </div>
            </div>
            {/* Filterable library – hidden until approved projects exist (?review=1 to preview) */}
            <div data-gate="done-projects" hidden style={{ marginTop: "var(--sp-7)" } as React.CSSProperties}>
              <div className="filter-bar" data-filter="done-list" role="group" aria-label="Filter projects">
                {" "}
                <select className="select" data-filter-key="audience" aria-label="Audience">
                  <option value="all">All audiences</option>
                  <option value="developer">Developers</option>
                  <option value="architect">Architects</option>
                  <option value="homeowner">Homeowners</option>
                </select>{" "}
                <select className="select" data-filter-key="type" aria-label="Project type">
                  <option value="all">All project types</option>
                  <option value="single">Single home</option>
                  <option value="development">Housing development</option>
                </select>{" "}
                <select className="select" data-filter-key="county" aria-label="County">
                  <option value="all">All counties</option>
                  <option value="county-a">[County A]</option>
                  <option value="county-b">[County B]</option>
                </select>{" "}
                <p className="filter-status" data-filter-status="" aria-live="polite" />
              </div>
              <ul className="project-grid" id="done-list" role="list">
                {" "}
                <li data-audience="developer" data-type="development" data-county="county-a">
                  <article className="project-card">
                    <div className="img-placeholder">
                      <span className="pending-tag">Project photography – client input required</span>
                    </div>
                    <div className="project-card__body">
                      <h3>[Project title]</h3>
                      <div className="chip-list">
                        <span className="chip">[County A]</span>
                        <span className="chip">[Units] units</span>
                        <span className="chip">Housing development</span>
                      </div>{" "}
                      <a className="link-arrow" href="/done/project-name/">
                        View case study{" "}
                        <svg aria-hidden="true">
                          <use href="#i-arrow" />
                        </svg>
                      </a>{" "}
                    </div>
                  </article>
                </li>{" "}
                <li data-audience="homeowner" data-type="single" data-county="county-b">
                  <article className="project-card">
                    <div className="img-placeholder">
                      <span className="pending-tag">Project photography – client input required</span>
                    </div>
                    <div className="project-card__body">
                      <h3>[Project title]</h3>
                      <div className="chip-list">
                        <span className="chip">[County B]</span>
                        <span className="chip">Single home</span>
                      </div>{" "}
                      <a className="link-arrow" href="/done/project-name/">
                        View case study{" "}
                        <svg aria-hidden="true">
                          <use href="#i-arrow" />
                        </svg>
                      </a>{" "}
                    </div>
                  </article>
                </li>{" "}
                <li data-audience="architect developer" data-type="development" data-county="county-b">
                  <article className="project-card">
                    <div className="img-placeholder">
                      <span className="pending-tag">Project photography – client input required</span>
                    </div>
                    <div className="project-card__body">
                      <h3>[Project title]</h3>
                      <div className="chip-list">
                        <span className="chip">[County B]</span>
                        <span className="chip">[Units] units</span>
                        <span className="chip">Housing development</span>
                      </div>{" "}
                      <a className="link-arrow" href="/done/project-name/">
                        View case study{" "}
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
        {/* WHAT EACH CASE STUDY SHOWS ========================================= */}
        <section className="section section--lg theme-silver" id="case-studies" aria-labelledby="anatomy-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow">Case studies</p>
                <h2 id="anatomy-title">The design and construction journey, project by project.</h2>
                <p className="lead">
                  Each case study follows the same structure, so you can compare projects and find inspiration for your
                  own.
                </p>
              </div>
            </div>
            <ul className="factor-grid" role="list">
              {" "}
              <li>
                Project overview <small>Title, location, units and completion date</small>
              </li>{" "}
              <li>
                Photo gallery <small>Approved project photography</small>
              </li>{" "}
              <li>
                Scope <small>What was designed, engineered and delivered</small>
              </li>{" "}
              <li>
                Challenge <small>The brief and the constraints</small>
              </li>{" "}
              <li>
                Solution <small>The engineered timber-frame approach</small>
              </li>{" "}
              <li>
                Timeline <small>From design to completion</small>
              </li>{" "}
              <li className="is-included">
                Verified outcomes <small>Measurable results – only where verified</small>
              </li>{" "}
              <li className="is-included">
                Approved testimonial <small>Published with permission</small>
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* EVIDENCE STANDARD ================================================== */}
        <section className="section section--lg theme-dark" aria-labelledby="standard-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Our evidence standard</p>
              <h2 id="standard-title">Real projects. Real permission. Verified outcomes.</h2>
              <p className="lead">
                We use real project evidence and measurable outcomes – never fabricated projects or unverified claims.
              </p>
              <div className="btn-row">
                {" "}
                <a className="btn btn--outline" href="/qual/">
                  Explore ADDA-QUAL
                </a>{" "}
              </div>
            </div>
            <div>
              <p className="eyebrow">Before a project is published</p>
              <ul className="feature-list" role="list" style={{ marginTop: "var(--sp-5)" } as React.CSSProperties}>
                {" "}
                <li>Client permission confirmed</li> <li>Approved project photography</li>{" "}
                <li>Scope and completion date confirmed</li> <li>Outcomes measured and verified</li>{" "}
                <li>Testimonial approved by the client</li>{" "}
              </ul>
            </div>
          </div>
        </section>
        {/* ADDA-BOY =========================================================== */}
        <section className="section section--lg theme-dark" id="adda-boy" aria-labelledby="boy-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--pink eyebrow--ruled">ADDA-BOY</p>
                <h2 id="boy-title">Celebrating success – project by project.</h2>
                <p className="lead">
                  ADDA-BOY is our recurring celebration of approved customer feedback, employee achievements and project
                  milestones, shared here and in ADDA-NOW.
                </p>
              </div>{" "}
              <a className="link-arrow" href="/now/#stories">
                See ADDA-NOW{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
            <ul className="topic-grid" role="list">
              {" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">01</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-people" />
                  </svg>
                </span>{" "}
                <h3>Customer feedback</h3>
                <p>
                  Approved feedback from developers, architects and homeowners – with the customer-satisfaction
                  signature.
                </p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">02</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-user" />
                  </svg>
                </span>{" "}
                <h3>Employee achievements</h3>
                <p>The people helping shape a better way to build.</p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">03</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-layers" />
                  </svg>
                </span>{" "}
                <h3>Project milestones</h3>
                <p>Key moments from design to completion.</p>{" "}
              </li>{" "}
            </ul>
            {/* Approved testimonial – hidden until supplied */}
            <figure className="testimonial" data-gate="done-testimonial" hidden>
              {" "}
              <img
                src="/assets/img/brand/adda-smile.webp"
                width="184"
                height="170"
                loading="lazy"
                alt="ADDA customer satisfaction signature"
              />{" "}
              <div>
                {" "}
                <blockquote>
                  <p>[Approved customer testimonial]</p>
                </blockquote>{" "}
                <figcaption className="text-muted">[Name, role, company, project – with permission]</figcaption>
              </div>
            </figure>
            <div className="process__foot" style={{ borderTopColor: "var(--adda-panel-2)" } as React.CSSProperties}>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Testimonials are published only with the customer's approval.
              </p>{" "}
              <span className="pending-tag">Approved testimonials – client input required</span>{" "}
            </div>
          </div>
        </section>
        {/* CTA ================================================================ */}
        <section className="cta-band theme-dark" aria-labelledby="cta-title">
          <div className="container cta-band__inner">
            <div>
              <p className="eyebrow">ADDA-DONE</p>
              <h2 id="cta-title" className="cta-band__title">
                Start a similar project.
              </h2>
              <p className="lead">
                Browse designs, upload your plans or configure a development – and take the next step towards an
                engineered timber-frame solution.
              </p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/build/start/">
                Start a similar project{" "}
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
