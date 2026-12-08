import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "Privacy policy (draft outline) | ADDA",
  description: "Draft outline of the ADDA website privacy policy. Final wording to be supplied and approved by ADDA.",
  robots: {
    index: false,
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        <section className="page-hero page-hero--compact theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">Privacy policy</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="eyebrow">Legal</span>
                <span className="page-hero__tagline">Draft outline – not a final policy</span>
              </p>
              <h1 id="page-title">Privacy policy.</h1>
              <p className="template-note">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                <span>
                  <strong>Legal approval required.</strong> This page is a structural outline based on the website
                  brief. It is not ADDA's privacy policy. Final wording must be supplied and approved by ADDA and its
                  legal adviser.
                </span>
              </p>
            </div>
          </div>
        </section>
        <section className="section section--lg theme-light" aria-label="Privacy policy outline">
          <div className="container legal__grid">
            <nav className="toc" aria-label="On this page">
              <p className="eyebrow">On this page</p>
              <ol>
                {" "}
                <li>
                  <a href="#who">Who we are</a>
                </li>{" "}
                <li>
                  <a href="#collect">Information collected on this website</a>
                </li>{" "}
                <li>
                  <a href="#use">How the information is used</a>
                </li>{" "}
                <li>
                  <a href="#files">Uploaded files</a>
                </li>{" "}
                <li>
                  <a href="#analytics">Analytics</a>
                </li>{" "}
                <li>
                  <a href="#retention">Retention</a>
                </li>{" "}
                <li>
                  <a href="#rights">Your rights</a>
                </li>{" "}
                <li>
                  <a href="#security">Security</a>
                </li>{" "}
                <li>
                  <a href="#contact">Contact</a>
                </li>{" "}
              </ol>
            </nav>
            <div className="prose">
              <h2 id="who">Who we are</h2>
              <p>This website is operated by ADDA Timber Engineering.</p>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Registered company name, number, address and data controller
                details.
              </p>
              <h2 id="collect">Information collected on this website</h2>
              <p>The website's forms are designed to collect the following:</p>
              <ul>
                {" "}
                <li>
                  <strong>Enquiries (ADDA-ASK):</strong> name, email, optional phone and company, audience, project
                  county, units, project stage, target date, message and optional PDF plans.
                </li>{" "}
                <li>
                  <strong>Project intake (ADDA-BUILD):</strong> audience, project type, starting point, optional PDF
                  plans, site county, units, target date, requirements and contact details.
                </li>{" "}
                <li>
                  <strong>Registration (ADDA-ME):</strong> name, email, audience and optional company.
                </li>{" "}
                <li>
                  <strong>Newsletter (ADDA-NOW):</strong> email address with marketing consent.
                </li>{" "}
              </ul>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Approved legal description of the data collected, lawful bases
                and processors (e.g. CRM, email and hosting providers).
              </p>
              <h2 id="use">How the information is used</h2>
              <p>
                To respond to enquiries, register projects and send acknowledgements. Marketing communications are sent
                only with separate, optional consent – never as a condition of an enquiry or registration.
              </p>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Approved wording on purposes and lawful bases.
              </p>
              <h2 id="files">Uploaded files</h2>
              <p>
                Drawings and plans uploaded through the website are to be held in private storage with access limited to
                authorised staff.
              </p>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Storage location, access and retention of uploaded files.
              </p>
              <h2 id="analytics">Analytics</h2>
              <p>
                Website analytics are to measure journeys such as enquiries and calculator use. Personal data and
                drawings are never sent to analytics tools.
              </p>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Analytics provider and settings. See also the{" "}
                <a href="/cookies/" style={{ textDecoration: "underline" }}>
                  cookie policy
                </a>
                .
              </p>
              <h2 id="retention">Retention</h2>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Retention periods for enquiries, registrations, uploaded files
                and marketing preferences.
              </p>
              <h2 id="rights">Your rights</h2>
              <p>
                The live platform is to include a GDPR rights workflow, including requests for access and account
                deletion.
              </p>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Approved description of data-subject rights and how to exercise
                them.
              </p>
              <h2 id="security">Security</h2>
              <p>
                Requirements for the live platform include HTTPS, secure uploads with file checks, private storage,
                least-privilege access, secure sessions, audit logs and backups.
              </p>
              <h2 id="contact">Contact</h2>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Privacy contact details.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
