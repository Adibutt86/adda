import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "Page not found | ADDA",
  description: "The page you are looking for could not be found.",
  robots: {
    index: false,
  },
};

export default function NotFound() {
  return (
    <>
      <Styles files={["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"]} />
      <main id="main">
        <section className="page-hero theme-dark" aria-labelledby="page-title">
          <div className="page-hero__bg" aria-hidden="true" />{" "}
          <span className="page-hero__word" aria-hidden="true">
            404
          </span>{" "}
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <p className="page-hero__brand">
                <span className="eyebrow">Error 404</span>
                <span className="page-hero__tagline">Page not found</span>
              </p>
              <h1 id="page-title">This page could not be found.</h1>
              <p className="lead">
                The link may be out of date, or the page may have moved. Start again from one of the destinations below.
              </p>
              <div className="btn-row" id="hero-cta">
                {" "}
                <a className="btn btn--primary" href="/">
                  Back to the homepage{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="/ask/">
                  Ask the ADDA team
                </a>{" "}
              </div>
            </div>
          </div>
        </section>
        <section className="section section--lg subbrands theme-dark" aria-labelledby="explore-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Explore ADDA</p>
                <h2 id="explore-title">One brand. Ten extensions.</h2>
              </div>
            </div>
            <ul className="subbrand-grid" role="list">
              {" "}
              <li>
                <a className="subbrand-tile" href="/build/">
                  <span className="subbrand-tile__num">01</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>ADDA-</small>
                    Build
                  </span>
                  <span className="subbrand-tile__tag">Bring your vision to life.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile subbrand-tile--gold" href="/nomics/">
                  <span className="subbrand-tile__num">02</span>
                  <span className="subbrand-tile__name sb sb--gold">
                    <small>ADDA-</small>
                    Nomics
                  </span>
                  <span className="subbrand-tile__tag">The economics of building smarter.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile" href="/ice/">
                  <span className="subbrand-tile__num">03</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>ADDA-</small>
                    Ice
                  </span>
                  <span className="subbrand-tile__tag">Engineering the future.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile subbrand-tile--gold" href="/tek/">
                  <span className="subbrand-tile__num">04</span>
                  <span className="subbrand-tile__name sb sb--gold">
                    <small>ADDA-</small>
                    Tek
                  </span>
                  <span className="subbrand-tile__tag">Technology meets construction.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile" href="/difference/">
                  <span className="subbrand-tile__num">05</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>ADDA-</small>
                    Difference
                  </span>
                  <span className="subbrand-tile__tag">Why build any other way?</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile" href="/qual/">
                  <span className="subbrand-tile__num">06</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>ADDA-</small>
                    Qual
                  </span>
                  <span className="subbrand-tile__tag">Excellence you can measure.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile subbrand-tile--gold" href="/done/">
                  <span className="subbrand-tile__num">07</span>
                  <span className="subbrand-tile__name sb sb--gold">
                    <small>ADDA-</small>
                    Done
                  </span>
                  <span className="subbrand-tile__tag">The proof is in the projects.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile" href="/now/">
                  <span className="subbrand-tile__num">08</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>ADDA-</small>
                    Now
                  </span>
                  <span className="subbrand-tile__tag">Shaping tomorrow, today.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile subbrand-tile--gold" href="/me/">
                  <span className="subbrand-tile__num">09</span>
                  <span className="subbrand-tile__name sb sb--gold">
                    <small>ADDA-</small>
                    Me
                  </span>
                  <span className="subbrand-tile__tag">Your project. Your space.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a className="subbrand-tile" href="/ask/">
                  <span className="subbrand-tile__num">10</span>
                  <span className="subbrand-tile__name sb sb--pink">
                    <small>ADDA-</small>
                    Ask
                  </span>
                  <span className="subbrand-tile__tag">Let's build something together.</span>
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
