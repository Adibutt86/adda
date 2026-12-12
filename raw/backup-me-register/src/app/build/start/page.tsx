import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "Start your project – ADDA-BUILD | ADDA",
  description:
    "Start your ADDA-BUILD project in four steps: project, design, specification and review. All configurations are indicative until professionally reviewed.",
  robots: {
    index: false,
  },
};

export default function BuildStartPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        <section className="page-hero page-hero--compact theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Build
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li>
                    <a href="/build/">ADDA-BUILD</a>
                  </li>
                  <li aria-current="page">Start your project</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--pink">ADDA-BUILD</span>
                <span className="page-hero__tagline">Bring your vision to life.</span>
              </p>
              <h1 id="page-title">Start your project.</h1>
              <p className="lead">
                Four short steps. Your configuration stays indicative until it is professionally reviewed.
              </p>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Website prototype: entries and files are not sent, uploaded or stored.
              </p>
            </div>
          </div>
        </section>
        <section className="section theme-dark" aria-label="Project intake">
          <div className="container flow">
            {/* Live preview / summary (desktop: left · mobile: above the steps) */}
            <aside className="flow__preview" aria-labelledby="preview-title">
              <p className="eyebrow" id="preview-title">
                Your project
              </p>
              <div className="flow__plan">
                {" "}
                <svg
                  viewBox="0 0 320 200"
                  fill="none"
                  role="img"
                  aria-label="Illustrative floor-plan preview – wireframe only"
                >
                  <g stroke="#DCE1E8" strokeWidth="2.5">
                    <rect x="20" y="20" width="280" height="160" />
                    <path d="M150 20v95M150 135v45M20 110h95M135 110h15M150 95h150M215 95v85" />
                  </g>
                  <g fill="#B4BDC9" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700" letterSpacing="1">
                    <text x="40" y="60">
                      KITCHEN
                    </text>
                    <text x="40" y="150">
                      LIVING
                    </text>
                    <text x="170" y="60">
                      BEDROOM
                    </text>
                    <text x="226" y="145">
                      BEDROOM
                    </text>
                    <text x="164" y="145">
                      BATH
                    </text>
                  </g>
                  <path d="M20 192h280" stroke="#FFD000" strokeWidth="1.5" />
                </svg>{" "}
                <span className="concept-label">Wireframe only</span>{" "}
              </div>
              <dl className="summary-list">
                <div>
                  <dt>Audience</dt>
                  <dd data-summary="audience">Not provided yet</dd>
                </div>
                <div>
                  <dt>Project type</dt>
                  <dd data-summary="projectType">Not provided yet</dd>
                </div>
                <div>
                  <dt>Starting point</dt>
                  <dd data-summary="start">Not provided yet</dd>
                </div>
                <div>
                  <dt>Site county</dt>
                  <dd data-summary="county">Not provided yet</dd>
                </div>
                <div>
                  <dt>Units</dt>
                  <dd data-summary="units">Not provided yet</dd>
                </div>
                <div>
                  <dt>Target date</dt>
                  <dd data-summary="targetDate">Not provided yet</dd>
                </div>
              </dl>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Indicative only. No automatic planning approval, structural sign-off or binding quotation.
              </p>
            </aside>
            <div>
              <form className="flow__panel" data-intake="" noValidate aria-label="Start your project">
                <ol className="stepper" role="list" aria-label="Progress">
                  {" "}
                  <li data-step-tab="" aria-current="step">
                    <button type="button">
                      <span>Project</span>
                    </button>
                  </li>{" "}
                  <li data-step-tab="">
                    <button type="button" disabled>
                      <span>Design</span>
                    </button>
                  </li>{" "}
                  <li data-step-tab="">
                    <button type="button" disabled>
                      <span>Specification</span>
                    </button>
                  </li>{" "}
                  <li data-step-tab="">
                    <button type="button" disabled>
                      <span>Review</span>
                    </button>
                  </li>{" "}
                </ol>
                {/* STEP 1 · PROJECT */}
                <section className="flow__step" data-step="1" aria-labelledby="s1-title">
                  <h2 id="s1-title" tabIndex={-1}>
                    About your project
                  </h2>
                  <fieldset className="choice-group">
                    {" "}
                    <legend>
                      What are you building? <span className="text-muted">(required)</span>
                    </legend>{" "}
                    <div className="choice-cards choice-cards--3">
                      {" "}
                      <label className="choice-card">
                        <input
                          type="radio"
                          name="audience"
                          value="developer"
                          data-validate="required"
                          data-message="Choose who you are."
                        />
                        <span className="choice-card__body">
                          <strong>Developer</strong>
                          <span>Plan a housing development.</span>
                        </span>
                      </label>{" "}
                      <label className="choice-card">
                        <input type="radio" name="audience" value="architect" data-validate="required" />
                        <span className="choice-card__body">
                          <strong>Architect</strong>
                          <span>Explore engineered timber systems.</span>
                        </span>
                      </label>{" "}
                      <label className="choice-card">
                        <input type="radio" name="audience" value="homeowner" data-validate="required" />
                        <span className="choice-card__body">
                          <strong>Homeowner</strong>
                          <span>Bring your future home to life.</span>
                        </span>
                      </label>{" "}
                    </div>
                    <p className="field__error" data-error-for="audience" role="alert" />
                  </fieldset>
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="projectType">
                      Project type <span className="text-muted">(required)</span>
                    </label>{" "}
                    <select
                      className="select"
                      id="projectType"
                      name="projectType"
                      data-validate="required"
                      data-message="Choose a project type."
                    >
                      <option value="">Select a project type</option>
                      <option value="single">Single home</option>
                      <option value="development">Housing development (multiple units)</option>
                      <option value="other">Other</option>
                    </select>{" "}
                    <span className="field__hint">
                      Project types to be confirmed by ADDA <span className="pending-tag">Client input required</span>
                    </span>{" "}
                    <p className="field__error" data-error-for="projectType" role="alert" />
                  </div>
                </section>
                {/* STEP 2 · DESIGN */}
                <section className="flow__step" data-step="2" aria-labelledby="s2-title" hidden>
                  <h2 id="s2-title" tabIndex={-1}>
                    Choose a starting point
                  </h2>
                  <fieldset className="choice-group">
                    {" "}
                    <legend>
                      How would you like to start? <span className="text-muted">(required)</span>
                    </legend>{" "}
                    <div className="choice-cards">
                      {" "}
                      <label className="choice-card">
                        <input type="radio" name="start" value="design" disabled />
                        <span className="choice-card__body">
                          <strong>Select an approved design</strong>
                          <span>The design library is being prepared – [CLIENT INPUT REQUIRED].</span>
                        </span>
                      </label>{" "}
                      <label className="choice-card">
                        <input
                          type="radio"
                          name="start"
                          value="upload"
                          data-validate="required"
                          data-message="Choose how you would like to start."
                        />
                        <span className="choice-card__body">
                          <strong>Upload my own plans</strong>
                          <span>PDF drawings of your home or development.</span>
                        </span>
                      </label>{" "}
                      <label className="choice-card">
                        <input type="radio" name="start" value="advice" data-validate="required" />
                        <span className="choice-card__body">
                          <strong>Not sure yet</strong>
                          <span>Describe your project and we will help you identify the next step.</span>
                        </span>
                      </label>{" "}
                    </div>
                    <p className="field__error" data-error-for="start" role="alert" />
                  </fieldset>
                  <div className="field" data-upload-block="" hidden>
                    {" "}
                    <span className="field__label" id="plans-label">
                      PDF plans
                    </span>{" "}
                    <div className="file-drop">
                      {" "}
                      <input
                        type="file"
                        name="plans"
                        accept="application/pdf,.pdf"
                        multiple
                        data-file-input=""
                        aria-labelledby="plans-label"
                        aria-describedby="plans-hint"
                      />{" "}
                      <p className="file-drop__text">
                        <strong>Choose PDF files</strong> or drag them here
                      </p>
                      <p className="field__hint" id="plans-hint">
                        PDF only · maximum file size to be confirmed by ADDA. Prototype: files are listed, not uploaded.
                      </p>
                    </div>
                    <ul className="file-list" role="list" data-file-list="" />
                    <p className="field__error" data-error-for="plans" role="alert" />
                  </div>
                </section>
                {/* STEP 3 · SPECIFICATION */}
                <section className="flow__step" data-step="3" aria-labelledby="s3-title" hidden>
                  <h2 id="s3-title" tabIndex={-1}>
                    Your site and requirements
                  </h2>
                  <div className="form-grid form-grid--2">
                    <div className="field">
                      {" "}
                      <label className="field__label" htmlFor="county">
                        Site county <span className="text-muted">(required)</span>
                      </label>{" "}
                      <select
                        className="select"
                        id="county"
                        name="county"
                        data-validate="required"
                        data-message="Choose the site county."
                      >
                        <option value="">Select a county</option>
                        <optgroup label="Republic of Ireland">
                          <option>Carlow</option>
                          <option>Cavan</option>
                          <option>Clare</option>
                          <option>Cork</option>
                          <option>Donegal</option>
                          <option>Dublin</option>
                          <option>Galway</option>
                          <option>Kerry</option>
                          <option>Kildare</option>
                          <option>Kilkenny</option>
                          <option>Laois</option>
                          <option>Leitrim</option>
                          <option>Limerick</option>
                          <option>Longford</option>
                          <option>Louth</option>
                          <option>Mayo</option>
                          <option>Meath</option>
                          <option>Monaghan</option>
                          <option>Offaly</option>
                          <option>Roscommon</option>
                          <option>Sligo</option>
                          <option>Tipperary</option>
                          <option>Waterford</option>
                          <option>Westmeath</option>
                          <option>Wexford</option>
                          <option>Wicklow</option>
                        </optgroup>
                        <optgroup label="Northern Ireland">
                          <option>Antrim</option>
                          <option>Armagh</option>
                          <option>Down</option>
                          <option>Fermanagh</option>
                          <option>Derry / Londonderry</option>
                          <option>Tyrone</option>
                        </optgroup>
                        <option>Outside Ireland</option>
                      </select>{" "}
                      <span className="field__hint">Service area to be confirmed by ADDA.</span>{" "}
                      <p className="field__error" data-error-for="county" role="alert" />
                    </div>
                    <div className="field">
                      {" "}
                      <label className="field__label" htmlFor="units">
                        Number of units <span className="text-muted">(required)</span>
                      </label>{" "}
                      <input
                        className="input"
                        id="units"
                        name="units"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder="e.g. 1"
                        data-validate="required units"
                        data-message="Enter the number of units."
                      />{" "}
                      <p className="field__error" data-error-for="units" role="alert" />
                    </div>
                    <div className="field">
                      {" "}
                      <label className="field__label" htmlFor="targetDate">
                        Target start date <span className="optional">(optional)</span>
                      </label>{" "}
                      <input className="input" id="targetDate" name="targetDate" type="month" />{" "}
                    </div>
                    <div className="field">
                      {" "}
                      <label className="field__label" htmlFor="package">
                        Specification package
                      </label>{" "}
                      <select className="select" id="package" name="package" disabled>
                        <option>Approved packages – client input required</option>
                      </select>{" "}
                      <span className="field__hint">Only approved specification packages will be offered.</span>{" "}
                    </div>
                    <div className="field span-2">
                      {" "}
                      <label className="field__label" htmlFor="requirements">
                        Requirements <span className="optional">(optional)</span>
                      </label>{" "}
                      <textarea
                        className="textarea"
                        id="requirements"
                        name="requirements"
                        placeholder="Tell us about your site, layout, preferences or timeline."
                      />{" "}
                    </div>
                  </div>
                </section>
                {/* STEP 4 · REVIEW */}
                <section className="flow__step" data-step="4" aria-labelledby="s4-title" hidden>
                  <h2 id="s4-title" tabIndex={-1}>
                    Review and request a quote
                  </h2>
                  <dl className="summary-list">
                    <div>
                      <dt>Audience</dt>
                      <dd data-summary="audience">Not provided yet</dd>
                    </div>
                    <div>
                      <dt>Project type</dt>
                      <dd data-summary="projectType">Not provided yet</dd>
                    </div>
                    <div>
                      <dt>Starting point</dt>
                      <dd data-summary="start">Not provided yet</dd>
                    </div>
                    <div>
                      <dt>Site county</dt>
                      <dd data-summary="county">Not provided yet</dd>
                    </div>
                    <div>
                      <dt>Units</dt>
                      <dd data-summary="units">Not provided yet</dd>
                    </div>
                    <div>
                      <dt>Target date</dt>
                      <dd data-summary="targetDate">Not provided yet</dd>
                    </div>
                    <div>
                      <dt>Requirements</dt>
                      <dd data-summary="requirements">Not provided yet</dd>
                    </div>
                  </dl>
                  <div className="form-grid form-grid--2">
                    <div className="field">
                      {" "}
                      <label className="field__label" htmlFor="name">
                        Name <span className="text-muted">(required)</span>
                      </label>{" "}
                      <input
                        className="input"
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        data-validate="required"
                        data-message="Enter your name."
                      />{" "}
                      <p className="field__error" data-error-for="name" role="alert" />
                    </div>
                    <div className="field">
                      {" "}
                      <label className="field__label" htmlFor="email">
                        Email <span className="text-muted">(required)</span>
                      </label>{" "}
                      <input
                        className="input"
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        data-validate="required email"
                        data-message="Enter your email address."
                      />{" "}
                      <p className="field__error" data-error-for="email" role="alert" />
                    </div>
                    <div className="field">
                      {" "}
                      <label className="field__label" htmlFor="phone">
                        Phone <span className="optional">(optional)</span>
                      </label>{" "}
                      <input className="input" id="phone" name="phone" type="tel" autoComplete="tel" />{" "}
                    </div>
                    <div className="field">
                      {" "}
                      <label className="field__label" htmlFor="company">
                        Company <span className="optional">(optional)</span>
                      </label>{" "}
                      <input
                        className="input"
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                      />{" "}
                    </div>
                  </div>
                  <p className="notice">
                    <svg aria-hidden="true">
                      <use href="#i-info" />
                    </svg>
                    <span>
                      We will use your details to respond to this project enquiry. See our{" "}
                      <a href="/privacy/" style={{ textDecoration: "underline" }}>
                        privacy policy
                      </a>
                      . <span className="pending-tag">Privacy notice text – client input required</span>
                    </span>
                  </p>{" "}
                  <label className="checkbox">
                    <input type="checkbox" name="marketing" />{" "}
                    <span>Send me ADDA news and updates (optional – separate from this enquiry).</span>
                  </label>{" "}
                  <div className="calc__more">
                    {" "}
                    <a className="link-arrow" href="/nomics/" data-nomics-link="">
                      Continue to ADDA-NOMICS{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </a>{" "}
                    <a
                      className="link-arrow"
                      href="/me/"
                      data-pending="feature"
                      data-label="Save to ADDA-ME"
                      data-pending-text="Saving projects to ADDA-ME is part of a later phase. Registration will first be offered as a secure project enquiry."
                    >
                      Save project{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </a>{" "}
                  </div>
                </section>
                <div className="flow__nav">
                  {" "}
                  <button className="btn btn--outline btn--sm" type="button" data-back="" hidden>
                    Back
                  </button>{" "}
                  <button className="btn btn--primary" type="button" data-next="">
                    Continue{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </button>{" "}
                  <button className="btn btn--primary" type="submit" data-submit="" hidden>
                    Request a quote{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </button>{" "}
                </div>
              </form>
              {/* Confirmation (prototype) */}
              <div className="flow__panel flow__confirm" data-intake-confirm="" hidden>
                <p className="eyebrow">Request received – prototype</p>
                <h2 tabIndex={-1}>Thank you. Your project summary is ready.</h2>
                <p>Your reference:</p>
                <p>
                  <span className="reference" data-ref="">
                    ADDA-000000-XXXX
                  </span>
                </p>
                <p className="notice">
                  <svg aria-hidden="true">
                    <use href="#i-info" />
                  </svg>
                  Website prototype: nothing has been sent. On the live site this creates your project enquiry, sends an
                  acknowledgement and notifies the ADDA team.
                </p>
                <div className="btn-row">
                  {" "}
                  <a className="btn btn--primary" href="/nomics/" data-nomics-link="">
                    Continue to ADDA-NOMICS{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                  <button className="btn btn--outline" type="button" data-restart="">
                    Start another project
                  </button>{" "}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
