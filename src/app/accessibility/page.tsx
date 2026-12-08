import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "Accessibility statement (draft) | ADDA",
  description: "Draft accessibility statement for the ADDA website. Target: WCAG 2.2 AA.",
  robots: {
    index: false,
  },
};

export default function AccessibilityPage() {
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
                  <li aria-current="page">Accessibility</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className="eyebrow">Legal</span>
                <span className="page-hero__tagline">Draft – conformance not yet formally assessed</span>
              </p>
              <h1 id="page-title">Accessibility statement.</h1>
              <p className="template-note">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                <span>
                  <strong>Approval required.</strong> This draft describes the accessibility work in the website
                  prototype. Final wording and a formal conformance assessment are required before publication.
                </span>
              </p>
            </div>
          </div>
        </section>
        <section className="section section--lg theme-light" aria-label="Accessibility statement">
          <div className="container legal__grid">
            <nav className="toc" aria-label="On this page">
              <p className="eyebrow">On this page</p>
              <ol>
                {" "}
                <li>
                  <a href="#target">Our target</a>
                </li>{" "}
                <li>
                  <a href="#built-in">What is built in</a>
                </li>{" "}
                <li>
                  <a href="#limitations">Known limitations</a>
                </li>{" "}
                <li>
                  <a href="#feedback">Feedback</a>
                </li>{" "}
              </ol>
            </nav>
            <div className="prose">
              <h2 id="target">Our target</h2>
              <p>The ADDA website targets the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>
              <h2 id="built-in">What is built in</h2>
              <ul>
                {" "}
                <li>
                  Full keyboard navigation, a skip link and a visible focus indicator on every interactive element.
                </li>{" "}
                <li>Labelled form fields, inline error messages and an error summary that links to each field.</li>{" "}
                <li>
                  Colour combinations checked against WCAG contrast ratios; white text on pink used only at large sizes.
                </li>{" "}
                <li>Text alternatives for images; concept images are identified as such.</li>{" "}
                <li>Motion reduced when your device asks for reduced motion; content is visible without JavaScript.</li>{" "}
                <li>Layouts that adapt from mobile to large screens without horizontal scrolling.</li>{" "}
              </ul>
              <h2 id="limitations">Known limitations</h2>
              <ul>
                {" "}
                <li>A formal WCAG 2.2 AA audit has not yet been carried out.</li>{" "}
                <li>
                  The accessibility of downloadable documents (datasheets, certificates) will be confirmed when they are
                  published.
                </li>{" "}
              </ul>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Results of the formal accessibility audit and the approved
                statement wording.
              </p>
              <h2 id="feedback">Feedback</h2>
              <p>
                If you find something difficult to use, please tell us through{" "}
                <a href="/ask/?enquiry=general" style={{ textDecoration: "underline" }}>
                  ADDA-ASK
                </a>
                .
              </p>
              <p className="legal-required">
                <strong>[CLIENT INPUT REQUIRED]</strong> Accessibility contact details and response time.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
