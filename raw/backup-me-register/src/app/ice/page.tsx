import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA-ICE – Innovation Centre of Excellence | ADDA",
  description:
    "Engineering the future of housing. The ADDA Innovation Centre of Excellence programme brings together digital engineering, manufacturing innovation and collaborative research.",
};

export default function IcePage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* SECTION HERO ======================================================= */}
        <section className="page-hero theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Ice
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">ADDA-ICE</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--pink">ADDA-ICE</span>
                <span className="page-hero__tagline">Engineering the future.</span>
              </p>
              <h1 id="page-title">Innovation without limits.</h1>
              <p className="lead">
                Engineering the future of housing. Our Innovation Centre of Excellence programme brings together digital
                engineering, manufacturing innovation and collaborative research to explore better ways to build.
              </p>
              <p>
                <span className="status status--planned">Planned programme</span>
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="#topics">
                  Explore innovation{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="/ask/?enquiry=visit">
                  Arrange a visit
                </a>{" "}
              </div>
            </div>
          </div>
        </section>
        {/* SIX TOPICS ========================================================= */}
        <section className="section section--lg theme-dark" id="topics" aria-labelledby="topics-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Innovation Centre of Excellence</p>
                <h2 id="topics-title">Six areas of innovation.</h2>
                <p className="lead">
                  From automated production to embodied carbon, ADDA-ICE explores better ways to design, engineer and
                  build.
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
                    <use href="#i-robot" />
                  </svg>
                </span>{" "}
                <h3>{"Automation & robotics"}</h3>
                <p>Robotics and automated production in timber-frame manufacturing.</p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">02</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-cube" />
                  </svg>
                </span>{" "}
                <h3>{"BIM, CAD & AI"}</h3>
                <p>Digital engineering, AI design optimisation and production planning.</p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">03</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-factory" />
                  </svg>
                </span>{" "}
                <h3>Virtual Factory</h3>
                <p>
                  Standardised, replicable facilities with controlled improvement and manufacturing interfaces.
                </p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">04</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-layers" />
                  </svg>
                </span>{" "}
                <h3>{"Wall, floor & roof systems"}</h3>
                <p>Development and testing of engineered timber wall, floor and roof systems.</p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">05</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-leaf" />
                  </svg>
                </span>{" "}
                <h3>{"Materials, energy, embodied carbon & waste"}</h3>
                <p>Alternative materials, testing, energy, embodied carbon and waste.</p>{" "}
              </li>{" "}
              <li className="topic-card">
                {" "}
                <span className="topic-card__num">06</span>{" "}
                <span className="topic-card__icon" aria-hidden="true">
                  <svg>
                    <use href="#i-people" />
                  </svg>
                </span>{" "}
                <h3>{"Research partnerships, workshops & demonstrations"}</h3>
                <p>Collaborative research, MMC events, workshops and demonstrations.</p>{" "}
                <span className="pending-tag">Research partners – client input required</span>{" "}
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* PROPOSED FACILITY ================================================== */}
        <section className="section section--lg ice theme-dark" aria-labelledby="facility-title">
          <div className="container ice__grid">
            <div className="ice__mosaic">
              <figure className="media ice__img ice__img--a">
                {" "}
                <img
                  src="/assets/img/concept/concept-automation.webp"
                  width="756"
                  height="224"
                  loading="lazy"
                  decoding="async"
                  alt="Concept image (not an ADDA facility): automated timber-frame manufacturing equipment"
                />{" "}
                <span className="concept-label">Concept image</span>{" "}
              </figure>
              <figure className="media ice__img ice__img--b">
                {" "}
                <img
                  src="/assets/img/concept/concept-engineers.webp"
                  width="756"
                  height="224"
                  loading="lazy"
                  decoding="async"
                  alt="Concept image (not ADDA staff): two engineers reviewing a digital production screen"
                />{" "}
                <span className="concept-label">Concept image</span>{" "}
              </figure>
              <div className="ice__status" aria-hidden="true" data-motion="">
                <span className="ice__status-dot" />
                Future plan
              </div>
            </div>
            <div className="ice__content">
              <p className="eyebrow eyebrow--pink eyebrow--ruled">The proposed ICE centre</p>
              <h2 id="facility-title">{"A physical centre for visits, workshops and R&D."}</h2>
              <p>
                The proposed 6,000 m² facility could house a physical ICE centre for developer visits, architectural
                workshops and research and development.
              </p>
              <ul className="feature-list" role="list">
                {" "}
                <li>
                  Developer visits <span className="status status--planned">Planned</span>
                </li>{" "}
                <li>
                  Architectural workshops <span className="status status--planned">Planned</span>
                </li>{" "}
                <li>
                  {"Research & development"} <span className="status status--planned">Planned</span>
                </li>{" "}
              </ul>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                The proposed facility and physical ICE centre are future plans and are not currently operational.
              </p>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/ask/?enquiry=visit">
                  Arrange a visit{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </div>
            </div>
          </div>
        </section>
        {/* CONTINUOUS IMPROVEMENT – ECOSYSTEM ================================= */}
        <section className="section section--lg theme-silver" aria-labelledby="eco-title">
          <div className="container">
            <div className="section-head section-head--center">
              <div className="section-head__text">
                <p className="eyebrow">Continuous improvement</p>
                <h2 id="eco-title">ADDA-ICE drives improvement across the entire workflow.</h2>
                <p className="lead">
                  From the first design to the completed home, every stage of the ADDA digital ecosystem feeds back into
                  innovation.
                </p>
              </div>
            </div>
            <div className="ecosystem">
              <div className="ecosystem__bar ecosystem__bar--me">
                <span className="sb sb--gold">ADDA-ME</span> maintains the project record
              </div>
              <ol className="ecosystem__flow" role="list">
                {" "}
                <li className="ecosystem__node">
                  <strong>ADDA-BUILD</strong>
                  <span>Design and configure</span>
                </li>{" "}
                <li className="ecosystem__node ecosystem__node--gold">
                  <strong>ADDA-NOMICS</strong>
                  <span>Cost and compare</span>
                </li>{" "}
                <li className="ecosystem__node ecosystem__node--gold">
                  <strong>ADDA-TEK</strong>
                  <span>Engineering and validation</span>
                </li>{" "}
                <li className="ecosystem__node ecosystem__node--plain">
                  <strong>ADDA Factory</strong>
                  <span>Manufacture and install</span>
                </li>{" "}
                <li className="ecosystem__node ecosystem__node--gold">
                  <strong>ADDA-DONE</strong>
                  <span>Completed project and feedback</span>
                </li>{" "}
              </ol>
              <div className="ecosystem__bar ecosystem__bar--ice">
                <span className="sb sb--pink">ADDA-ICE</span> drives continuous improvement across every stage
              </div>
            </div>
          </div>
        </section>
        {/* INNOVATION PROJECTS ================================================ */}
        <section className="section section--lg theme-light" id="projects" aria-labelledby="ice-projects-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Innovation projects</p>
                <h2 id="ice-projects-title">Planned, pilot and operational.</h2>
                <p className="lead">
                  Each innovation project will show its status, objectives, evidence and approved partner credits.
                </p>
              </div>
              <div className="chip-list" aria-label="Status legend">
                {" "}
                <span className="status status--planned">Planned</span>{" "}
                <span className="status status--pilot">Pilot</span>{" "}
                <span className="status status--operational">Operational</span>{" "}
              </div>
            </div>
            <div className="empty-state">
              <div className="empty-state__text">
                <h3>Innovation projects will be published once approved.</h3>
                <p>
                  No current operation, confirmed partners or completed research is shown until ADDA approves the
                  evidence for each project.
                </p>{" "}
                <span className="pending-tag">
                  [CLIENT INPUT REQUIRED] Innovation projects: status, objectives, evidence, partner credits
                </span>{" "}
              </div>
              <div className="btn-row">
                {" "}
                <a className="btn btn--outline" href="/ask/?enquiry=visit">
                  Register interest
                </a>{" "}
              </div>
            </div>
            {/* Project cards – hidden until approved (?review=1 to preview) */}
            <ul
              className="project-grid"
              role="list"
              data-gate="ice-projects"
              hidden
              style={{ marginTop: "var(--sp-7)" } as React.CSSProperties}
            >
              {" "}
              <li>
                <article className="project-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Project image – client input required</span>
                  </div>
                  <div className="project-card__body">
                    {" "}
                    <span className="status status--planned">Planned</span> <h3>[Innovation project title]</h3>{" "}
                    <a className="link-arrow" href="/ice/innovation-project/">
                      View project{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </a>{" "}
                  </div>
                </article>
              </li>{" "}
              <li>
                <article className="project-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Project image – client input required</span>
                  </div>
                  <div className="project-card__body">
                    {" "}
                    <span className="status status--pilot">Pilot</span> <h3>[Innovation project title]</h3>{" "}
                    <a className="link-arrow" href="/ice/innovation-project/">
                      View project{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </a>{" "}
                  </div>
                </article>
              </li>{" "}
              <li>
                <article className="project-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Project image – client input required</span>
                  </div>
                  <div className="project-card__body">
                    {" "}
                    <span className="status status--operational">Operational</span> <h3>[Innovation project title]</h3>{" "}
                    <a className="link-arrow" href="/ice/innovation-project/">
                      View project{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </a>{" "}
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
              <p className="eyebrow">ADDA-ICE</p>
              <h2 id="cta-title" className="cta-band__title">
                Arrange a visit.
              </h2>
              <p className="lead">
                Interested in developer visits, architectural workshops or demonstrations? Tell us what you would like
                to see.
              </p>{" "}
              <span className="pending-tag">Visit availability – client to confirm</span>{" "}
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/ask/?enquiry=visit">
                Arrange a visit{" "}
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
