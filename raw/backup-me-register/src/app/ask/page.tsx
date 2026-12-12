import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA-ASK – Let's build something together | ADDA",
  description:
    "Have a project in mind? Speak to our team about your development, architectural specification or future home. Tell us what you need and we will help you identify the next step.",
};

export default function AskPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        {/* SECTION HERO ======================================================= */}
        <section className="page-hero theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            Ask
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">ADDA-ASK</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="sb sb--pink">ADDA-ASK</span>
                <span className="page-hero__tagline">Advice, FAQs, consultations, visits and contact.</span>
              </p>
              <h1 id="page-title">Let's build something together.</h1>
              <p className="lead">
                Have a project in mind? Speak to our team about your development, architectural specification or future
                home. Tell us what you need and we will help you identify the next step.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="#enquiry">
                  Request a consultation{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="#visit">
                  Request a visit
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="How we can help">
                {" "}
                <li>Consultation</li>
                <li>Quote</li>
                <li>Technical</li>
                <li>Visit</li>{" "}
              </ul>{" "}
              <a className="link-arrow" href="#faq">
                FAQ{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* ENQUIRY ============================================================ */}
        <section className="section section--lg theme-dark" id="enquiry" aria-labelledby="enquiry-title">
          <div className="container flow">
            <aside className="flow__preview" aria-labelledby="next-title">
              <p className="eyebrow eyebrow--ruled">Request a consultation</p>
              <h2 id="enquiry-title">Tell us about your project.</h2>
              <p>
                Developer, architect or homeowner – tell us what you need and the right person will help you identify
                the next step.
              </p>
              <p className="eyebrow" id="next-title">
                What happens next (live site)
              </p>
              <ol className="qual-steps" role="list">
                {" "}
                <li>Your enquiry is confirmed with a reference</li> <li>You receive an acknowledgement email</li>{" "}
                <li>The right team member responds</li>{" "}
              </ol>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                Website prototype: enquiries are not sent or delivered yet. CRM and email integration is pending.
              </p>{" "}
              <span className="pending-tag">
                Backend required – CRM, email notifications, file storage, spam protection
              </span>{" "}
            </aside>
            <div>
              <form
                className="flow__panel form-grid"
                data-proto-form=""
                data-success="enquiry-success"
                noValidate
                aria-labelledby="form-title"
              >
                <h2 id="form-title" className="visually-hidden">
                  Enquiry form
                </h2>
                <div className="error-summary" data-error-summary="" role="alert" hidden />
                <div className="field">
                  {" "}
                  <label className="field__label" htmlFor="enquiry-type">
                    What can we help with? <span className="text-muted">(required)</span>
                  </label>{" "}
                  <select
                    className="select"
                    id="enquiry-type"
                    name="enquiry"
                    required
                    data-message="Choose what we can help with."
                    data-prefill-param="enquiry"
                  >
                    <option value="">Select an enquiry type</option>
                    <option value="consultation">Project consultation</option>
                    <option value="quote">Formal quote</option>
                    <option value="specification">Specification discussion</option>
                    <option value="technical">Technical information</option>
                    <option value="visit">Factory or ADDA-ICE visit</option>
                    <option value="general">General enquiry</option>
                  </select>{" "}
                  <p className="field__error" data-error-for="enquiry" />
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
                        <span>Plan a housing development.</span>
                      </span>
                    </label>{" "}
                    <label className="choice-card">
                      <input type="radio" name="audience" value="architect" required data-prefill-param="audience" />
                      <span className="choice-card__body">
                        <strong>Architect</strong>
                        <span>Engineered timber systems.</span>
                      </span>
                    </label>{" "}
                    <label className="choice-card">
                      <input type="radio" name="audience" value="homeowner" required data-prefill-param="audience" />
                      <span className="choice-card__body">
                        <strong>Homeowner</strong>
                        <span>Your future home.</span>
                      </span>
                    </label>{" "}
                  </div>
                  <p className="field__error" data-error-for="audience" />
                </fieldset>
                <p className="form-section-title">Your details</p>
                <div className="form-grid form-grid--2">
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="ask-name">
                      Name <span className="text-muted">(required)</span>
                    </label>{" "}
                    <input
                      className="input"
                      id="ask-name"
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
                    <label className="field__label" htmlFor="ask-email">
                      Email <span className="text-muted">(required)</span>
                    </label>{" "}
                    <input
                      className="input"
                      id="ask-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      data-message="Enter your email address."
                    />{" "}
                    <p className="field__error" data-error-for="email" />
                  </div>
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="ask-phone">
                      Phone <span className="optional">(optional)</span>
                    </label>{" "}
                    <input className="input" id="ask-phone" name="phone" type="tel" autoComplete="tel" />{" "}
                  </div>
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="ask-company">
                      Company <span className="optional">(optional)</span>
                    </label>{" "}
                    <input
                      className="input"
                      id="ask-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                    />{" "}
                  </div>
                </div>
                <p className="form-section-title">Your project</p>
                <div className="form-grid form-grid--2">
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="ask-county">
                      Project county <span className="optional">(optional)</span>
                    </label>{" "}
                    <select className="select" id="ask-county" name="county">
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
                  </div>
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="ask-units">
                      Number of units <span className="optional">(optional)</span>
                    </label>{" "}
                    <input
                      className="input"
                      id="ask-units"
                      name="units"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      data-type="int"
                      placeholder="e.g. 1"
                    />{" "}
                    <p className="field__error" data-error-for="units" />
                  </div>
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="ask-stage">
                      Project stage <span className="optional">(optional)</span>
                    </label>{" "}
                    <select className="select" id="ask-stage" name="stage">
                      <option value="">Select a stage</option>
                      <option value="idea">Early idea</option>
                      <option value="design">Design in progress</option>
                      <option value="planning">Planning</option>
                      <option value="ready">Ready to build</option>
                    </select>{" "}
                    <span className="field__hint">Stages to be confirmed by ADDA.</span>{" "}
                  </div>
                  <div className="field">
                    {" "}
                    <label className="field__label" htmlFor="ask-date">
                      Target date <span className="optional">(optional)</span>
                    </label>{" "}
                    <input className="input" id="ask-date" name="targetDate" type="month" />{" "}
                  </div>
                  <div className="field span-2">
                    {" "}
                    <label className="field__label" htmlFor="ask-message">
                      Message <span className="text-muted">(required)</span>
                    </label>{" "}
                    <textarea
                      className="textarea"
                      id="ask-message"
                      name="message"
                      required
                      data-message="Tell us a little about your enquiry."
                      placeholder="Tell us what you need – your site, design, specification or questions."
                    />{" "}
                    <p className="field__error" data-error-for="message" />
                  </div>
                  <div className="field span-2">
                    {" "}
                    <span className="field__label" id="ask-plans-label">
                      Plans <span className="optional">(optional)</span>
                    </span>{" "}
                    <div className="file-drop">
                      {" "}
                      <input
                        type="file"
                        id="ask-plans"
                        name="plans"
                        accept="application/pdf,.pdf"
                        multiple
                        data-file-list="ask-file-list"
                        aria-labelledby="ask-plans-label"
                        aria-describedby="ask-plans-hint"
                      />{" "}
                      <p className="file-drop__text">
                        <strong>Choose PDF files</strong> or drag them here
                      </p>
                      <p className="field__hint" id="ask-plans-hint">
                        PDF only · maximum file size to be confirmed. Prototype: files are listed, not uploaded.
                      </p>
                    </div>
                    <ul className="file-list" role="list" id="ask-file-list" />
                    <p className="field__error" data-error-for="plans" />
                  </div>
                </div>
                <p className="notice">
                  <svg aria-hidden="true">
                    <use href="#i-info" />
                  </svg>
                  <span>
                    We use your details to respond to this enquiry. See our{" "}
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
                <div className="btn-row">
                  {" "}
                  <button className="btn btn--primary" type="submit">
                    Request a consultation{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </button>{" "}
                </div>
              </form>
              {/* Prototype confirmation */}
              <div className="flow__panel flow__confirm" id="enquiry-success" hidden>
                <p className="eyebrow">Enquiry ready – prototype</p>
                <h2 tabIndex={-1}>Thank you. Here is your enquiry summary.</h2>
                <p>
                  Reference:{" "}
                  <span className="reference" data-ref="">
                    ADDA-000000-XXXX
                  </span>
                </p>
                <dl className="summary-list">
                  <div>
                    <dt>Enquiry</dt>
                    <dd data-echo="enquiry" />
                  </div>
                  <div>
                    <dt>I am a</dt>
                    <dd data-echo="audience" />
                  </div>
                  <div>
                    <dt>Name</dt>
                    <dd data-echo="name" />
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd data-echo="email" />
                  </div>
                  <div>
                    <dt>County</dt>
                    <dd data-echo="county" />
                  </div>
                  <div>
                    <dt>Units</dt>
                    <dd data-echo="units" />
                  </div>
                  <div>
                    <dt>Stage</dt>
                    <dd data-echo="stage" />
                  </div>
                  <div>
                    <dt>Target date</dt>
                    <dd data-echo="targetDate" />
                  </div>
                  <div>
                    <dt>Plans</dt>
                    <dd data-echo="plans" />
                  </div>
                </dl>
                <p className="notice">
                  <svg aria-hidden="true">
                    <use href="#i-info" />
                  </svg>
                  Website prototype: this enquiry has not been sent or delivered. On the live site it creates your
                  enquiry, sends an acknowledgement and notifies the ADDA team.
                </p>
                <div className="btn-row">
                  {" "}
                  <button className="btn btn--outline btn--sm" type="button" data-proto-back="">
                    Edit enquiry
                  </button>{" "}
                  <button className="btn btn--outline btn--sm" type="button" data-proto-reset="">
                    Start a new enquiry
                  </button>{" "}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* VISIT ============================================================== */}
        <section className="section section--lg ice theme-dark" id="visit" aria-labelledby="visit-title">
          <div className="container ice__grid">
            <div className="ice__mosaic">
              <figure className="media ice__img ice__img--a">
                {" "}
                <img
                  src="/assets/img/concept/concept-wall-panels-factory.webp"
                  width="1492"
                  height="274"
                  loading="lazy"
                  decoding="async"
                  alt="Concept image (not an ADDA facility): timber-frame wall panels in a manufacturing hall"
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
            </div>
            <div className="ice__content">
              <p className="eyebrow eyebrow--pink eyebrow--ruled">Factory visit request</p>
              <h2 id="visit-title">See how it is made.</h2>
              <p>
                Request a visit for developer visits, architectural workshops or demonstrations. Choose{" "}
                <strong>Factory or ADDA-ICE visit</strong> in the enquiry form and tell us what you would like to see.
              </p>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                The proposed ADDA-ICE centre is a future plan. Current visit availability will be confirmed by the ADDA
                team.
              </p>{" "}
              <span className="pending-tag">Visit availability and location – client input required</span>{" "}
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/ask/?enquiry=visit#enquiry">
                  Request a visit{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="/ice/">
                  About ADDA-ICE
                </a>{" "}
              </div>
            </div>
          </div>
        </section>
        {/* FAQ ================================================================ */}
        <section className="section section--lg theme-light" id="faq" aria-labelledby="faq-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">FAQ</p>
              <h2 id="faq-title">Before you get in touch.</h2>
              <p className="lead">Quick answers about enquiries, plans, estimates and your data.</p>{" "}
              <span className="pending-tag">Further FAQs – client input required</span>{" "}
            </div>
            <div className="accordion">
              <details>
                <summary>What happens after I send an enquiry?</summary>
                <div className="accordion__body">
                  <p>
                    On the live site you receive a confirmation with a reference and an acknowledgement email, and the
                    right member of the ADDA team is notified. Enquiries are not sent from this website prototype.
                  </p>
                </div>
              </details>
              <details>
                <summary>Can I send my drawings?</summary>
                <div className="accordion__body">
                  <p>
                    Yes – you can add PDF plans to your enquiry, or upload them as part of your project in{" "}
                    <a className="link-arrow" href="/build/start/?route=upload">
                      ADDA-BUILD
                    </a>
                    . Files are stored privately on the live site.
                  </p>
                </div>
              </details>
              <details>
                <summary>Is the ADDA-NOMICS estimate a quote?</summary>
                <div className="accordion__body">
                  <p>
                    No. ADDA-NOMICS results are indicative and illustrative, with no guaranteed savings. A formal quote
                    follows engineering review – choose <strong>Formal quote</strong> above to request one.
                  </p>
                </div>
              </details>
              <details>
                <summary>Do I need an account?</summary>
                <div className="accordion__body">
                  <p>
                    No. You can send an enquiry without registering.{" "}
                    <a className="link-arrow" href="/me/">
                      ADDA-ME
                    </a>{" "}
                    will let you keep your project in one place.
                  </p>
                </div>
              </details>
              <details>
                <summary>How is my information used?</summary>
                <div className="accordion__body">
                  <p>
                    Your details are used to respond to your enquiry. Marketing updates are optional and kept separate –
                    you choose them with their own tick box.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        {/* CONTACT & LOCATION (ADDA-LOC) ====================================== */}
        <section className="section section--lg theme-dark" id="contact" aria-labelledby="contact-title">
          <div className="container split">
            <div className="split__text">
              <p className="eyebrow eyebrow--ruled">{"Contact & location"}</p>
              <h2 id="contact-title">Find ADDA.</h2>
              <dl className="contact-list">
                <div>
                  <dt>Company</dt>
                  <dd>ADDA Timber Engineering</dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>
                    <span className="pending-tag">[CLIENT INPUT REQUIRED]</span>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <span className="pending-tag">[CLIENT INPUT REQUIRED]</span>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <span className="pending-tag">[CLIENT INPUT REQUIRED]</span>
                  </dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>
                    <span className="pending-tag">[CLIENT INPUT REQUIRED]</span>
                  </dd>
                </div>
              </dl>
              <ul className="social-list" role="list" aria-label="ADDA on social media">
                {" "}
                <li>
                  <a href="#" data-pending="social" data-label="Instagram" aria-label="ADDA on Instagram">
                    <svg aria-hidden="true">
                      <use href="#i-instagram" />
                    </svg>
                  </a>
                </li>{" "}
                <li>
                  <a href="#" data-pending="social" data-label="LinkedIn" aria-label="ADDA on LinkedIn">
                    <svg aria-hidden="true">
                      <use href="#i-linkedin" />
                    </svg>
                  </a>
                </li>{" "}
                <li>
                  <a href="#" data-pending="social" data-label="YouTube" aria-label="ADDA on YouTube">
                    <svg aria-hidden="true">
                      <use href="#i-youtube" />
                    </svg>
                  </a>
                </li>{" "}
                <li>
                  <a href="#" data-pending="social" data-label="Facebook" aria-label="ADDA on Facebook">
                    <svg aria-hidden="true">
                      <use href="#i-facebook" />
                    </svg>
                  </a>
                </li>{" "}
              </ul>
            </div>
            <figure style={{ margin: "0" }}>
              <div className="img-placeholder map-placeholder">
                <div style={{ display: "grid", gap: "var(--sp-3)", justifyItems: "center" } as React.CSSProperties}>
                  {" "}
                  <svg aria-hidden="true">
                    <use href="#i-layers" />
                  </svg>{" "}
                  <span className="pending-tag">Map location – client input required</span>{" "}
                </div>
              </div>
              <figcaption className="notice" style={{ marginTop: "var(--sp-3)" } as React.CSSProperties}>
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                A static map with a directions link will be shown – no tracking map embed without consent.
              </figcaption>
            </figure>
          </div>
        </section>
        {/* CTA ================================================================ */}
        <section className="cta-band theme-dark" aria-labelledby="cta-title">
          <div className="container cta-band__inner">
            <div>
              <p className="eyebrow">Prefer to start online?</p>
              <h2 id="cta-title" className="cta-band__title">
                {" "}
                <span className="punchline">
                  <span className="nowrap">You: Design it.</span> <span className="nowrap">Cost it.</span>{" "}
                  <span className="punchline__we nowrap">
                    We Build it.
                    <img
                      className="cta-band__smile"
                      src="/assets/img/brand/adda-smile.webp"
                      width="184"
                      height="170"
                      loading="lazy"
                      alt=""
                    />
                  </span>
                </span>{" "}
              </h2>
              <p className="lead">Explore designs and options in ADDA-BUILD, or the economics in ADDA-NOMICS.</p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/build/start/">
                Start building{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href="/nomics/">
                See your savings
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
