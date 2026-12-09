import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { CtaBand, Icon, PageHero, PageStyles } from "@/components/company";
import { CONTACT, MAP_EMBED, MAP_LINK } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us | ADDA",
  description: `Contact ADDA Build Limited, ${CONTACT.addressLines.join(", ")}. Send a message, email ${CONTACT.email} or phone us.`,
};

export default function ContactPage() {
  return (
    <>
      <PageStyles />
      <main id="main">
        <PageHero
          compact
          word="Contact"
          crumbs={[{ label: "Contact Us" }]}
          label="Contact Us"
          tagline="Let's build something together"
          title="Get in touch."
          lead="Have a project in mind? Speak to our team about your development, specification or future home."
        />

        <section className="section section--lg theme-dark" aria-labelledby="details-title">
          <div className="container contact-layout">
            <div className="contact-details">
              <p className="eyebrow eyebrow--pink eyebrow--ruled">Contact details</p>
              <h2 id="details-title">{CONTACT.legalName}</h2>
              <dl className="contact-list">
                <div>
                  <dt>Address</dt>
                  <dd>
                    <address>
                      {CONTACT.addressLines.map((l) => (
                        <span key={l}>
                          {l}
                          <br />
                        </span>
                      ))}
                    </address>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a className="contact-link" href={`mailto:${CONTACT.email}`}>
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
                {CONTACT.phones.map((p) => (
                  <div key={p.name}>
                    <dt>{p.name}</dt>
                    <dd>
                      <a className="contact-link" href={`tel:${p.tel}`}>
                        {p.display}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
              <a className="link-arrow" href={MAP_LINK} target="_blank" rel="noopener noreferrer">
                Open in Google Maps <Icon name="arrow" />
              </a>
            </div>
            <ContactForm />
          </div>
        </section>

        <section className="section theme-dark contact-map-section" aria-labelledby="map-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Find us</p>
                <h2 id="map-title">Aghaclogha, Tydavnet, Co. Monaghan</h2>
              </div>
            </div>
            <div className="contact-map">
              <iframe
                title={`Map showing ${CONTACT.legalName}, ${CONTACT.addressLines.join(", ")}`}
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <CtaBand
          eyebrow="Before you write"
          title="Explore how ADDA builds."
          lead="See our project posts, or read about the benefits of building with ADDA."
          primary={{ label: "Project posts", href: "/projects/" }}
          secondary={{ label: "Benefits of ADDA", href: "/benefits/" }}
        />
      </main>
    </>
  );
}
