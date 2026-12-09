import type { Metadata } from "next";
import Pic from "@/components/Pic";
import { CtaBand, Icon, PageHero, PageStyles } from "@/components/company";
import { CONTACT, VALUES, img } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us | ADDA",
  description:
    "ADDA Timber Engineering is a construction technology brand, not simply a timber-frame supplier. Our vision, ambition, purpose and values.",
};

export default function AboutPage() {
  return (
    <>
      <PageStyles />
      <main id="main">
        <PageHero
          word="About"
          crumbs={[{ label: "About Us" }]}
          label="About Us"
          tagline="Who we are"
          title="Your Vision, Our Craft, Their Home."
          lead="ADDA Timber Engineering is a construction technology brand, not simply a timber-frame supplier."
          strip={
            <div className="hero__strip">
              <div className="container hero__strip-inner">
                <ul className="hero__words" role="list" aria-label="Our motto">
                  <li>Your vision</li>
                  <li>Our craft</li>
                  <li>Their home</li>
                </ul>
                <a className="link-arrow" href="#values">
                  Our values <Icon name="arrow" />
                </a>
              </div>
            </div>
          }
        >
          <a className="btn btn--primary" href="/about/team/">
            Meet the team <Icon name="arrow" />
          </a>
          <a className="btn btn--outline" href="/projects/">
            See our projects
          </a>
        </PageHero>

        {/* WHO WE ARE ======================================================= */}
        <section className="section section--lg theme-dark" aria-labelledby="who-title">
          <div className="container split split--wide-left">
            <div className="split__text">
              <p className="eyebrow eyebrow--pink eyebrow--ruled">Who we are</p>
              <h2 id="who-title">Offsite timber frame, made for Irish housing.</h2>
              <p className="lead">
                ADDA makes the wall panels, floor joists and roof trusses that form a timber frame, and packs a kit for
                each plot.
              </p>
              <p>
                We bring architects, developers and timber frame makers together from the first sketch, and design with
                standard components from day one. The aim is simple: homes that are easier to build, faster to deliver
                and more affordable for the people who live in them.
              </p>
              <p>
                ADDA Build Limited is based at {CONTACT.addressLines.slice(0, 3).join(", ")}.
              </p>
              <ul className="chip-list" aria-label="What we make">
                {CONTACT.services.map((s) => (
                  <li className="chip" key={s}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <figure className="about-figure">
              <Pic image={img("factory-yard")} sizes="(min-width: 1000px) 40vw, 100vw" />
            </figure>
          </div>
        </section>

        {/* VISION, AMBITION, PURPOSE ======================================== */}
        <section className="section section--lg theme-dark" aria-labelledby="vision-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Vision, ambition and purpose</p>
                <h2 id="vision-title">Where we are heading, and why.</h2>
              </div>
            </div>
            <div className="trust-grid trust-grid--3">
              <div className="trust-card trust-card--promise">
                <p className="eyebrow">Our vision</p>
                <p className="trust-card__statement">
                  To transform the way homes are designed, engineered and built, becoming Ireland&rsquo;s leading
                  technology-driven timber construction brand.
                </p>
                <p>
                  Through innovation, intelligent design, advanced manufacturing and customer empowerment, we will make
                  high-quality, sustainable housing simpler, faster, more affordable and accessible.
                </p>
              </div>
              <div className="trust-card">
                <p className="eyebrow eyebrow--pink">Our ambition</p>
                <p className="trust-card__statement">
                  To make offsite timber frame construction a driving force in Irish housing.
                </p>
                <p>Helping Ireland deliver more homes in less time and at a lower cost.</p>
                <p>
                  We aim to set a new benchmark for construction excellence in Ireland and ultimately across Europe.
                </p>
              </div>
              <div className="trust-card">
                <p className="eyebrow eyebrow--pink">Our purpose</p>
                <p className="trust-card__statement">
                  To bring architects, developers and timber frame manufacturers together from the first sketch.
                </p>
                <p>
                  By designing with standard components from day one, we make homes simpler to build, faster to deliver
                  and more affordable for the people who live in them.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SKETCH → FRAME → HOME ============================================ */}
        <section className="section theme-silver" aria-labelledby="stages-title">
          <div className="container">
            <div className="section-head section-head--center">
              <div className="section-head__text">
                <p className="eyebrow">From the first sketch</p>
                <h2 id="stages-title">Architectural sketch, timber frame, completed home.</h2>
              </div>
            </div>
            <figure className="stages" data-motion="">
              <svg viewBox="0 0 960 230" fill="none" strokeLinecap="square" strokeLinejoin="miter" role="img" aria-label="Three line drawings of a house: an architectural sketch, a timber frame, and a completed home">
                {/* Sketch */}
                <g stroke="#151820" strokeWidth="2.5">
                  <path className="draw" d="M40 190V95L120 35l80 60v95zM200 95l70-20v95l-70 20M120 35l70-20 80 60" />
                  <path className="draw" d="M95 190v-45h40v45M65 115h22v22H65zM153 115h22v22h-22z" />
                </g>
                <path className="draw" d="M284 120h56m-12-10 12 10-12 10" stroke="#B4BDC9" strokeWidth="2" />
                {/* Frame */}
                <g stroke="#FF0095" strokeWidth="2.5" transform="translate(340 0)">
                  <path className="draw" d="M40 190V95L120 35l80 60v95zM200 95l70-20v95l-70 20M120 35l70-20 80 60" />
                  <path className="draw" d="M60 95v95M80 95v95M100 95v95M120 35v155M140 95v95M160 95v95M180 95v95M40 190 120 35l80 155" />
                </g>
                <path className="draw" d="M624 120h56m-12-10 12 10-12 10" stroke="#B4BDC9" strokeWidth="2" />
                {/* Home */}
                <g stroke="#151820" strokeWidth="2.5" transform="translate(680 0)">
                  <path className="draw" d="M40 190V95L120 35l80 60v95zM200 95l70-20v95l-70 20M120 35l70-20 80 60" />
                  <path className="draw" d="M95 190v-45h40v45M65 115h22v22H65zM153 115h22v22h-22z" />
                </g>
              </svg>
              <figcaption className="stages__caption" aria-hidden="true">
                <span>Architectural sketch</span>
                <span>Timber frame</span>
                <span>Completed home</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* VALUES =========================================================== */}
        <section className="section section--lg theme-dark" id="values" aria-labelledby="values-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Our values</p>
                <h2 id="values-title">Seven things we hold ourselves to.</h2>
              </div>
            </div>
            <ul className="topic-grid" role="list">
              {VALUES.map((v, i) => (
                <li className="topic-card" key={v.title}>
                  <span className="topic-card__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="topic-card__icon" aria-hidden="true">
                    <svg>
                      <use href={`#i-${v.icon}`} />
                    </svg>
                  </span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </li>
              ))}
              <li className="topic-card topic-card--motto">
                <p className="eyebrow">Our motto</p>
                <p className="motto-line">Your Vision, Our Craft, Their Home.</p>
                <p className="motto">
                  <span className="motto__a">Adda excellence</span> <span className="motto__b">Adda space</span>
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* SPACE ============================================================ */}
        <section className="section section--lg theme-dark" aria-labelledby="space-title">
          <div className="container split split--wide-left">
            <div className="split__text">
              <p className="eyebrow eyebrow--pink eyebrow--ruled">The SPACE Programme</p>
              <h2 id="space-title">One catalogue of components. Different house designs.</h2>
              <p>
                SPACE stands for Standard Panel Adaptable Construction Elements. Architects select wall panels from a
                shared catalogue, and the same panels can be arranged to suit different layouts.
              </p>
              <div className="btn-row">
                <a className="btn btn--outline btn--sm" href="/projects/space-programme/">
                  Read about SPACE
                </a>
              </div>
            </div>
            <div className="trust-card trust-card--promise">
              <p className="eyebrow">Our customer promise</p>
              <p className="trust-promise">
                <span>Designed by you.</span>
                <span>Engineered by us.</span>
                <span>Built for the future.</span>
              </p>
              <p className="motto trust-motto">
                <span className="motto__a">Adda excellence</span> <span className="motto__b">Adda space</span>
              </p>
            </div>
          </div>
        </section>

        <CtaBand
          eyebrow="About ADDA"
          title="Meet the people, then talk to them."
          lead="See who is behind ADDA, or get in touch about your project."
          primary={{ label: "Meet the team", href: "/about/team/" }}
          secondary={{ label: "Contact us", href: "/contact/" }}
        />
      </main>
    </>
  );
}
