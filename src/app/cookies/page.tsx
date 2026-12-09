import type { Metadata } from "next";
import Styles from "@/components/Styles";
import { CONTACT } from "@/data/company";

export const metadata: Metadata = {
  title: "Cookie policy | ADDA",
  description: "How the ADDA website uses cookies and similar technologies, and how to manage your choices.",
};

const SECTIONS: [string, string][] = [
  ["what", "What cookies are"],
  ["status", "How we use them"],
  ["consent", "Consent"],
  ["list", "Cookies used"],
  ["embeds", "Embedded content"],
  ["manage", "Managing your choices"],
];

export default function CookiesPage() {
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
                  <li aria-current="page">Cookie policy</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="eyebrow">Legal</span>
                <span className="page-hero__tagline">Last updated: December 2026</span>
              </p>
              <h1 id="page-title">Cookie policy.</h1>
              <p>
                We keep cookies to a minimum. Only the ones the site needs to work are set by default; everything else
                needs your say-so first.
              </p>
            </div>
          </div>
        </section>
        <section className="section section--lg theme-light" aria-label="Cookie policy">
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
              <h2 id="what">What cookies are</h2>
              <p>
                Cookies are small text files stored on your device when you visit a website. Similar technologies, such
                as local storage, work in the same way. They help a site function, remember your choices and, where you
                agree, measure how it is used.
              </p>

              <h2 id="status">How we use them</h2>
              <p>
                This website is operated by {CONTACT.legalName}. It does not use advertising or cross-site tracking
                cookies, and it does not sell data gathered through cookies. We use two categories:
              </p>
              <ul>
                <li>
                  <strong>Strictly necessary:</strong> needed for security, form submission and to remember your cookie
                  choice. These do not need consent.
                </li>
                <li>
                  <strong>Analytics (optional):</strong> help us understand which pages and tools are useful, such as
                  enquiry journeys and calculator use. These are set only if you accept them.
                </li>
              </ul>

              <h2 id="consent">Consent</h2>
              <p>
                Non-essential cookies are used only with your consent, given through the cookie banner. You can accept
                or reject analytics with equal ease, and the site works fully either way. Your choice is stored for up
                to 12 months, after which we will ask again. Consent follows the ePrivacy Regulations and GDPR, with
                lawful basis explained in our{" "}
                <a href="/privacy/" style={{ textDecoration: "underline" }}>
                  privacy policy
                </a>
                .
              </p>

              <h2 id="list">Cookies used</h2>
              <div style={{ overflowX: "auto" }}>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Category</th>
                      <th scope="col">Purpose</th>
                      <th scope="col">Duration</th>
                      <th scope="col">Consent needed</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Strictly necessary</td>
                      <td>Remembers your cookie choice; keeps forms and navigation working securely.</td>
                      <td>Session to 12 months</td>
                      <td>No</td>
                    </tr>
                    <tr>
                      <td>Analytics</td>
                      <td>Anonymised measurement of page views, enquiries and calculator use.</td>
                      <td>Up to 13 months</td>
                      <td>Yes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Personal data and uploaded drawings are never sent to analytics tools. If this list changes, for example
                when a new tool is added, we will update it here before the cookie is used.
              </p>

              <h2 id="embeds">Embedded content</h2>
              <p>
                Social media content and maps are shown as static previews that link to the provider. No tracking
                embeds are loaded without your consent. If you follow a link to a third-party site, its own cookie
                policy applies.
              </p>

              <h2 id="manage">Managing your choices</h2>
              <p>
                You can change or withdraw consent at any time by using the cookie settings link in the site footer,
                which reopens the consent banner. You can also delete or block cookies in your browser settings;
                blocking necessary cookies may stop some features, such as forms, from working.
              </p>
              <p>
                Questions? Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. See also the{" "}
                <a href="/privacy/" style={{ textDecoration: "underline" }}>
                  privacy policy
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
