import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA-NOMICS – The economics of building smarter | ADDA",
  description:
    "Compare the potential economics of timber-frame construction. Explore the impact of project scale, programme and financing assumptions. Illustrative only – no guaranteed savings.",
};

export default function NomicsPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* SECTION HERO ======================================================= */}
        <section className="page-hero page-hero--gold theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Nomics
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">ADDA-NOMICS</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--gold">ADDA-NOMICS</span>
                <span className="page-hero__tagline">Cost, compare and quantify.</span>
              </p>
              <h1 id="page-title">The economics of building smarter.</h1>
              <p className="lead">
                Compare the potential economics of timber-frame construction. Explore the impact of project scale,
                programme and financing assumptions.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="#calculator">
                  Calculate your savings{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="/ask/?enquiry=quote">
                  Request a formal quote
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="What the calculator explores">
                {" "}
                <li>Scale</li>
                <li>Programme</li>
                <li>Financing</li>{" "}
              </ul>{" "}
              <a className="link-arrow" href="#method">
                How it is calculated{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* CALCULATOR ========================================================= */}
        <section className="section section--lg theme-dark nomics" id="calculator" aria-labelledby="calc-section-title">
          <div className="container">
            <div className="print-only">
              <p className="print-title">ADDA-NOMICS – indicative savings summary</p>
              <p>
                Generated <span data-print-date="" />. Illustrative only – no guaranteed savings. A formal quote follows
                engineering review.
              </p>
            </div>
            <div className="nomics-panel">
              <div className="nomics__intro">
                <p className="eyebrow eyebrow--ruled">Savings calculator</p>
                <h2 id="calc-section-title">Explore your project economics.</h2>
                <ol className="qual-steps no-print" role="list">
                  {" "}
                  <li>Enter your assumptions</li> <li>Review the potential results</li>{" "}
                  <li>Download a summary or request a formal quote</li>{" "}
                </ol>
                <p className="notice">
                  <svg aria-hidden="true">
                    <use href="#i-info" />
                  </svg>
                  Illustrative only – no guaranteed savings. Compare equivalent scope and specification. A formal quote
                  follows engineering review.
                </p>{" "}
                <span className="pending-tag">Savings methodology – awaiting ADDA approval</span>{" "}
              </div>
              <form className="calc" data-calc="" data-calc-page="" noValidate aria-labelledby="calc-title">
                <div className="calc__head">
                  <h3 id="calc-title" className="eyebrow eyebrow--muted">
                    Enter your project assumptions
                  </h3>
                  <div className="calc__actions">
                    {" "}
                    <button className="calc__link" type="button" data-calc-example="">
                      Load illustrative example
                    </button>{" "}
                    <button className="calc__link" type="reset" data-calc-reset="">
                      Clear
                    </button>{" "}
                  </div>
                </div>
                <p className="calc__flag" data-calc-flag="" hidden>
                  {" "}
                  <svg aria-hidden="true">
                    <use href="#i-info" />
                  </svg>{" "}
                  <span>
                    <strong>Illustrative example values</strong> from the ADDA strategy document – not confirmed ADDA
                    figures or project results.
                  </span>{" "}
                </p>
                <p className="calc__flag" data-prefill-note="" hidden>
                  {" "}
                  <svg aria-hidden="true">
                    <use href="#i-info" />
                  </svg>{" "}
                  <span>Number of homes carried over from your ADDA-BUILD project.</span>{" "}
                </p>
                <fieldset className="calc__fields">
                  {" "}
                  <legend className="visually-hidden">Project assumptions</legend>{" "}
                  <div className="calc__field">
                    {" "}
                    <label htmlFor="calc-units">Number of homes</label>{" "}
                    <div className="calc__input">
                      <input
                        id="calc-units"
                        name="units"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        data-calc-input="units"
                        data-example="100"
                        data-min="0"
                        data-decimals="0"
                        aria-describedby="err-units"
                      />
                    </div>{" "}
                    <input
                      className="calc__range"
                      type="range"
                      min="1"
                      max="1000"
                      step="1"
                      data-calc-range="units"
                      aria-label="Number of homes slider"
                      tabIndex={-1}
                    />{" "}
                    <p className="calc__error" id="err-units" data-calc-error="units" />
                  </div>
                  <div className="calc__field">
                    {" "}
                    <label htmlFor="calc-saving">Assumed saving per home</label>{" "}
                    <div className="calc__input">
                      <span className="calc__unit" aria-hidden="true">
                        €
                      </span>
                      <input
                        id="calc-saving"
                        name="saving"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        data-calc-input="saving"
                        data-example="5000"
                        data-min="0"
                        data-decimals="0"
                        aria-describedby="err-saving"
                      />
                    </div>{" "}
                    <input
                      className="calc__range"
                      type="range"
                      min="0"
                      max="30000"
                      step="250"
                      data-calc-range="saving"
                      aria-label="Saving per home slider"
                      tabIndex={-1}
                    />{" "}
                    <p className="calc__error" id="err-saving" data-calc-error="saving" />
                  </div>
                  <div className="calc__field">
                    {" "}
                    <label htmlFor="calc-weeks">Programme reduction (weeks)</label>{" "}
                    <div className="calc__input">
                      <input
                        id="calc-weeks"
                        name="weeks"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        data-calc-input="weeks"
                        data-example="8"
                        data-min="0"
                        data-decimals="1"
                        aria-describedby="err-weeks"
                      />
                      <span className="calc__unit" aria-hidden="true">
                        weeks
                      </span>
                    </div>{" "}
                    <input
                      className="calc__range"
                      type="range"
                      min="0"
                      max="52"
                      step="1"
                      data-calc-range="weeks"
                      aria-label="Programme reduction slider"
                      tabIndex={-1}
                    />{" "}
                    <p className="calc__error" id="err-weeks" data-calc-error="weeks" />
                  </div>
                  <div className="calc__field">
                    {" "}
                    <label htmlFor="calc-rate">Annual finance rate</label>{" "}
                    <div className="calc__input">
                      <input
                        id="calc-rate"
                        name="rate"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        data-calc-input="rate"
                        data-example="6"
                        data-min="0"
                        data-decimals="2"
                        aria-describedby="err-rate"
                      />
                      <span className="calc__unit" aria-hidden="true">
                        %
                      </span>
                    </div>{" "}
                    <input
                      className="calc__range"
                      type="range"
                      min="0"
                      max="15"
                      step="0.25"
                      data-calc-range="rate"
                      aria-label="Annual finance rate slider"
                      tabIndex={-1}
                    />{" "}
                    <p className="calc__error" id="err-rate" data-calc-error="rate" />
                  </div>
                  <div className="calc__field calc__field--wide">
                    {" "}
                    <label htmlFor="calc-capital">Average capital outstanding</label>{" "}
                    <div className="calc__input">
                      <span className="calc__unit" aria-hidden="true">
                        €
                      </span>
                      <input
                        id="calc-capital"
                        name="capital"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        data-calc-input="capital"
                        data-example="10000000"
                        data-min="0"
                        data-decimals="0"
                        aria-describedby="err-capital"
                      />
                    </div>{" "}
                    <input
                      className="calc__range"
                      type="range"
                      min="0"
                      max="50000000"
                      step="250000"
                      data-calc-range="capital"
                      aria-label="Average capital outstanding slider"
                      tabIndex={-1}
                    />{" "}
                    <p className="calc__error" id="err-capital" data-calc-error="capital" />
                  </div>
                </fieldset>
                <dl className="calc__results">
                  <div className="calc__result">
                    <dt>Direct savings</dt>
                    <dd data-calc-out="direct">—</dd>
                  </div>
                  <div className="calc__result">
                    <dt>Financing savings</dt>
                    <dd data-calc-out="finance">—</dd>
                  </div>
                  <div className="calc__result calc__result--total">
                    <dt>Combined potential benefit</dt>
                    <dd data-calc-out="total">—</dd>
                  </div>
                </dl>
                <p className="calc__status" data-calc-status="" role="status" aria-live="polite">
                  Enter all five assumptions to see potential results.
                </p>
                <div className="btn-row">
                  {" "}
                  <button className="btn btn--primary" type="button" data-calc-print="" disabled>
                    Download summary (PDF)
                  </button>{" "}
                  <a className="btn btn--outline" href="/ask/?enquiry=quote">
                    Request a formal quote
                  </a>{" "}
                </div>
                <div className="calc__more">
                  {" "}
                  <a
                    className="link-arrow"
                    href="/me/"
                    data-pending="feature"
                    data-label="Save to ADDA-ME"
                    data-pending-text="Saving estimates to ADDA-ME is part of a later phase."
                  >
                    Save to ADDA-ME{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                  <a className="link-arrow" href="/build/start/">
                    Start a project in ADDA-BUILD{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                </div>
              </form>
            </div>
          </div>
        </section>
        {/* METHODOLOGY ======================================================== */}
        <section className="section section--lg theme-light" id="method" aria-labelledby="method-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Transparent methodology</p>
              <h2 id="method-title">How the results are calculated.</h2>
              <p className="lead">
                The calculator shows two components of potential benefit: direct savings per home and the financing
                benefit of a shorter programme.
              </p>
              <ul className="check-list" role="list">
                {" "}
                <li>Compare equivalent scope and specification.</li>{" "}
                <li>Validate programme and capital assumptions.</li>{" "}
                <li>Avoid double-counting between direct and financing savings.</li>{" "}
                <li>All inputs must be zero or more; currency is EUR.</li>{" "}
                <li>Example values are illustrative – not defaults presented as proven savings.</li>{" "}
                <li>A formal quote follows engineering review.</li>{" "}
              </ul>
            </div>
            <dl className="formula-card">
              <div>
                <dt>Direct savings</dt>
                <dd>number of homes × assumed saving per home</dd>
              </div>
              <div>
                <dt>Financing savings</dt>
                <dd>average capital outstanding × annual rate ÷ 100 × programme reduction (weeks) ÷ 52</dd>
              </div>
              <div>
                <dt>Combined potential benefit</dt>
                <dd>direct savings + financing savings</dd>
              </div>
              <div className="formula-card__example">
                <dt>Illustrative example (strategy document)</dt>
                <dd>
                  100 homes · €5,000 per home · 8 weeks · €10m · 6% → €500,000 + €92,308 = €592,308. Not a confirmed
                  ADDA result.
                </dd>
              </div>
            </dl>
          </div>
        </section>
        {/* BEYOND THE CALCULATOR ============================================== */}
        <section className="section section--lg theme-silver" aria-labelledby="factors-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow">A full business case</p>
                <h2 id="factors-title">What a complete comparison can include.</h2>
                <p className="lead">
                  This calculator covers direct and financing savings. A full business case for boards and investors can
                  also consider:
                </p>
              </div>
            </div>
            <ul className="factor-grid" role="list">
              {" "}
              <li className="is-included">
                Direct construction and installation costs <small>Included as saving per home</small>
              </li>{" "}
              <li>Site labour</li> <li>Waste</li>{" "}
              <li className="is-included">
                Programme <small>Included as weeks saved</small>
              </li>{" "}
              <li className="is-included">
                Financing <small>Included as finance rate and capital</small>
              </li>{" "}
              <li>Earlier sales revenue</li> <li>Energy performance</li> <li>Development profitability</li>{" "}
            </ul>
          </div>
        </section>
        {/* CTA ================================================================ */}
        <section className="cta-band theme-dark" aria-labelledby="cta-title">
          <div className="container cta-band__inner">
            <div>
              <p className="eyebrow">ADDA-NOMICS</p>
              <h2 id="cta-title" className="cta-band__title">
                Request a formal quote.
              </h2>
              <p className="lead">
                A formal quote follows engineering review, based on equivalent scope and specification.
              </p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/ask/?enquiry=quote">
                Request a formal quote{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href="/build/start/">
                Start building
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
