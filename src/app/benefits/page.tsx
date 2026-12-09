import type { Metadata } from "next";
import Pic from "@/components/Pic";
import { CtaBand, Icon, PageHero, PageStyles } from "@/components/company";
import { BENEFITS, PILLARS, img } from "@/data/company";

export const metadata: Metadata = {
  title: "Benefits of ADDA | ADDA",
  description:
    "Homes that are simpler to build, faster to deliver and more affordable. How designing together, standard components and factory production benefit developers, architects and homeowners.",
};

const AUDIENCES = [
  { name: "Developers", text: "Build faster; improve commercial returns.", href: "/developers/", colour: "pink" },
  { name: "Architects", text: "Design smarter; simplify specification.", href: "/architects/", colour: "gold" },
  { name: "Homeowners", text: "Visualise and understand your future home.", href: "/homeowners/", colour: "pink" },
];

export default function BenefitsPage() {
  return (
    <>
      <PageStyles />
      <main id="main">
        <PageHero
          word="Benefits"
          crumbs={[{ label: "About Us", href: "/about/" }, { label: "Benefits of ADDA" }]}
          label="Benefits of ADDA"
          tagline="Why build with ADDA"
          title="Simpler to build. Faster to deliver. More affordable."
          lead="Designing with standard components from day one, and making them in a factory, is how ADDA helps more homes get built in less time."
          strip={
            <div className="hero__strip">
              <div className="container hero__strip-inner">
                <ul className="hero__words" role="list" aria-label="Customer promise">
                  <li>Designed by you</li>
                  <li>Engineered by us</li>
                  <li>Built for the future</li>
                </ul>
                <a className="link-arrow" href="#benefits">
                  The benefits <Icon name="arrow" />
                </a>
              </div>
            </div>
          }
        >
          <a className="btn btn--primary" href="/contact/">
            Talk to us <Icon name="arrow" />
          </a>
          <a className="btn btn--outline" href="/nomics/">
            See your savings
          </a>
        </PageHero>

        {/* INTRO ============================================================ */}
        <section className="section section--lg theme-dark" aria-labelledby="intro-title">
          <div className="container split split--wide-left">
            <div className="split__text">
              <p className="eyebrow eyebrow--pink eyebrow--ruled">The ADDA approach</p>
              <h2 id="intro-title">Think of the homeowner first.</h2>
              <p className="lead">
                Every decision at ADDA is judged by what it means for the people who will call each house home.
              </p>
              <p>
                The SPACE Programme brings architects, developers and timber frame manufacturers together from the first
                sketch. Standard components and a shared catalogue of wall panels, floor joists and roof trusses make each
                home simpler to build, and the factory packs a kit for each plot.
              </p>
              <p className="motto">
                <span className="motto__a">Adda excellence</span> <span className="motto__b">Adda space</span>
              </p>
            </div>
            <figure className="about-figure">
              <Pic image={img("wall-panel-stack")} sizes="(min-width: 1000px) 40vw, 100vw" />
            </figure>
          </div>
        </section>

        {/* BENEFITS ========================================================= */}
        <section className="section section--lg theme-dark" id="benefits" aria-labelledby="benefits-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">What you gain</p>
                <h2 id="benefits-title">Eight benefits of building with ADDA.</h2>
              </div>
            </div>
            <ul className="topic-grid topic-grid--2" role="list">
              {BENEFITS.map((b, i) => (
                <li className="topic-card" key={b.title}>
                  <span className="topic-card__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="topic-card__icon" aria-hidden="true">
                    <svg>
                      <use href={`#i-${b.icon}`} />
                    </svg>
                  </span>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                  {b.link && (
                    <a className="link-arrow" href={b.link[1]}>
                      {b.link[0]} <Icon name="arrow" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <div className="process__foot" style={{ borderTopColor: "var(--adda-panel-2)" } as React.CSSProperties}>
              <p className="notice">
                <Icon name="info" />
                We aim to demonstrate performance rather than claim superiority. Speed, waste, quality and cost are
                quantified only where approved evidence exists.
              </p>
            </div>
          </div>
        </section>

        {/* PILLARS + AUDIENCES ============================================== */}
        <section className="section section--lg theme-dark" aria-labelledby="audiences-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Six brand pillars</p>
                <h2 id="audiences-title">Built around the people who use it.</h2>
              </div>
            </div>
            <div className="trust-card benefits-pillars">
              <ul className="pillar-list pillar-list--wide" role="list" aria-label="Six brand pillars">
                {PILLARS.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <ul className="subbrand-grid subbrand-grid--3 benefits-audiences" role="list">
              {AUDIENCES.map((a, i) => (
                <li key={a.name}>
                  <a className={`subbrand-tile${a.colour === "gold" ? " subbrand-tile--gold" : ""}`} href={a.href}>
                    <span className="subbrand-tile__num">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`subbrand-tile__name sb sb--${a.colour}`}>{a.name}</span>
                    <span className="subbrand-tile__tag">{a.text}</span>
                    <Icon name="arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaBand
          eyebrow="You: Design it. Cost it. We Build it."
          title="Find out what ADDA can do for your project."
          lead="Explore the economics in ADDA-NOMICS, or talk to the team."
          primary={{ label: "Contact us", href: "/contact/" }}
          secondary={{ label: "See your savings", href: "/nomics/" }}
        />
      </main>
    </>
  );
}
