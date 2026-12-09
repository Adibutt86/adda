import type { Metadata } from "next";
import Styles from "@/components/Styles";
import { CONTACT } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy policy | ADDA",
  description:
    "How ADDA Build Limited collects, uses, stores and protects personal data on this website, and the rights you have under data protection law.",
};

const SECTIONS: [string, string][] = [
  ["who", "Who we are"],
  ["collect", "Information we collect"],
  ["use", "How we use it and our lawful bases"],
  ["sharing", "Who we share it with"],
  ["files", "Uploaded files"],
  ["analytics", "Analytics"],
  ["retention", "How long we keep it"],
  ["rights", "Your rights"],
  ["security", "Security"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact"],
];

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
                <span className="page-hero__tagline">Last updated: December 2026</span>
              </p>
              <h1 id="page-title">Privacy policy.</h1>
              <p>
                We only collect the personal data we need to answer your questions and run your project, and we keep it
                safe. This policy explains what we collect, why, and the choices you have.
              </p>
            </div>
          </div>
        </section>
        <section className="section section--lg theme-light" aria-label="Privacy policy">
          <div className="container legal__grid">
            <nav className="toc" aria-label="On this page">
              <p className="eyebrow">On this page</p>
              <ol>
                {SECTIONS.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`}>{label}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="prose">
              <h2 id="who">Who we are</h2>
              <p>
                This website is operated by {CONTACT.legalName}, trading as ADDA Timber Engineering ("ADDA", "we",
                "us"). We are the data controller for personal data collected through this website.
              </p>
              <p>
                Registered address: {CONTACT.addressLines.join(", ")}, Ireland.
                <br />
                Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </p>

              <h2 id="collect">Information we collect</h2>
              <p>We collect only the information you choose to give us through the website's forms:</p>
              <ul>
                <li>
                  <strong>Enquiries (ADDA-ASK):</strong> name, email, optional phone and company, audience, project
                  county, number of units, project stage, target date, your message and optional PDF plans.
                </li>
                <li>
                  <strong>Project intake (ADDA-BUILD):</strong> audience, project type, starting point, optional PDF
                  plans, site county, units, target date, requirements and contact details.
                </li>
                <li>
                  <strong>Registration (ADDA-ME):</strong> name, email, audience and optional company.
                </li>
                <li>
                  <strong>Newsletter (ADDA-NOW):</strong> email address, with your marketing consent.
                </li>
              </ul>
              <p>
                We also receive basic technical data when you visit, such as your IP address, browser type and the pages
                you view. This is handled by our hosting provider for security and reliability, and by analytics only
                if you agree (see <a href="#analytics">Analytics</a>). We do not knowingly collect special-category
                data, and we do not collect data from children.
              </p>

              <h2 id="use">How we use it and our lawful bases</h2>
              <p>We use your information only for the purposes below, each relying on a lawful basis under the GDPR.</p>
              <ul>
                <li>
                  <strong>Responding to enquiries and registrations:</strong> answering your questions, preparing quotes
                  and acknowledging submissions. Lawful basis: taking steps at your request before entering into a
                  contract, and our legitimate interest in running our business.
                </li>
                <li>
                  <strong>Delivering a project:</strong> assessing plans, designing and supplying timber frame, roof
                  trusses and floor systems, and keeping project records. Lawful basis: performance of a contract.
                </li>
                <li>
                  <strong>Newsletter and marketing:</strong> sending news and updates. Lawful basis: your consent, which
                  is separate, optional and never a condition of an enquiry. You can withdraw it at any time using the
                  unsubscribe link or by contacting us.
                </li>
                <li>
                  <strong>Website security and improvement:</strong> preventing abuse and understanding how the site is
                  used. Lawful basis: legitimate interest, or consent where cookies are involved.
                </li>
                <li>
                  <strong>Legal obligations:</strong> keeping records we are required by law to hold, such as accounting
                  and building-regulation records. Lawful basis: legal obligation.
                </li>
              </ul>
              <p>We do not sell your personal data and we do not use it for automated decision-making.</p>

              <h2 id="sharing">Who we share it with</h2>
              <p>
                We share data only with service providers that help us run the website and our business, under written
                agreements that require them to protect it. These include website hosting, email and CRM or enquiry
                management, file storage and analytics providers. We may also disclose data where required by law or to
                protect our legal rights. Where a provider is outside the European Economic Area, we rely on adequacy
                decisions or standard contractual clauses to protect your data.
              </p>

              <h2 id="files">Uploaded files</h2>
              <p>
                Drawings and plans uploaded through the website are held in private storage. Access is limited to
                authorised ADDA staff who need them to respond to your enquiry or deliver your project. Files are
                checked on upload, never published and never sent to analytics tools. Please do not upload anything
                other than project plans.
              </p>

              <h2 id="analytics">Analytics</h2>
              <p>
                With your consent, we use analytics to measure journeys such as enquiries and calculator use, so we can
                improve the site. Personal data and uploaded drawings are never sent to analytics tools. If you decline,
                no analytics cookies are set. See our{" "}
                <a href="/cookies/" style={{ textDecoration: "underline" }}>
                  cookie policy
                </a>{" "}
                for details.
              </p>

              <h2 id="retention">How long we keep it</h2>
              <ul>
                <li>
                  <strong>Enquiries that do not proceed:</strong> up to 24 months after our last contact.
                </li>
                <li>
                  <strong>Project records and uploaded files:</strong> for the life of the project and then up to 7
                  years, to meet contractual, tax and building-regulation obligations.
                </li>
                <li>
                  <strong>Registrations:</strong> until you ask us to delete your account, or after 24 months of
                  inactivity.
                </li>
                <li>
                  <strong>Newsletter subscriptions:</strong> until you unsubscribe. We then keep a minimal suppression
                  record so we do not email you again.
                </li>
              </ul>
              <p>When data is no longer needed it is deleted or anonymised.</p>

              <h2 id="rights">Your rights</h2>
              <p>Under data protection law you have the right to:</p>
              <ul>
                <li>access the personal data we hold about you;</li>
                <li>have inaccurate data corrected;</li>
                <li>have your data erased, in certain circumstances;</li>
                <li>restrict or object to our processing;</li>
                <li>receive your data in a portable format;</li>
                <li>withdraw consent at any time, without affecting earlier processing.</li>
              </ul>
              <p>
                To exercise a right, email{" "}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. We may ask you to confirm your identity and will
                reply within one month. You also have the right to complain to the Data Protection Commission (Ireland)
                at{" "}
                <a href="https://www.dataprotection.ie" style={{ textDecoration: "underline" }}>
                  www.dataprotection.ie
                </a>
                , though we would appreciate the chance to resolve your concern first.
              </p>

              <h2 id="security">Security</h2>
              <p>
                We protect personal data with HTTPS encryption, secure uploads with file checks, private storage,
                least-privilege access, secure sessions, audit logs and backups. No system is completely secure, but we
                review these measures and act promptly on any incident, notifying you and the regulator where required.
              </p>

              <h2 id="changes">Changes to this policy</h2>
              <p>
                We may update this policy from time to time. The date at the top shows when it was last changed.
                Significant changes will be highlighted on this page.
              </p>

              <h2 id="contact">Contact</h2>
              <p>
                Questions about this policy or your data: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, or
                write to {CONTACT.legalName}, {CONTACT.addressLines.join(", ")}, Ireland.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
