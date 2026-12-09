import type { Metadata } from "next";
import Styles from "@/components/Styles";
import { CONTACT } from "@/data/company";

export const metadata: Metadata = {
  title: "Accessibility statement | ADDA",
  description:
    "ADDA is committed to an accessible website. Our target is WCAG 2.2 level AA. Read what is built in, known limitations and how to contact us.",
};

const SECTIONS: [string, string][] = [
  ["commitment", "Our commitment"],
  ["target", "Our target"],
  ["built-in", "What is built in"],
  ["limitations", "Known limitations"],
  ["feedback", "Feedback and contact"],
  ["enforcement", "Enforcement"],
];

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
                <span className="page-hero__tagline">Last updated: December 2026</span>
              </p>
              <h1 id="page-title">Accessibility statement.</h1>
              <p>
                We want everyone to be able to use this website, whatever device, ability or assistive technology they
                use.
              </p>
            </div>
          </div>
        </section>
        <section className="section section--lg theme-light" aria-label="Accessibility statement">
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
              <h2 id="commitment">Our commitment</h2>
              <p>
                {CONTACT.legalName} is committed to making this website accessible in line with the European
                Accessibility Act and Irish accessibility requirements. We review the site as it changes and fix
                problems as we find them.
              </p>

              <h2 id="target">Our target</h2>
              <p>
                The ADDA website targets the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. We believe it
                meets or comes close to this standard, based on our own testing. It has not yet been through an
                independent formal audit.
              </p>

              <h2 id="built-in">What is built in</h2>
              <ul>
                <li>Full keyboard navigation, a skip link and a visible focus indicator on every interactive element.</li>
                <li>Labelled form fields, inline error messages and an error summary that links to each field.</li>
                <li>
                  Colour combinations checked against WCAG contrast ratios; white text on pink used only at large sizes.
                </li>
                <li>Text alternatives for images; concept images are identified as such.</li>
                <li>Motion reduced when your device asks for reduced motion; content is visible without JavaScript.</li>
                <li>Layouts that adapt from mobile to large screens without horizontal scrolling.</li>
                <li>Headings, landmarks and lists used so screen readers can navigate the page structure.</li>
                <li>Text that can be enlarged to 200% without loss of content or function.</li>
              </ul>

              <h2 id="limitations">Known limitations</h2>
              <ul>
                <li>A formal, independent WCAG 2.2 AA audit has not yet been carried out; we plan one after launch.</li>
                <li>
                  Some downloadable documents, such as datasheets and certificates, may not be fully accessible. We will
                  check each before publication, and can provide another format on request.
                </li>
                <li>
                  Third-party content, such as maps and social media, is outside our control and may not meet the same
                  standard.
                </li>
              </ul>

              <h2 id="feedback">Feedback and contact</h2>
              <p>
                If you find something difficult to use, or need information in another format, please tell us. Email{" "}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, phone {CONTACT.phones[0].name} on{" "}
                <a href={`tel:${CONTACT.phones[0].tel}`}>{CONTACT.phones[0].display}</a>, or use{" "}
                <a href="/ask/?enquiry=general" style={{ textDecoration: "underline" }}>
                  ADDA-ASK
                </a>
                . We aim to reply within 5 working days and to resolve accessibility problems as quickly as we can.
              </p>

              <h2 id="enforcement">Enforcement</h2>
              <p>
                If you are not satisfied with our response, you can contact the National Disability Authority or the
                Irish Human Rights and Equality Commission.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
