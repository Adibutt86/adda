import type { Metadata } from "next";
import Pic from "@/components/Pic";
import { CtaBand, Icon, PageHero, PageStyles } from "@/components/company";
import { CONTACT, img } from "@/data/company";

export const metadata: Metadata = {
  title: "Team | ADDA",
  description: "The people behind ADDA, and who to call about your project.",
};

function Avatar() {
  return (
    <span className="person-card__photo" aria-hidden="true">
      <svg viewBox="0 0 120 150" focusable="false">
        <circle cx="60" cy="52" r="26" />
        <path d="M10 150c0-34 22-56 50-56s50 22 50 56z" />
      </svg>
    </span>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageStyles />
      <main id="main">
        <PageHero
          compact
          word="Team"
          crumbs={[{ label: "About Us", href: "/about/" }, { label: "Team" }]}
          label="Team"
          tagline="The people behind ADDA"
          title="Design together, from the first sketch."
          lead="ADDA brings architects, developers and timber frame makers around the table from the first sketch."
        />

        <section className="section section--lg theme-dark team-intro" aria-labelledby="people-title">
          <div className="container split split--wide-left team-intro__grid">
            <figure className="about-figure about-figure--portrait team-intro__figure">
              <Pic image={img("team-group")} sizes="(min-width: 1000px) 40vw, 100vw" eager />
            </figure>
            <div className="split__text team-intro__text">
              <p className="eyebrow eyebrow--pink eyebrow--ruled">Our people</p>
              <h2 id="people-title">From the workshop to the site.</h2>
              <p className="lead">ADDA&rsquo;s work runs from the factory floor to the crane lift on site.</p>
              <blockquote className="team-intro__quote">
                Our values start with listening: to the architect&rsquo;s vision, to the developer&rsquo;s goals and to
                the needs of the people who will live in each home.
              </blockquote>
              <p className="team-intro__note">
                <Icon name="info" />
                <span>The quickest way to reach us is by phone or email.</span>
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#talk-title">
                  Call the team <Icon name="arrow" />
                </a>
                <a className="btn btn--outline" href="/about/#values">
                  Our values
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--lg theme-silver" aria-labelledby="talk-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow">Meet the team</p>
                <h2 id="talk-title">Call Adrian or Damien.</h2>
                <p className="lead">Speak to us directly about your development, specification or future home.</p>
              </div>
            </div>
            <ul className="person-grid" role="list">
              {CONTACT.phones.map((p) => (
                <li className="person-card" key={p.name}>
                  <Avatar />
                  <div className="person-card__body">
                    <h3>{p.name}</h3>
                    <a className="person-card__link" href={`tel:${p.tel}`}>
                      {p.display}
                    </a>
                    <div className="person-card__actions">
                      <a className="btn btn--primary btn--sm" href={`tel:${p.tel}`}>
                        Call {p.name}
                      </a>
                      <a className="btn btn--outline btn--sm" href="/contact/">
                        Send a message
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <p className="notice person-note">
              <Icon name="info" />
              <span>
                Or email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. The portraits shown are placeholders until
                team photographs are supplied.
              </span>
            </p>
          </div>
        </section>

        <CtaBand
          eyebrow="Have a project in mind?"
          title="Tell us what you need."
          lead="Send a message and the right person will help you identify the next step."
          primary={{ label: "Contact us", href: "/contact/" }}
          secondary={{ label: "About ADDA", href: "/about/" }}
        />
      </main>
    </>
  );
}
