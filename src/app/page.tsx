import type { Metadata } from "next";
import Styles from "@/components/Styles";

export const metadata: Metadata = {
  title: "ADDA – Build smarter. Build faster. Build with ADDA.",
  description:
    "Design your home or development. Explore your options. Discover indicative costs and potential savings. ADDA Timber Engineering – designed by you, engineered by us, built for the future.",
  openGraph: {
    type: "website",
    title: "ADDA – Build smarter. Build faster. Build with ADDA.",
    description: "Design it. Cost it. We Build it. One commercial platform for developers, architects and homeowners.",
    images: ["/assets/img/brand/adda-logo-master-1536.webp"],
  },
};

export default function HomePage() {
  return (
    <>
      <Styles
        files={["tokens", "base", "layout", "components", "header", "sections", "footer", "motion", "home-cinematic"]}
      />
      <main id="main">
        {/* 2. HERO – cinematic (Motion Lab scene 1) =========================== */}
        <section className="hc-hero theme-dark" aria-labelledby="hero-title" data-hc-scene="hero">
          <div className="hc-hero__grid" aria-hidden="true" />
          <div className="hc-hero__light" aria-hidden="true" data-hc-light="" />
          <div className="container hc-hero__inner">
            <p className="eyebrow eyebrow--ruled hc-hero__eyebrow" data-hc-enter="">
              ADDA Timber Engineering
            </p>
            {/* Original master artwork (brand guide p. 8: "Retain the supplied silver logo as the hero image") */}
            <figure className="hc-hero__logo" data-hc-logo="">
              {" "}
              <img
                src="/assets/img/brand/adda-logo-master-1536.webp"
                srcSet="/assets/img/brand/adda-logo-master-768.webp 768w, /assets/img/brand/adda-logo-master-1536.webp 1536w"
                sizes="(min-width: 900px) 60vw, 100vw"
                width="1536"
                height="512"
                fetchPriority="high"
                alt="ADDA master logo – the polished silver architectural A with electric pink and gold accents"
              />{" "}
              {/* one-time light pass over the chrome, masked to the artwork's own highlights (artwork file unchanged) */}{" "}
              <span className="hc-hero__sweep" aria-hidden="true" data-hc-sweep="" />{" "}
            </figure>
            <h1 id="hero-title" className="hc-hero__title">
              {" "}
              <span className="hc-mask">
                <span data-hc-line="">Build smarter.</span>
              </span>{" "}
              <span className="hc-mask">
                <span data-hc-line="">Build faster.</span>
              </span>{" "}
              <span className="hc-mask">
                <span data-hc-line="">
                  Build with <span className="hc-hero__adda">ADDA.</span>
                </span>
              </span>{" "}
            </h1>
            <div className="hc-hero__after" data-hc-after="">
              <p className="lead hc-hero__lead" data-hc-enter="">
                Design your home or development. Explore your options. Discover indicative costs and potential savings.
              </p>
              <div className="btn-row hc-hero__cta" id="hero-cta" data-hc-enter="">
                {" "}
                <a className="btn btn--primary" href="/build/">
                  Start building{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="#savings">
                  See your savings
                </a>{" "}
              </div>
              <p className="motto hc-hero__motto" data-hc-enter="">
                <span className="motto__a">Adda excellence</span> <span className="motto__b">Adda space</span>
              </p>
            </div>
          </div>
          <div className="hero__strip">
            <div className="container hero__strip-inner">
              <ul className="hero__words" role="list" aria-label="ADDA in three words">
                {" "}
                <li>Simpler</li>
                <li>Faster</li>
                <li>Smarter</li>{" "}
              </ul>{" "}
              <a className="link-arrow" href="/ice/">
                Discover ADDA-ICE{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </div>
        </section>
        {/* 3. AUDIENCE SELECTOR =============================================== */}
        <section className="section audience theme-dark" id="audiences" aria-labelledby="audience-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">What are you building?</p>
                <h2 id="audience-title">Three audiences. One platform.</h2>
              </div>
            </div>
            <ul className="audience-grid" role="list" data-hc-depth="">
              {" "}
              <li>
                {" "}
                <a className="audience-card" href="/developers/">
                  {" "}
                  <div className="media">
                    {" "}
                    <img
                      src="/assets/img/concept/concept-panel-production.webp"
                      width="500"
                      height="170"
                      loading="lazy"
                      decoding="async"
                      alt="Concept image (not an ADDA project): timber-frame panel on an automated production line"
                    />{" "}
                    <span className="concept-label concept-label--top">Concept image</span>{" "}
                  </div>
                  <div className="audience-card__body">
                    {" "}
                    <span className="audience-card__index">01</span>{" "}
                    <h3 className="audience-card__title">Developers</h3>
                    <p className="audience-card__headline">Build smarter at scale.</p>
                    <p className="audience-card__text">
                      Plan your next housing development. Explore timber-frame solutions and compare options and
                      programme economics.
                    </p>{" "}
                    <span className="audience-card__cta">
                      Plan a development{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </span>{" "}
                  </div>{" "}
                </a>{" "}
              </li>{" "}
              <li>
                {" "}
                <a className="audience-card" href="/architects/">
                  {" "}
                  <div className="media">
                    {" "}
                    <img
                      src="/assets/img/concept/concept-cad-design.webp"
                      width="500"
                      height="170"
                      loading="lazy"
                      decoding="async"
                      alt="Concept image (not an ADDA project): timber-frame wall drawing on a digital design screen"
                    />{" "}
                    <span className="concept-label concept-label--top">Concept image</span>{" "}
                  </div>
                  <div className="audience-card__body">
                    {" "}
                    <span className="audience-card__index">02</span>{" "}
                    <h3 className="audience-card__title">Architects</h3>
                    <p className="audience-card__headline">Design with confidence.</p>
                    <p className="audience-card__text">
                      Explore engineered timber systems, technical information and collaborative design support.
                    </p>{" "}
                    <span className="audience-card__cta">
                      Explore technical resources{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </span>{" "}
                  </div>{" "}
                </a>{" "}
              </li>{" "}
              <li>
                {" "}
                <a className="audience-card" href="/homeowners/">
                  {" "}
                  <div className="media">
                    {" "}
                    <img
                      src="/assets/img/concept/concept-home-exterior.webp"
                      width="853"
                      height="235"
                      loading="lazy"
                      decoding="async"
                      alt="Concept image (not an ADDA project): contemporary timber-clad home at dusk"
                    />{" "}
                    <span className="concept-label concept-label--top">Concept image</span>{" "}
                  </div>
                  <div className="audience-card__body">
                    {" "}
                    <span className="audience-card__index">03</span>{" "}
                    <h3 className="audience-card__title">Homeowners</h3>
                    <p className="audience-card__headline">Your home starts here.</p>
                    <p className="audience-card__text">
                      Bring your future home to life. Explore designs, personalise your preferences and understand
                      indicative costs.
                    </p>{" "}
                    <span className="audience-card__cta">
                      Design your home{" "}
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </span>{" "}
                  </div>{" "}
                </a>{" "}
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* 4. VALUE PROPOSITION – Design it · Cost it · We Build it (Motion Lab scene 2) */}
        <section className="hc-value theme-dark" id="why" aria-labelledby="value-title" data-hc-scene="value">
          <div className="container hc-value__stage" data-hc-value-stage="">
            <header className="hc-value__head">
              <div>
                <p className="eyebrow eyebrow--ruled">Building a better way</p>
                <h2 id="value-title">A better way to build.</h2>
              </div>
              <p className="hc-value__lead">
                Explore how timber engineering can support your project from concept to installation.
              </p>{" "}
              <a className="link-arrow hc-value__link" href="/difference/">
                Why build any other way?{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </header>
            <div className="hc-value__counter" aria-hidden="true">
              {" "}
              <span>0</span>
              <span className="hc-value__digits">
                <span className="hc-value__digit-col" data-hc-digits="">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                </span>
              </span>{" "}
            </div>
            <ol className="hc-value__stages" role="list">
              {" "}
              <li className="hc-value__step" data-hc-step="">
                {" "}
                <p className="hc-value__word">
                  <span className="hc-mask">
                    <span data-hc-word="">Design it.</span>
                  </span>
                </p>
                <div className="hc-value__copy" data-hc-copy="">
                  {" "}
                  <span className="sb-tag">ADDA-BUILD</span> <h3>Simpler design</h3>
                  <p>
                    Engage before specifications are fixed, with a guided digital design journey from first idea to
                    engineering review.
                  </p>
                </div>
                <div className="hc-plate" data-hc-plate="">
                  <figure className="media hc-plate__media" data-hc-plate-media="">
                    {" "}
                    <img
                      src="/assets/img/concept/concept-cad-design.webp"
                      width="500"
                      height="170"
                      loading="lazy"
                      decoding="async"
                      alt="Concept image (not an ADDA project): timber-frame wall drawing on a digital design screen"
                    />{" "}
                    <span className="concept-label concept-label--top">Concept image</span>{" "}
                  </figure>
                  <div className="hc-plate__card hc-plate__card--drawing" data-hc-plate-card="" aria-hidden="true">
                    {" "}
                    <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square">
                      <g stroke="#DCE1E8" strokeWidth="2.5">
                        <rect className="hc-draw" x="20" y="20" width="280" height="150" />
                        <path className="hc-draw" d="M20 27h280M20 163h280" />
                        <path className="hc-draw" d="M58 27v136M96 27v136M134 27v136M266 27v136" />
                        <path
                          className="hc-draw"
                          d="M150 27v136M250 27v136M150 46h100M150 52h100M175 27v19M200 27v19M225 27v19M150 128h100M175 128v35M200 128v35M225 128v35"
                        />
                      </g>
                      <rect
                        className="hc-draw"
                        x="156"
                        y="58"
                        width="88"
                        height="64"
                        stroke="#FF0095"
                        strokeWidth="3"
                      />
                      <path
                        className="hc-draw"
                        d="M20 186h280M20 180v12M300 180v12"
                        stroke="#FFD000"
                        strokeWidth="1.5"
                      />
                    </svg>{" "}
                  </div>
                </div>{" "}
              </li>{" "}
              <li className="hc-value__step" data-hc-step="">
                {" "}
                <p className="hc-value__word">
                  <span className="hc-mask">
                    <span data-hc-word="">Cost it.</span>
                  </span>
                </p>
                <div className="hc-value__copy" data-hc-copy="">
                  {" "}
                  <span className="sb-tag sb-tag--gold">ADDA-NOMICS</span> <h3>Smarter cost decisions</h3>
                  <p>Transparent, indicative economics help you compare options before you commit.</p>
                </div>
                <div className="hc-plate" data-hc-plate="">
                  <div className="hc-plate__media hc-plate__sheet" data-hc-plate-media="">
                    <p className="hc-sheet__title">How it is calculated</p>
                    <dl className="hc-sheet__rows">
                      <div>
                        <dt>Direct savings</dt>
                        <dd>units × saving per unit</dd>
                      </div>
                      <div>
                        <dt>Financing savings</dt>
                        <dd>average capital × annual rate ÷ 100 × weeks ÷ 52</dd>
                      </div>
                      <div className="hc-sheet__total">
                        <dt>Combined potential benefit</dt>
                        <dd>direct + financing</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="hc-plate__card hc-plate__card--note" data-hc-plate-card="">
                    <p className="notice">
                      <svg aria-hidden="true">
                        <use href="#i-info" />
                      </svg>
                      Illustrative only – no guaranteed savings. A formal quote follows engineering review.
                    </p>
                  </div>
                </div>{" "}
              </li>{" "}
              <li className="hc-value__step" data-hc-step="">
                {" "}
                <p className="hc-value__word hc-value__word--gold">
                  <span className="hc-mask">
                    <span data-hc-word="">We Build it.</span>
                  </span>
                </p>
                <div className="hc-value__copy" data-hc-copy="">
                  {" "}
                  <span className="sb-tag sb-tag--gold">ADDA-TEK</span> <h3>Faster offsite construction</h3>
                  <p>Engineered timber-frame systems that connect design, manufacture and installation.</p>
                </div>
                <div className="hc-plate" data-hc-plate="">
                  <figure className="media hc-plate__media" data-hc-plate-media="">
                    {" "}
                    <img
                      src="/assets/img/concept/concept-panel-production.webp"
                      width="500"
                      height="170"
                      loading="lazy"
                      decoding="async"
                      alt="Concept image (not an ADDA project): timber-frame panel on an automated production line"
                    />{" "}
                    <span className="concept-label concept-label--top">Concept image</span>{" "}
                  </figure>
                  <div className="hc-plate__card hc-plate__card--flow" data-hc-plate-card="">
                    <ol role="list">
                      <li>Engineering review</li>
                      <li>Manufacture</li>
                      <li>Installation</li>
                    </ol>{" "}
                    <span className="pending-tag">Contracted build scope – ADDA to confirm</span>{" "}
                  </div>
                </div>{" "}
              </li>{" "}
            </ol>
            <div className="hc-value__rail" aria-hidden="true">
              {" "}
              <span className="hc-value__rail-fill" data-hc-value-rail="" /> <span>Design it</span>
              <span>Cost it</span>
              <span>We Build it</span>{" "}
            </div>
          </div>
        </section>
        {/* Image band: customer promise – a cinema shutter opens on the image */}
        <figure className="hc-band" data-hc-band="">
          <div className="hc-band__frame" data-hc-shutter="">
            {" "}
            <img
              src="/assets/img/concept/concept-wall-panels-factory.webp"
              width="1492"
              height="274"
              loading="lazy"
              decoding="async"
              alt="Concept image (not an ADDA facility): timber-frame wall panels in a manufacturing hall"
              data-hc-shutter-img=""
            />{" "}
          </div>
          <figcaption className="container hc-band__caption">
            <p className="hc-band__promise">
              {" "}
              <span className="hc-mask">
                <span data-hc-promise="">Designed by you.</span>
              </span>{" "}
              <span className="hc-mask">
                <span data-hc-promise="">Engineered by us.</span>
              </span>{" "}
              <span className="hc-mask">
                <span data-hc-promise="">Built for the future.</span>
              </span>{" "}
            </p>
          </figcaption>{" "}
          <span className="concept-label">Concept image</span>{" "}
        </figure>
        {/* 5. HOW IT WORKS – horizontal journey on desktop (Motion Lab scene 3) == */}
        <section
          className="hc-journey theme-dark"
          id="how-it-works"
          aria-labelledby="process-title"
          data-hc-scene="journey"
        >
          <div className="hc-journey__viewport" data-hc-journey-viewport="">
            <div className="container hc-journey__track" data-hc-journey-track="">
              <header className="hc-journey__intro">
                <p className="eyebrow eyebrow--ruled">How it works</p>
                <h2 id="process-title" className="hc-journey__title">
                  You: Design it. Cost it. <span className="punchline__we">We Build it.</span>
                </h2>
                <p className="lead">
                  One platform from first idea to completed project – for developers, architects and homeowners.
                </p>
              </header>
              <ol className="hc-journey__steps" role="list">
                {" "}
                <li className="hc-journey__step" data-hc-jstep="">
                  {" "}
                  <span className="hc-journey__node" aria-hidden="true">
                    <span>1</span>
                  </span>{" "}
                  <div className="hc-journey__text">
                    {" "}
                    <span className="sb-tag">ADDA-BUILD</span> <h3>Design it</h3>
                    <p>Browse house designs, upload your own plans or configure a development.</p>
                  </div>
                  <div className="hc-journey__visual" aria-hidden="true">
                    {" "}
                    <svg viewBox="0 0 400 260" fill="none" strokeLinecap="square" strokeLinejoin="miter">
                      <g stroke="#DCE1E8" strokeWidth="2">
                        <path className="hc-draw" d="M40 220V110L200 30l160 80v110z" />
                        <path className="hc-draw" d="M40 220h320" />
                        <path className="hc-draw" d="M80 220v-60h60v60M250 120h70v50h-70z" />
                        <path className="hc-draw" d="M285 120v50M250 145h70" />
                        <path className="hc-draw" d="M165 100h70v45h-70z" />
                      </g>
                      <path
                        className="hc-draw"
                        d="M200 30v190"
                        stroke="#FF0095"
                        strokeWidth="2"
                        strokeDasharray="4 6"
                      />
                      <path
                        className="hc-draw"
                        d="M40 244h320M40 238v12M360 238v12M380 30v190M374 30h12M374 220h12"
                        stroke="#FFD000"
                        strokeWidth="1.5"
                      />
                    </svg>{" "}
                  </div>{" "}
                </li>{" "}
                <li className="hc-journey__step" data-hc-jstep="">
                  {" "}
                  <span className="hc-journey__node" aria-hidden="true">
                    <span>2</span>
                  </span>{" "}
                  <div className="hc-journey__text">
                    {" "}
                    <span className="sb-tag sb-tag--gold">ADDA-NOMICS</span> <h3>Cost it</h3>
                    <p>Explore indicative costs and the potential economics of your project.</p>
                  </div>
                  {/* the five assumptions of the ADDA-NOMICS calculator, drawn as an empty form – no figures */}
                  <div className="hc-journey__visual hc-journey__visual--form" aria-hidden="true">
                    <div className="hc-ghost">
                      <span>Number of homes</span>
                      <i />
                    </div>
                    <div className="hc-ghost">
                      <span>Assumed saving per home</span>
                      <i />
                    </div>
                    <div className="hc-ghost">
                      <span>Programme reduction (weeks)</span>
                      <i />
                    </div>
                    <div className="hc-ghost">
                      <span>Annual finance rate</span>
                      <i />
                    </div>
                    <div className="hc-ghost hc-ghost--wide">
                      <span>Average capital outstanding</span>
                      <i />
                    </div>
                    <div className="hc-ghost hc-ghost--total">
                      <span>Combined potential benefit</span>
                      <i />
                    </div>
                  </div>{" "}
                </li>{" "}
                <li className="hc-journey__step" data-hc-jstep="">
                  {" "}
                  <span className="hc-journey__node" aria-hidden="true">
                    <span>3</span>
                  </span>{" "}
                  <div className="hc-journey__text">
                    {" "}
                    <span className="sb-tag sb-tag--gold">ADDA-TEK</span> <h3>We build it</h3>
                    <p>
                      Engineering review, manufacture and installation of your engineered timber-frame solution.
                    </p>{" "}
                    <span className="pending-tag">Contracted build scope – ADDA to confirm</span>{" "}
                  </div>
                  <div className="hc-journey__visual hc-journey__visual--layered" aria-hidden="true">
                    <div className="hc-journey__sheet">
                      <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square">
                        <g stroke="#DCE1E8" strokeWidth="2.5">
                          <rect className="hc-draw" x="20" y="20" width="280" height="150" />
                          <path className="hc-draw" d="M20 27h280M20 163h280" />
                          <path className="hc-draw" d="M58 27v136M96 27v136M134 27v136M266 27v136" />
                          <path
                            className="hc-draw"
                            d="M150 27v136M250 27v136M150 46h100M150 52h100M175 27v19M200 27v19M225 27v19M150 128h100M175 128v35M200 128v35M225 128v35"
                          />
                        </g>
                        <rect
                          className="hc-draw"
                          x="156"
                          y="58"
                          width="88"
                          height="64"
                          stroke="#FF0095"
                          strokeWidth="3"
                        />
                        <path
                          className="hc-draw"
                          d="M20 186h280M20 180v12M300 180v12"
                          stroke="#FFD000"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                    <div className="hc-journey__sheet hc-journey__sheet--front" data-hc-jfront="">
                      <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square" strokeLinejoin="miter">
                        <g stroke="#DCE1E8" strokeWidth="2.5">
                          <path className="hc-draw" d="M8 166 160 52 312 166" />
                          <path className="hc-draw" d="M24 154h272" />
                        </g>
                        <path
                          className="hc-draw"
                          d="M86 107l27 47 47-102 47 102 27-47"
                          stroke="#FF0095"
                          strokeWidth="3"
                        />
                        <path
                          className="hc-draw"
                          d="M24 186h272M24 180v12M296 180v12"
                          stroke="#FFD000"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                  </div>{" "}
                </li>{" "}
                <li className="hc-journey__step" data-hc-jstep="">
                  {" "}
                  <span className="hc-journey__node" aria-hidden="true">
                    <span>4</span>
                  </span>{" "}
                  <div className="hc-journey__text">
                    {" "}
                    <span className="sb-tag sb-tag--gold">ADDA-DONE</span> <h3>Done</h3>
                    <p>Your completed project – and the feedback that drives continuous improvement.</p>
                  </div>
                  <div className="hc-journey__visual hc-journey__visual--reveal" data-hc-jreveal="">
                    <figure className="media hc-journey__photo">
                      {" "}
                      <img
                        src="/assets/img/concept/concept-home-exterior.webp"
                        width="853"
                        height="235"
                        loading="lazy"
                        decoding="async"
                        alt="Concept image (not an ADDA project): contemporary timber-clad home at dusk"
                      />{" "}
                      <span className="concept-label">Concept image</span>{" "}
                    </figure>
                  </div>{" "}
                </li>{" "}
              </ol>
              <footer className="hc-journey__end">
                <p className="notice">
                  <svg aria-hidden="true">
                    <use href="#i-info" />
                  </svg>
                  All configurations are indicative until professionally reviewed. No automatic planning approval,
                  structural sign-off or binding quotation.
                </p>{" "}
                <a className="btn btn--primary" href="/build/">
                  Start building{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </footer>
              <div className="hc-journey__rail" aria-hidden="true">
                <span className="hc-journey__rail-fill" data-hc-journey-rail="" />
              </div>
            </div>
          </div>
        </section>
        {/* 6. PRODUCTS (ADDA-TEK) – pinned CSS 3D assembly (Motion Lab scene 4) == */}
        <section
          className="hc-products theme-dark"
          id="products"
          aria-labelledby="products-title"
          data-hc-scene="products"
        >
          <div className="container hc-products__intro">
            <div>
              <p className="eyebrow eyebrow--ruled">ADDA-TEK</p>
              <h2 id="products-title">Engineered for excellence.</h2>
              <p className="products__tagline">Technology meets construction.</p>
            </div>
            <div className="hc-products__intro-text">
              <p>
                Explore the engineered timber systems behind your project. From wall panels to roof trusses and floor
                joists, our approach connects design, manufacture and installation.
              </p>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/ask/">
                  Discuss your specification
                </a>{" "}
                <a className="link-arrow" href="/tek/">
                  All systems{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </div>
            </div>
          </div>
          <div className="container hc-products__stage" data-hc-products-stage="">
            <ol className="hc-products__list" role="list">
              {" "}
              <li className="hc-product" data-hc-product="">
                {" "}
                <span className="hc-product__index">01 / 03</span> <h3>Wall panels</h3>
                <p>Engineered timber-frame wall panels for homes and housing developments.</p>{" "}
                <span className="pending-tag">Approved specification to follow</span>{" "}
                <a className="link-arrow" href="/tek/wall-panels/">
                  View wall panels{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <div className="hc-product__drawing" aria-hidden="true">
                  <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square">
                    <g stroke="#DCE1E8" strokeWidth="2.5">
                      <rect className="hc-draw" x="20" y="20" width="280" height="150" />
                      <path className="hc-draw" d="M20 27h280M20 163h280" />
                      <path className="hc-draw" d="M58 27v136M96 27v136M134 27v136M266 27v136" />
                      <path
                        className="hc-draw"
                        d="M150 27v136M250 27v136M150 46h100M150 52h100M175 27v19M200 27v19M225 27v19M150 128h100M175 128v35M200 128v35M225 128v35"
                      />
                    </g>
                    <rect className="hc-draw" x="156" y="58" width="88" height="64" stroke="#FF0095" strokeWidth="3" />
                    <path className="hc-draw" d="M20 186h280M20 180v12M300 180v12" stroke="#FFD000" strokeWidth="1.5" />
                  </svg>
                </div>{" "}
              </li>{" "}
              <li className="hc-product" data-hc-product="">
                {" "}
                <span className="hc-product__index">02 / 03</span> <h3>Roof trusses</h3>
                <p>Engineered timber roof trusses, designed and manufactured for your project.</p>{" "}
                <span className="pending-tag">Approved specification to follow</span>{" "}
                <a className="link-arrow" href="/tek/roof-trusses/">
                  View roof trusses{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <div className="hc-product__drawing" aria-hidden="true">
                  <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square" strokeLinejoin="miter">
                    <g stroke="#DCE1E8" strokeWidth="2.5">
                      <path className="hc-draw" d="M8 166 160 52 312 166" />
                      <path className="hc-draw" d="M24 154h272" />
                    </g>
                    <path className="hc-draw" d="M86 107l27 47 47-102 47 102 27-47" stroke="#FF0095" strokeWidth="3" />
                    <path className="hc-draw" d="M24 186h272M24 180v12M296 180v12" stroke="#FFD000" strokeWidth="1.5" />
                  </svg>
                </div>{" "}
              </li>{" "}
              <li className="hc-product" data-hc-product="">
                {" "}
                <span className="hc-product__index">03 / 03</span> <h3>Posi-Joists</h3>
                <p>Posi-Joist floor joist systems as part of an engineered timber-frame solution.</p>{" "}
                <span className="pending-tag">Approved specification to follow</span>{" "}
                <a className="link-arrow" href="/tek/posi-joists/">
                  View Posi-Joists{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <div className="hc-product__drawing" aria-hidden="true">
                  <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square" strokeLinejoin="miter">
                    <g stroke="#DCE1E8" strokeWidth="2.5">
                      <rect className="hc-draw" x="14" y="58" width="292" height="14" />
                      <rect className="hc-draw" x="14" y="128" width="292" height="14" />
                    </g>
                    <path
                      className="hc-draw"
                      d="M24 72 46 128 68 72 90 128 112 72 134 128 156 72 178 128 200 72 222 128 244 72 266 128 288 72"
                      stroke="#FF0095"
                      strokeWidth="3"
                    />
                    <path className="hc-draw" d="M14 172h292M14 166v12M306 166v12" stroke="#FFD000" strokeWidth="1.5" />
                  </svg>
                </div>{" "}
              </li>{" "}
            </ol>
            {/* Real CSS 3D geometry (six-faced boxes), built by home-cinematic.js. Illustrative only. */}
            <div className="hc-products__viewport" aria-hidden="true">
              <div className="hc-products__floor" />
              <div className="hc-m3d">
                <div className="hc-m3d__fit" data-hc-fit="">
                  <div className="hc-m3d__model" data-hc-model="wall" />
                  <div className="hc-m3d__model" data-hc-model="truss" />
                  <div className="hc-m3d__model" data-hc-model="joist" />
                </div>
              </div>
            </div>
            <div className="hc-products__foot">
              {" "}
              <span className="pending-tag">
                Illustrative model, not to scale – approved specification to follow
              </span>{" "}
              <div className="hc-products__ticks" aria-hidden="true">
                <span data-hc-tick="" />
                <span data-hc-tick="" />
                <span data-hc-tick="" />
              </div>
            </div>
          </div>
        </section>
        {/* 7. SAVINGS CALCULATOR PREVIEW (ADDA-NOMICS) ======================== */}
        <section className="section theme-dark nomics" id="savings" aria-labelledby="nomics-title">
          <div className="container">
            <div className="nomics-panel" data-hc-panel="">
              <div className="nomics__intro">
                <p className="eyebrow eyebrow--ruled">ADDA-NOMICS</p>
                <h2 id="nomics-title">The economics of building smarter.</h2>
                <p>
                  Compare the potential economics of timber-frame construction. Explore the impact of project scale,
                  programme and financing assumptions.
                </p>
                <details className="method">
                  <summary>How it is calculated</summary>
                  <div className="method__body">
                    <dl>
                      <div>
                        <dt>Direct savings</dt>
                        <dd>units × saving per unit</dd>
                      </div>
                      <div>
                        <dt>Financing savings</dt>
                        <dd>average capital × annual rate ÷ 100 × weeks ÷ 52</dd>
                      </div>
                      <div>
                        <dt>Combined potential benefit</dt>
                        <dd>direct + financing</dd>
                      </div>
                    </dl>
                    <p>
                      Compare equivalent scope and specification, validate programme and capital assumptions, and avoid
                      double-counting. Currency: EUR.
                    </p>
                  </div>
                </details>
                <p className="notice">
                  <svg aria-hidden="true">
                    <use href="#i-info" />
                  </svg>
                  Illustrative only – no guaranteed savings. A formal quote follows engineering review.
                </p>{" "}
                <span className="pending-tag">Savings methodology – awaiting ADDA approval</span>{" "}
              </div>
              <form className="calc" data-calc="" noValidate aria-labelledby="calc-title">
                <div className="calc__head">
                  <h3 id="calc-title" className="eyebrow eyebrow--muted">
                    Enter your project assumptions
                  </h3>
                  <div className="calc__actions">
                    {" "}
                    <button className="calc__link" type="button" data-calc-example="">
                      Load illustrative example
                    </button>{" "}
                    <button className="calc__link" type="reset" data-calc-reset="">
                      Clear
                    </button>{" "}
                  </div>
                </div>
                <p className="calc__flag" data-calc-flag="" hidden>
                  {" "}
                  <svg aria-hidden="true">
                    <use href="#i-info" />
                  </svg>{" "}
                  <span>
                    <strong>Illustrative example values</strong> from the ADDA strategy document – not confirmed ADDA
                    figures or project results.
                  </span>{" "}
                </p>
                <fieldset className="calc__fields">
                  {" "}
                  <legend className="visually-hidden">Project assumptions</legend>{" "}
                  <div className="calc__field">
                    {" "}
                    <label htmlFor="calc-units">Number of homes</label>{" "}
                    <div className="calc__input">
                      <input
                        id="calc-units"
                        name="units"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        data-calc-input="units"
                        data-example="100"
                        data-min="0"
                        data-decimals="0"
                        aria-describedby="err-units"
                      />
                    </div>{" "}
                    <input
                      className="calc__range"
                      type="range"
                      min="1"
                      max="1000"
                      step="1"
                      data-calc-range="units"
                      aria-label="Number of homes slider"
                      tabIndex={-1}
                    />{" "}
                    <p className="calc__error" id="err-units" data-calc-error="units" />
                  </div>
                  <div className="calc__field">
                    {" "}
                    <label htmlFor="calc-saving">Assumed saving per home</label>{" "}
                    <div className="calc__input">
                      <span className="calc__unit" aria-hidden="true">
                        €
                      </span>
                      <input
                        id="calc-saving"
                        name="saving"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        data-calc-input="saving"
                        data-example="5000"
                        data-min="0"
                        data-decimals="0"
                        aria-describedby="err-saving"
                      />
                    </div>{" "}
                    <input
                      className="calc__range"
                      type="range"
                      min="0"
                      max="30000"
                      step="250"
                      data-calc-range="saving"
                      aria-label="Saving per home slider"
                      tabIndex={-1}
                    />{" "}
                    <p className="calc__error" id="err-saving" data-calc-error="saving" />
                  </div>
                  <div className="calc__field">
                    {" "}
                    <label htmlFor="calc-weeks">Programme reduction (weeks)</label>{" "}
                    <div className="calc__input">
                      <input
                        id="calc-weeks"
                        name="weeks"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        data-calc-input="weeks"
                        data-example="8"
                        data-min="0"
                        data-decimals="1"
                        aria-describedby="err-weeks"
                      />
                      <span className="calc__unit" aria-hidden="true">
                        weeks
                      </span>
                    </div>{" "}
                    <input
                      className="calc__range"
                      type="range"
                      min="0"
                      max="52"
                      step="1"
                      data-calc-range="weeks"
                      aria-label="Programme reduction slider"
                      tabIndex={-1}
                    />{" "}
                    <p className="calc__error" id="err-weeks" data-calc-error="weeks" />
                  </div>
                  <div className="calc__field">
                    {" "}
                    <label htmlFor="calc-rate">Annual finance rate</label>{" "}
                    <div className="calc__input">
                      <input
                        id="calc-rate"
                        name="rate"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        data-calc-input="rate"
                        data-example="6"
                        data-min="0"
                        data-decimals="2"
                        aria-describedby="err-rate"
                      />
                      <span className="calc__unit" aria-hidden="true">
                        %
                      </span>
                    </div>{" "}
                    <input
                      className="calc__range"
                      type="range"
                      min="0"
                      max="15"
                      step="0.25"
                      data-calc-range="rate"
                      aria-label="Annual finance rate slider"
                      tabIndex={-1}
                    />{" "}
                    <p className="calc__error" id="err-rate" data-calc-error="rate" />
                  </div>
                  <div className="calc__field calc__field--wide">
                    {" "}
                    <label htmlFor="calc-capital">Average capital outstanding</label>{" "}
                    <div className="calc__input">
                      <span className="calc__unit" aria-hidden="true">
                        €
                      </span>
                      <input
                        id="calc-capital"
                        name="capital"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        data-calc-input="capital"
                        data-example="10000000"
                        data-min="0"
                        data-decimals="0"
                        aria-describedby="err-capital"
                      />
                    </div>{" "}
                    <input
                      className="calc__range"
                      type="range"
                      min="0"
                      max="50000000"
                      step="250000"
                      data-calc-range="capital"
                      aria-label="Average capital outstanding slider"
                      tabIndex={-1}
                    />{" "}
                    <p className="calc__error" id="err-capital" data-calc-error="capital" />
                  </div>
                </fieldset>
                <dl className="calc__results">
                  <div className="calc__result">
                    <dt>Direct savings</dt>
                    <dd data-calc-out="direct">—</dd>
                  </div>
                  <div className="calc__result">
                    <dt>Financing savings</dt>
                    <dd data-calc-out="finance">—</dd>
                  </div>
                  <div className="calc__result calc__result--total">
                    <dt>Combined potential benefit</dt>
                    <dd data-calc-out="total">—</dd>
                  </div>
                </dl>
                <p className="calc__status" data-calc-status="" role="status" aria-live="polite">
                  Enter all five assumptions to see potential results.
                </p>
                <div className="btn-row">
                  {" "}
                  <a className="btn btn--primary" href="/nomics/">
                    Calculate your savings{" "}
                    <svg aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </a>{" "}
                  <a className="btn btn--outline" href="/ask/">
                    Request a formal quote
                  </a>{" "}
                </div>
              </form>
            </div>
          </div>
        </section>
        {/* 8. PROJECTS (ADDA-DONE) – hidden until approved projects exist ===== */}
        <section
          className="section section--lg projects theme-light"
          id="projects"
          aria-labelledby="projects-title"
          data-gate="projects"
          hidden
        >
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">ADDA-DONE</p>
                <h2 id="projects-title">The proof is in the projects.</h2>
                <p className="lead">
                  See how timber engineering comes to life. Explore completed homes and developments, and find
                  inspiration for your own project.
                </p>
              </div>{" "}
              <a className="link-arrow" href="/done/">
                Explore projects{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
            <ul className="project-grid" role="list">
              {" "}
              <li>
                {" "}
                <article className="project-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Project photography – client input required</span>
                  </div>
                  <div className="project-card__body">
                    <h3>[Project title]</h3>
                    <div className="chip-list">
                      <span className="chip">[County]</span>
                      <span className="chip">[Units]</span>
                      <span className="chip">[Project type]</span>
                    </div>
                  </div>
                </article>{" "}
              </li>{" "}
              <li>
                {" "}
                <article className="project-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Project photography – client input required</span>
                  </div>
                  <div className="project-card__body">
                    <h3>[Project title]</h3>
                    <div className="chip-list">
                      <span className="chip">[County]</span>
                      <span className="chip">[Units]</span>
                    </div>
                  </div>
                </article>{" "}
              </li>{" "}
              <li>
                {" "}
                <article className="project-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Project photography – client input required</span>
                  </div>
                  <div className="project-card__body">
                    <h3>[Project title]</h3>
                    <div className="chip-list">
                      <span className="chip">[County]</span>
                      <span className="chip">[Units]</span>
                    </div>
                  </div>
                </article>{" "}
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* 9. TRUST & CREDIBILITY – the vision as editorial type =============== */}
        <section className="section section--lg trust theme-dark" id="trust" aria-labelledby="trust-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Our brand</p>
                <h2 id="trust-title">A brand with a purpose.</h2>
                <p className="lead">A construction technology brand, not simply a timber-frame supplier.</p>
              </div>
            </div>
            <p className="hc-vision" data-hc-vision="">
              <span className="hc-vision__label">Our vision:</span> to transform the way homes are designed, engineered
              and built – making high-quality, sustainable housing simpler, faster, more affordable and accessible.
            </p>
            <div className="trust-grid">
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
              <div className="trust-card">
                <p className="eyebrow">Six brand pillars</p>
                <ul className="pillar-list" role="list">
                  {" "}
                  <li>Innovation</li> <li>Speed</li> <li>Quality</li> <li>Sustainability</li> <li>Affordability</li>{" "}
                  <li>Customer empowerment</li>{" "}
                </ul>
              </div>
              <div className="trust-card">
                <p className="eyebrow eyebrow--pink">ADDA-QUAL</p>
                <h3>Excellence you can measure.</h3>
                <p>Quality starts with design and continues through manufacturing and installation.</p>
                <ol className="qual-steps" role="list">
                  {" "}
                  <li>Design</li> <li>Manufacture</li> <li>Installation</li>{" "}
                </ol>{" "}
                <span className="pending-tag">{"Certificates & test evidence – client input required"}</span>{" "}
                <a className="link-arrow" href="/qual/">
                  Request technical information{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
              </div>
            </div>
            {/* Testimonial – hidden until an approved testimonial exists */}
            <figure className="testimonial" data-gate="testimonial" hidden>
              {" "}
              <img
                src="/assets/img/brand/adda-smile.webp"
                width="184"
                height="170"
                loading="lazy"
                alt="ADDA customer satisfaction signature"
              />{" "}
              <div>
                {" "}
                <blockquote>
                  <p>[Approved customer testimonial]</p>
                </blockquote>{" "}
                <figcaption className="text-muted">[Name, role, company – with permission]</figcaption>
              </div>
            </figure>
          </div>
        </section>
        {/* 10. INNOVATION CENTRE (ADDA-ICE) – cinematic type and imagery (Motion Lab scene 5) */}
        <section className="hc-ice theme-dark" id="innovation" aria-labelledby="ice-title" data-hc-scene="innovation">
          <div className="container">
            <p className="eyebrow eyebrow--pink eyebrow--ruled">ADDA-ICE</p>
          </div>
          <h2 id="ice-title" className="hc-ice__type">
            {" "}
            <span className="hc-ice__big" data-hc-big="-1">
              Engineering
            </span>{" "}
            <span className="hc-ice__big hc-ice__big--pink" data-hc-big="1">
              the future.
            </span>{" "}
          </h2>
          <div className="container hc-ice__cinema">
            <figure className="media hc-ice__frame hc-ice__frame--a" data-hc-ice-shutter="">
              {" "}
              <img
                src="/assets/img/concept/concept-automation.webp"
                width="756"
                height="224"
                loading="lazy"
                decoding="async"
                alt="Concept image (not an ADDA facility): automated timber-frame manufacturing equipment"
                data-hc-ice-img=""
              />{" "}
              <span className="concept-label">Concept image</span>{" "}
            </figure>
            <figure className="media hc-ice__frame hc-ice__frame--b" data-hc-ice-depth="">
              {" "}
              <img
                src="/assets/img/concept/concept-engineers.webp"
                width="756"
                height="224"
                loading="lazy"
                decoding="async"
                alt="Concept image (not ADDA staff): two engineers reviewing a digital production screen"
              />{" "}
              <span className="concept-label">Concept image</span>{" "}
            </figure>
            <div className="hc-ice__status" aria-hidden="true">
              <span className="ice__status-dot" />
              Planned programme
            </div>
          </div>
          <div className="container hc-ice__content">
            <div className="hc-ice__intro">
              <p className="ice__h1 hc-ice__h">Innovation without limits.</p>
              <p>
                Our Innovation Centre of Excellence programme brings together digital engineering, manufacturing
                innovation and collaborative research to explore better ways to build.
              </p>
              <p className="notice">
                <svg aria-hidden="true">
                  <use href="#i-info" />
                </svg>
                ADDA-ICE is a planned programme. The physical Innovation Centre and the proposed 6,000 m² facility are
                future plans.
              </p>
              <div className="btn-row">
                {" "}
                <a className="btn btn--primary" href="/ice/">
                  Discover ADDA-ICE{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>{" "}
                <a className="btn btn--outline" href="/ask/">
                  Arrange a visit
                </a>{" "}
              </div>
            </div>
            <ul className="ice-topics hc-ice__topics" role="list">
              {" "}
              <li>
                <svg aria-hidden="true">
                  <use href="#i-robot" />
                </svg>
                {"Automation & robotics"}
              </li>{" "}
              <li>
                <svg aria-hidden="true">
                  <use href="#i-cube" />
                </svg>
                {"BIM, CAD & AI"}
              </li>{" "}
              <li>
                <svg aria-hidden="true">
                  <use href="#i-factory" />
                </svg>
                Virtual Factory
              </li>{" "}
              <li>
                <svg aria-hidden="true">
                  <use href="#i-layers" />
                </svg>
                {"Wall, floor & roof systems"}
              </li>{" "}
              <li>
                <svg aria-hidden="true">
                  <use href="#i-leaf" />
                </svg>
                {"Materials, energy, embodied carbon & waste"}
              </li>{" "}
              <li>
                <svg aria-hidden="true">
                  <use href="#i-people" />
                </svg>
                {"Research partnerships, workshops & demonstrations"}
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* 11. NEWS (ADDA-NOW) – hidden until approved content exists ========= */}
        <section
          className="section section--lg news theme-silver"
          id="news"
          aria-labelledby="news-title"
          data-gate="news"
          hidden
        >
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">ADDA-NOW</p>
                <h2 id="news-title">Shaping tomorrow, today.</h2>
                <p className="lead">
                  Go behind the scenes at ADDA. Discover project updates, engineering insights, innovation news and the
                  people helping shape a better way to build.
                </p>
              </div>{" "}
              <a className="link-arrow" href="/now/">
                See what is happening{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
            <ul className="news-grid" role="list">
              {" "}
              <li>
                <article className="news-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Image – client input required</span>
                  </div>
                  <div className="news-card__body">
                    <div className="news-card__meta">
                      <span className="chip chip--plain">Inside ADDA</span>
                      <span>[Date]</span>
                    </div>
                    <h3>[Article title]</h3>
                  </div>
                </article>
              </li>{" "}
              <li>
                <article className="news-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Video – client input required</span>
                  </div>
                  <div className="news-card__body">
                    <div className="news-card__meta">
                      <span className="chip chip--plain">ADDA in Action</span>
                      <span>[Date]</span>
                    </div>
                    <h3>[Video title]</h3>
                  </div>
                </article>
              </li>{" "}
              <li>
                <article className="news-card">
                  <div className="img-placeholder">
                    <span className="pending-tag">Image – client input required</span>
                  </div>
                  <div className="news-card__body">
                    <div className="news-card__meta">
                      <span className="chip chip--plain">ADDA Insights</span>
                      <span>[Date]</span>
                    </div>
                    <h3>[Article title]</h3>
                  </div>
                </article>
              </li>{" "}
            </ul>
          </div>
        </section>
        {/* 12. TEN SUB-BRAND TILES ============================================ */}
        <section className="section section--lg subbrands theme-dark" id="explore" aria-labelledby="explore-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Explore ADDA</p>
                <h2 id="explore-title">One brand. Ten extensions.</h2>
                <p className="lead">A clear purpose for every customer touchpoint.</p>
              </div>
            </div>
            <ul className="subbrand-grid" role="list" data-hc-spot="">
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
        {/* 13. FINAL CTA ====================================================== */}
        <section className="cta-band theme-dark" id="start" aria-labelledby="cta-title">
          <div className="container cta-band__inner">
            <div>
              <p className="eyebrow">Let's build something together.</p>
              <h2 id="cta-title" className="cta-band__title" data-hc-punch="">
                {" "}
                <span className="punchline">
                  <span className="nowrap">You: Design it.</span> <span className="nowrap">Cost it.</span>{" "}
                  <span className="punchline__we nowrap">
                    We Build it.
                    <img
                      className="cta-band__smile"
                      src="/assets/img/brand/adda-smile.webp"
                      width="184"
                      height="170"
                      loading="lazy"
                      alt=""
                    />
                  </span>
                </span>{" "}
              </h2>
              <p className="lead">
                Have a project in mind? Speak to our team about your development, architectural specification or future
                home.
              </p>
            </div>
            <div className="btn-row">
              {" "}
              <a className="btn btn--primary" href="/build/">
                Start building{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
              <a className="btn btn--outline" href="/ask/">
                Request a consultation
              </a>{" "}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
