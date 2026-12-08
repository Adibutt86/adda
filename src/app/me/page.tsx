import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA-ME – Your project. Your space. | ADDA",
  description:
    "Keep your project in one place. Save your preferences, revisit indicative estimates and stay connected with the ADDA team.",
};

export default function MePage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* SECTION HERO ======================================================= */}
        <section className="page-hero page-hero--gold theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Me
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">ADDA-ME</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--gold">ADDA-ME</span>
                <span className="page-hero__tagline">Registration, saved designs, quotes and tracking.</span>
              </p>
              <h1 id="page-title">Your project. Your space.</h1>
              <p className="lead">
                Keep your project in one place. Save your preferences, revisit indicative estimates and stay connected
                with the ADDA team.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="#register">
                  Create account{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="#signin">
                  Sign in
                </a>{" "}
              </div>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Website prototype: accounts need secure backend integration. Registration and sign-in are not active
                yet.
              </p>
            </div>
          </div>
        </section>
        {/* ACCOUNT: REGISTER / SIGN IN ======================================== */}
        <section className="section section--lg theme-dark" id="account" aria-labelledby="account-title">
          <div className="container flow">
            <aside className="flow__preview" aria-labelledby="account-title">
              <p className="eyebrow eyebrow--ruled">ADDA-ME</p>
              <h2 id="account-title">One place for your project.</h2>
              <p>
                Register to keep your ADDA-BUILD project and ADDA-NOMICS estimates together, and stay connected with the
                ADDA team.
              </p>
              <ul className="check-list" role="list">
                {" "}
                <li>Registration with email verification</li> <li>A confirmation and project reference</li>{" "}
                <li>Marketing consent kept separate from your project registration</li>{" "}
              </ul>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                A project dashboard is planned for a later phase and is not available yet.
              </p>{" "}
              <span className="pending-tag">Backend required – identity service, email verification, CRM</span>{" "}
            </aside>
            <div className="flow__panel" data-tabs="">
              {" "}
              <span id="register" aria-hidden="true" />
              <span id="signin" aria-hidden="true" />{" "}
              <div className="tabs__list" role="tablist" aria-label="Account">
                {" "}
                <button
                  className="tabs__tab"
                  type="button"
                  role="tab"
                  id="tab-register"
                  aria-controls="panel-register"
                  aria-selected="true"
                  data-tab-hash="register"
                >
                  Create account
                </button>{" "}
                <button
                  className="tabs__tab"
                  type="button"
                  role="tab"
                  id="tab-signin"
                  aria-controls="panel-signin"
                  aria-selected="false"
                  tabIndex={-1}
                  data-tab-hash="signin"
                >
                  Sign in
                </button>{" "}
              </div>
              {/* REGISTER */}
              <div
                className="tabs__panel"
                role="tabpanel"
                id="panel-register"
                aria-labelledby="tab-register"
                tabIndex={0}
              >
                <form
                  className="form-grid"
                  data-proto-form=""
                  data-success="register-success"
                  noValidate
                  aria-label="Create account"
                >
                  <div className="error-summary" data-error-summary="" role="alert" hidden />
                  <p className="text-muted">
                    We will email you a link to verify your address. No password is collected in this prototype.
                  </p>
                  <div className="form-grid form-grid--2">
                    <div className="field">
                      {" "}
                      <label className="field__label" htmlFor="reg-name">
                        Name <span className="text-muted">(required)</span>
                      </label>{" "}
                      <input
                        className="input"
                        id="reg-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        data-message="Enter your name."
                      />{" "}
                      <p className="field__error" data-error-for="name" />
                    </div>
                    <div className="field">
                      {" "}
                      <label className="field__label" htmlFor="reg-email">
                        Email <span className="text-muted">(required)</span>
                      </label>{" "}
                      <input
                        className="input"
                        id="reg-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        data-message="Enter your email address."
                      />{" "}
                      <p className="field__error" data-error-for="email" />
                    </div>
                  </div>
                  <fieldset className="choice-group">
                    {" "}
                    <legend>
                      I am a <span className="text-muted">(required)</span>
                    </legend>{" "}
                    <div className="choice-cards choice-cards--3">
                      {" "}
                      <label className="choice-card">
                        <input
                          type="radio"
                          name="audience"
                          value="developer"
                          required
                          data-message="Choose who you are."
                          data-prefill-param="audience"
                        />
                        <span className="choice-card__body">
                          <strong>Developer</strong>
                          <span>Housing developments</span>
                        </span>
                      </label>{" "}
                      <label className="choice-card">
                        <input type="radio" name="audience" value="architect" required data-prefill-param="audience" />
                        <span className="choice-card__body">
                          <strong>Architect</strong>
                          <span>Specification</span>
                        </span>
                      </label>{" "}
                      <label className="choice-card">
                        <input type="radio" name="audience" value="homeowner" required data-prefill-param="audience" />
                        <span className="choice-card__body">
                          <strong>Homeowner</strong>
                          <span>Your future home</span>
                        </span>
                      </label>{" "}
                    </div>
                    <p className="field__error" data-error-for="audience" />
                  </fieldset>
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="reg-company">
                      Company <span className="optional">(optional)</span>
                    </label>{" "}
                    <input
                      className="input"
                      id="reg-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                    />{" "}
                  </div>
                  <p className="notice">
                    <svg aria-hidden="true">
                      <use href="#i-info" />
                    </svg>
                    <span>
                      We use your details to create your project space and respond to you. See our{" "}
                      <a href="/privacy/" style={{ textDecoration: "underline" }}>
                        privacy policy
                      </a>
                      . <span className="pending-tag">Privacy notice text – client input required</span>
                    </span>
                  </p>{" "}
                  <label className="checkbox">
                    <input type="checkbox" name="marketing" />{" "}
                    <span>Send me ADDA news and updates (optional – separate from registration).</span>
                  </label>{" "}
                  <div className="btn-row">
                    {" "}
                    <button className="btn btn--primary" type="submit">
                      Create account{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </button>{" "}
                  </div>
                </form>
                <div className="flow__confirm" id="register-success" hidden>
                  <p className="eyebrow">Registration – prototype</p>
                  <h3 tabIndex={-1}>Check your email to verify your account.</h3>
                  <p>
                    On the live site, a verification link would be sent to <strong data-echo="email" />.
                  </p>
                  <p>
                    Your reference:{" "}
                    <span className="reference" data-ref="">
                      ADDA-000000-XXXX
                    </span>
                  </p>
                  <p className="notice">
                    <svg aria-hidden="true">
                      <use href="#i-info" />
                    </svg>
                    Website prototype: no account has been created and no email has been sent.
                  </p>
                  <div className="btn-row">
                    {" "}
                    <button className="btn btn--outline btn--sm" type="button" data-proto-back="">
                      Edit details
                    </button>{" "}
                    <a className="btn btn--primary btn--sm" href="/build/start/">
                      Start your project
                    </a>{" "}
                  </div>
                </div>
              </div>
              {/* SIGN IN */}
              <div className="tabs__panel" role="tabpanel" id="panel-signin" aria-labelledby="tab-signin" tabIndex={0}>
                <form
                  className="form-grid"
                  data-proto-form=""
                  data-success="signin-success"
                  noValidate
                  aria-label="Sign in"
                >
                  <div className="error-summary" data-error-summary="" role="alert" hidden />
                  <p className="text-muted">
                    Enter the email address you registered with and we will send you a secure sign-in link.
                  </p>
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="si-email">
                      Email <span className="text-muted">(required)</span>
                    </label>{" "}
                    <input
                      className="input"
                      id="si-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      data-message="Enter your email address."
                    />{" "}
                    <p className="field__error" data-error-for="email" />
                  </div>
                  <div className="btn-row">
                    {" "}
                    <button className="btn btn--primary" type="submit">
                      Email me a sign-in link{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </button>{" "}
                  </div>
                  <p className="notice">
                    <svg aria-hidden="true">
                      <use href="#i-info" />
                    </svg>
                    Sign-in method (email link or password) to be confirmed with the backend design.
                  </p>
                </form>
                <div className="flow__confirm" id="signin-success" hidden>
                  <p className="eyebrow">Sign in – prototype</p>
                  <h3 tabIndex={-1}>Sign-in is not active yet.</h3>
                  <p>
                    On the live site, a secure sign-in link would be sent to <strong data-echo="email" />.
                  </p>
                  <p className="notice">
                    <svg aria-hidden="true">
                      <use href="#i-info" />
                    </svg>
                    Website prototype: you have not been signed in and no email has been sent.
                  </p>
                  <div className="btn-row">
                    {" "}
                    <button className="btn btn--outline btn--sm" type="button" data-proto-back="">
                      Back
                    </button>{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* LAUNCH SCOPE vs LATER PHASE ======================================== */}
        <section className="section section--lg theme-silver" id="features" aria-labelledby="features-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow">What ADDA-ME will offer</p>
                <h2 id="features-title">Launch first. Dashboard later.</h2>
                <p className="lead">
                  ADDA-ME starts as a secure registration and project enquiry. A full project dashboard follows in a
                  later phase.
                </p>
              </div>
            </div>
            <div className="compare">
              <div className="compare__col compare__col--adda is-dark">
                <p className="eyebrow">At launch</p>
                <h3>Register and connect.</h3>
                <ul className="feature-list" role="list">
                  {" "}
                  <li>
                    Registration with email verification <span className="pending-tag">Backend required</span>
                  </li>{" "}
                  <li>
                    Secure project enquiry <span className="pending-tag">Backend required</span>
                  </li>{" "}
                  <li>
                    Confirmation and project reference <span className="pending-tag">Backend required</span>
                  </li>{" "}
                  <li>
                    Separate marketing consent <span className="pending-tag">Backend required</span>
                  </li>{" "}
                </ul>
              </div>
              <div className="compare__col">
                <p className="eyebrow">Later phase – project dashboard</p>
                <h3>Manage your project.</h3>
                <ul className="feature-list" role="list">
                  {" "}
                  <li>
                    Project cards and status updates <span className="status status--planned">Planned</span>
                  </li>{" "}
                  <li>
                    Saved designs and versions <span className="status status--planned">Planned</span>
                  </li>{" "}
                  <li>
                    Uploaded files <span className="status status--planned">Planned</span>
                  </li>{" "}
                  <li>
                    Indicative estimates and quote requests <span className="status status--planned">Planned</span>
                  </li>{" "}
                  <li>
                    Password reset and account deletion request <span className="status status--planned">Planned</span>
                  </li>{" "}
                </ul>
              </div>
            </div>
          </div>
        </section>
        {/* PRIVACY & SECURITY ================================================= */}
        <section className="section section--lg theme-dark" aria-labelledby="privacy-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">Privacy and security</p>
              <h2 id="privacy-title">How ADDA-ME will protect your data.</h2>
              <p className="lead">
                These requirements for the live platform are set out in the ADDA website brief.
              </p>{" "}
              <span className="pending-tag">Privacy policy and retention rules – client input required</span>{" "}
            </div>
            <div>
              <ul className="feature-list" role="list">
                {" "}
                <li>Private file storage</li> <li>Least-privilege access for customers and authorised staff</li>{" "}
                <li>Secure sessions</li> <li>Data retention rules</li> <li>Audit logs</li> <li>GDPR rights workflow</li>{" "}
                <li>Marketing consent separate from project registration</li>{" "}
              </ul>
            </div>
          </div>
        </section>
        {/* CONNECTED JOURNEY ================================================== */}
        <section className="section section--lg theme-dark" aria-labelledby="journey-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Your project record</p>
                <h2 id="journey-title">ADDA-ME maintains the project record.</h2>
                <p className="lead">
                  Start in ADDA-BUILD, explore the economics in ADDA-NOMICS, and talk to the team through ADDA-ASK.
                </p>
              </div>
            </div>
            <ul className="subbrand-grid subbrand-grid--3" role="list">
              {" "}
              <li>
                <a className="subbrand-tile" href="/build/">
                  <span className="subbrand-tile__num">01</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>ADDA-</small>
                    Build
                  </span>
                  <span className="subbrand-tile__tag">Bring your vision to life.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile subbrand-tile--gold" href="/nomics/">
                  <span className="subbrand-tile__num">02</span>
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
              <li>
                <a className="subbrand-tile" href="/ask/">
                  <span className="subbrand-tile__num">03</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>ADDA-</small>
                    Ask
                  </span>
                  <span className="subbrand-tile__tag">Let's build something together.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* CTA ================================================================ */}
        <section className="cta-band theme-dark" aria-labelledby="cta-title">
          <div className="container cta-band__inner">
            <div>
              <p className="eyebrow">Prefer to talk to someone?</p>
              <h2 id="cta-title" className="cta-band__title">
                Let's build something together.
              </h2>
              <p className="lead">Tell us what you need and we will help you identify the next step.</p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/ask/">
                Request a consultation{" "}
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
