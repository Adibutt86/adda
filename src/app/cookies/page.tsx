import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "Cookie policy (draft outline) | ADDA",
  description: "Draft outline of the ADDA website cookie policy. Final wording to be supplied and approved by ADDA.",
  robots: {
    index: false,
  },
};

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
                <span className="page-hero__tagline">Draft outline – not a final policy</span>
              </p>
              <h1 id="page-title">Cookie policy.</h1>
              <p className="template-note">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                <span>
                  <strong>Legal approval required.</strong> This page is a structural outline based on the website
                  brief. Final wording must be supplied and approved by ADDA and its legal adviser.
                </span>
              </p>
            </div>
          </div>
        </section>
        <section className="section section--lg theme-light" aria-label="Cookie policy outline">
          <div className="container legal__grid">
            <nav className="toc" aria-label="On this page">
              <p className="eyebrow">On this page</p>
              <ol>
                {" "}
                <li>
                  <a href="#status">Current status</a>
                </li>{" "}
                <li>
                  <a href="#consent">Consent</a>
                </li>{" "}
                <li>
                  <a href="#list">Cookies used</a>
                </li>{" "}
                <li>
                  <a href="#embeds">Embedded content</a>
                </li>{" "}
                <li>
                  <a href="#manage">Managing your choices</a>
                </li>{" "}
              </ol>
            </nav>
            <div className="prose">
              <h2 id="status">Current status</h2>
              <p>
                This website prototype does not set cookies or use browser storage, and loads no third-party resources.
              </p>
              <h2 id="consent">Consent</h2>
              <p>
                Non-essential cookies – for example analytics – will be used only with your consent, through a consent
                management tool.
              </p>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Consent management platform and approved consent wording.
              </p>
              <h2 id="list">Cookies used</h2>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Final list of cookies (name, provider, purpose, duration,
                category) once analytics and other tools are chosen.
              </p>
              <h2 id="embeds">Embedded content</h2>
              <p>
                Social media content and maps are shown as static previews that link to the provider. No tracking embeds
                are loaded without consent.
              </p>
              <h2 id="manage">Managing your choices</h2>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> How visitors change or withdraw consent (link to the consent
                tool).
              </p>
              <p>
                See also the{" "}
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
