import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "Homeowners – Your home starts here | ADDA",
  description:
    "Explore designs, personalise your preferences and understand indicative costs. Bring your future home to life with ADDA.",
};

export default function HomeownersPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* AUDIENCE HERO ====================================================== */}
        <section className="page-hero theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Home
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">Homeowners</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="eyebrow">For homeowners</span>
                <span className="page-hero__tagline">Visualise and understand your future home.</span>
              </p>
              <h1 id="page-title">Your home starts here.</h1>
              <p className="lead">Explore designs, personalise your preferences and understand indicative costs.</p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="/build/start/?audience=homeowner">
                  Design your home{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href={"/ask/?enquiry=consultation&audience=homeowner"}>
                  Request advice
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="Your journey">
                {" "}
                <li>Designs</li>
                <li>Options</li>
                <li>Costs</li>
                <li>Advice</li>{" "}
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
                <h2 id="journey-title">From first idea to expert advice.</h2>
                <p className="lead">
                  Browse designs, choose your options, understand indicative costs – then save your project or ask for
                  advice.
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
                  <span className="sb-tag">ADDA-BUILD</span> <h3>Browse designs</h3>
                  <p>Find a starting point – or upload your own plans.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  2
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag">ADDA-BUILD</span> <h3>Choose options</h3>
                  <p>Tell us your site county, timing and requirements.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  3
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">ADDA-NOMICS</span> <h3>Understand indicative costs</h3>
                  <p>Explore the potential economics with a transparent method.</p>
                </div>{" "}
              </li>{" "}
              <li className="process-step">
                {" "}
                <span className="process-step__num" aria-hidden="true">
                  4
                </span>{" "}
                <div className="process-step__body">
                  {" "}
                  <span className="sb-tag sb-tag--gold">ADDA-ME · ASK</span> <h3>Save or request advice</h3>
                  <p>Register your project or speak to the ADDA team.</p>
                </div>{" "}
              </li>{" "}
            </ol>
            <div className="process__foot">
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Designs and costs are indicative until professionally reviewed.
              </p>{" "}
              <a className="btn btn--primary" href="/build/start/?audience=homeowner">
                Design your home{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* DESIGNS ============================================================ */}
        <section className="section section--lg theme-dark" aria-labelledby="designs-title">
          <div className="container split">
            <figure className="media" style={{ margin: "0", aspectRatio: "853 / 400" }}>
              {" "}
              <img
                src="/assets/img/concept/concept-home-exterior.webp"
                width="853"
                height="235"
                loading="lazy"
                decoding="async"
                alt="Concept image (not an ADDA project): contemporary timber-clad home at dusk"
              />{" "}
              <span className="concept-label">Concept image</span>{" "}
            </figure>
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">ADDA-BUILD design library</p>
              <h2 id="designs-title">Bring your future home to life.</h2>
              <p className="lead">
                Browse house designs with floor area, bedrooms, drawings and images – or start from your own plans.
              </p>{" "}
              <span className="pending-tag">Design library – client input required</span>{" "}
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/build/#designs">
                  Browse designs
                </a>{" "}
                <a className="btn btn--outline" href={"/build/start/?audience=homeowner&route=upload"}>
                  Upload your plans
                </a>{" "}
              </div>
            </div>
          </div>
        </section>
        {/* WHAT YOU CAN DO ==================================================== */}
        <section className="section section--lg theme-light" aria-labelledby="offer-title">
          <div className="container grid value__grid">
            <div className="col-full col-md-5 value__intro">
              <p className="eyebrow eyebrow--ruled">For homeowners</p>
              <h2 id="offer-title">One place for your home project.</h2>
              <p className="lead">
                Simpler design, transparent indicative costs and expert support when you need it.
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
                <h3>Personalise your preferences</h3>
                <p>
                  Describe your site, timing and requirements in ADDA-BUILD. Approved layout and specification options
                  are planned for a later phase.
                </p>{" "}
              </li>{" "}
              <li className="value-item">
                {" "}
                <span className="numeral" aria-hidden="true">
                  02
                </span>{" "}
                <h3>See indicative costs</h3>
                <p>
                  Explore the potential economics in ADDA-NOMICS – illustrative only, with no guaranteed savings.
                </p>{" "}
              </li>{" "}
              <li className="value-item">
                {" "}
                <span className="numeral" aria-hidden="true">
                  03
                </span>{" "}
                <h3>Save your project</h3>
                <p>
                  Register with ADDA-ME. A project dashboard with saved designs and estimates is planned for a later
                  phase.
                </p>{" "}
              </li>{" "}
              <li className="value-item">
                {" "}
                <span className="numeral" aria-hidden="true">
                  04
                </span>{" "}
                <h3>Request expert support</h3>
                <p>Speak to the ADDA team through ADDA-ASK – we will help you identify the next step.</p>{" "}
              </li>{" "}
            </ol>
          </div>
        </section>
        {/* INSPIRATION ======================================================== */}
        <section className="section section--lg theme-dark" aria-labelledby="inspire-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Inspiration</p>
                <h2 id="inspire-title">Find inspiration for your own project.</h2>
              </div>
            </div>
            <ul className="subbrand-grid subbrand-grid--3" role="list">
              {" "}
              <li>
                <a className="subbrand-tile subbrand-tile--gold" href="/done/">
                  <span className="subbrand-tile__num">01</span>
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
                <a className="subbrand-tile" href="/now/">
                  <span className="subbrand-tile__num">02</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>ADDA-</small>
                    Now
                  </span>
                  <span className="subbrand-tile__tag">Shaping tomorrow, today.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile subbrand-tile--gold" href="/me/">
                  <span className="subbrand-tile__num">03</span>
                  <span className="subbrand-tile__name sb sb--gold">
                    <small>ADDA-</small>
                    Me
                  </span>
                  <span className="subbrand-tile__tag">Your project. Your space.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* FAQ ================================================================ */}
        <section className="section section--lg theme-light" aria-labelledby="faq-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Homeowner FAQ</p>
              <h2 id="faq-title">Common questions.</h2>{" "}
              <span className="pending-tag">Further homeowner FAQs – client input required</span>{" "}
            </div>
            <div className="accordion">
              <details>
                <summary>Do I need my own plans?</summary>
                <div className="accordion__body">
                  <p>
                    No. Browse designs in ADDA-BUILD, upload your own plans, or describe your project and we will help
                    you identify the next step.
                  </p>
                </div>
              </details>
              <details>
                <summary>Is the cost estimate a quote?</summary>
                <div className="accordion__body">
                  <p>
                    No. ADDA-NOMICS results are indicative and illustrative. A formal quote follows engineering review.
                  </p>
                </div>
              </details>
              <details>
                <summary>Does ADDA arrange planning permission?</summary>
                <div className="accordion__body">
                  <p>
                    ADDA-BUILD does not provide automatic planning approval or structural sign-off. Configurations are
                    indicative until professionally reviewed.{" "}
                    <span className="pending-tag">Service scope – client to confirm</span>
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
              <p className="eyebrow">For homeowners</p>
              <h2 id="cta-title" className="cta-band__title">
                Your home starts here.
              </h2>
              <p className="lead">Explore designs and options in ADDA-BUILD, or ask the team for advice.</p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/build/start/?audience=homeowner">
                Design your home{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href={"/ask/?enquiry=consultation&audience=homeowner"}>
                Request advice
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
