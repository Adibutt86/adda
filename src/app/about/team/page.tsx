import type { Metadata } from "next";
import Pic from "@/components/Pic";
import { CtaBand, Icon, PageHero, PageStyles } from "@/components/company";
import { CONTACT, TEAM, img } from "@/data/company";
import type { TeamMember } from "@/data/company";

export const metadata: Metadata = {
  title: "Team | ADDA",
  description: "The people behind ADDA, and who to call about your project.",
};

function Portrait({ member }: { member: TeamMember }) {
  return (
    <span className="person-card__photo" aria-hidden={member.photo ? undefined : "true"}>
      {member.photo ? (
        <Pic image={img(member.photo)} sizes="(min-width: 1000px) 25vw, (min-width: 640px) 45vw, 100vw" />
      ) : (
        <svg viewBox="0 0 120 150" focusable="false">
          <circle cx="60" cy="52" r="26" />
          <path d="M10 150c0-34 22-56 50-56s50 22 50 56z" />
        </svg>
      )}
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
                <a className="btn btn--primary" href="#team-title">
                  Meet the team <Icon name="arrow" />
                </a>
                <a className="btn btn--outline" href="/about/#values">
                  Our values
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--lg team-meet" aria-labelledby="team-title">
          <div className="container team-meet__grid">
            <div className="team-meet__intro">
              <p className="eyebrow eyebrow--ruled">Meet the team</p>
              <h2 id="team-title">The people behind ADDA.</h2>
              <p className="team-meet__lead">
                Each member of the team, and the part they play in bringing your project to life.
              </p>
              <p>
                Every ADDA project starts with a conversation. You speak to the same people from the first sketch to
                the day the frame goes up, so nothing gets lost between design, workshop and site.
              </p>
              <ul className="team-meet__points" role="list">
                <li>One point of contact from enquiry to delivery</li>
                <li>Straight answers on timing, cost and what is possible</li>
                <li>Built in Monaghan, delivered across Ireland</li>
              </ul>
              <div className="team-meet__contact">
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                <a href="/contact/" className="btn btn--primary btn--sm">
                  Contact the team <Icon name="arrow" />
                </a>
              </div>
            </div>
            <ul className="team-meet__list" role="list">
              {TEAM.map((m, i) => {
                const phone = CONTACT.phones.find((p) => p.name === m.name);
                return (
                  <li className="team-meet__card" key={m.name}>
                    <Portrait member={m} />
                    <div className="team-meet__body">
                      <p className="team-meet__index">{String(i + 1).padStart(2, "0")}</p>
                      <h3>{m.name}</h3>
                      {m.designation && <p className="team-meet__designation">{m.designation}</p>}
                      {m.role && <p className="team-meet__role">{m.role}</p>}
                      {m.bio && <p className="team-meet__bio">{m.bio}</p>}
                      {m.focus && (
                        <ul className="team-meet__tags" role="list">
                          {m.focus.map((f) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      )}
                      {phone && (
                        <a className="team-meet__phone" href={`tel:${phone.tel}`}>
                          <Icon name="arrow" /> Call {m.name} on {phone.display}
                        </a>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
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
