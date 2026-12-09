export default function Header() {
  return (
    <>
      {/* Icon sprite ============================================================ */}{" "}
      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" d="M4 12h15M13 6l6 6-6 6" />
        </symbol>
        <symbol id="i-chevron" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" d="m6 9 6 6 6-6" />
        </symbol>
        <symbol id="i-user" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
          </g>
        </symbol>
        <symbol id="i-info" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9.5" />
            <path d="M12 11v6M12 7.2v.6" strokeLinecap="round" />
          </g>
        </symbol>
        <symbol id="i-close" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth="2.2" d="M6 6l12 12M18 6 6 18" />
        </symbol>
        <symbol id="i-instagram" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
          </g>
        </symbol>
        <symbol id="i-linkedin" viewBox="0 0 24 24">
          <g fill="currentColor">
            <rect x="3" y="9" width="4" height="12" />
            <circle cx="5" cy="4.8" r="2.2" />
            <path d="M10 9h3.8v1.8c.6-1.1 2-2.1 4.1-2.1 3.3 0 4.1 2.1 4.1 5V21h-4v-6.4c0-1.6-.4-2.7-1.9-2.7-1.6 0-2.1 1.2-2.1 2.8V21h-4z" />
          </g>
        </symbol>
        <symbol id="i-youtube" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.8 12 4.8 12 4.8s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1.2 12a29 29 0 0 0 .3 4.8 2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2 29 29 0 0 0 .3-4.8 29 29 0 0 0-.3-4.8zM9.8 15.1V8.9l5.6 3.1z"
          />
        </symbol>
        <symbol id="i-facebook" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"
          />
        </symbol>
        <symbol id="i-mail" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" />
            <path d="m3 6 9 7 9-7" />
          </g>
        </symbol>
        <symbol id="i-play" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" />
            <path d="M10 8.5v7l6-3.5z" fill="currentColor" />
          </g>
        </symbol>
        {/* ADDA-ICE topic icons */}
        <symbol id="i-robot" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M4 21h9M6.5 21v-3h4v3" />
            <circle cx="8.5" cy="15.5" r="1.6" />
            <path d="m9.6 14.4 4.6-5.6M14.6 7.6l4.4 1.8M19 9.4V13" />
            <circle cx="14.4" cy="8.1" r="1.6" />
            <path d="M17.5 13h3" />
          </g>
        </symbol>
        <symbol id="i-cube" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4z" />
            <path d="m4 7.4 8 4.6 8-4.6M12 12v9.2" />
          </g>
        </symbol>
        <symbol id="i-factory" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17z" />
            <path d="M7 17h2M12 17h2M16.5 17h2" />
          </g>
        </symbol>
        <symbol id="i-layers" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M3 10 12 3l9 7" />
            <path d="M5 9v12h14V9" />
            <path d="M5 15h14M9 9v12M15 9v12" />
          </g>
        </symbol>
        <symbol id="i-leaf" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
            <path d="M5 19 13 11" />
          </g>
        </symbol>
        <symbol id="i-people" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="8" cy="8" r="3" />
            <circle cx="16.5" cy="9" r="2.5" />
            <path d="M2.5 20c0-3.5 2.5-5.5 5.5-5.5s5.5 2 5.5 5.5M14 14.6c.8-.4 1.6-.6 2.5-.6 2.7 0 5 1.8 5 5" />
          </g>
        </symbol>
      </svg>{" "}
      <a className="skip-link" href="#main">
        Skip to content
      </a>{" "}
      {/* 1. HEADER ============================================================= */}{" "}
      <header className="site-header" data-header="">
        <div className="container site-header__inner">
          {" "}
          <a className="brand" href="/" aria-label="ADDA – home">
            {" "}
            <img
              src="/assets/img/brand/adda-logo-master-480.webp"
              srcSet="/assets/img/brand/adda-logo-master-480.webp 480w, /assets/img/brand/adda-logo-master-768.webp 768w"
              sizes="186px"
              width="186"
              height="62"
              alt="ADDA"
            />{" "}
          </a>{" "}
          <nav className="primary-nav" aria-label="Main">
            <ul className="primary-nav__list" role="list">
              {" "}
              <li>
                <a className="primary-nav__link" href="/">
                  Home
                </a>
              </li>{" "}
              <li className="has-dropdown has-dropdown--split" data-dropdown="">
                {" "}
                <a className="primary-nav__link primary-nav__link--split" href="/about/">
                  About Us
                </a>{" "}
                <button
                  className="primary-nav__link primary-nav__chevron"
                  type="button"
                  aria-expanded="false"
                  aria-controls="about-menu"
                  aria-label="About Us submenu"
                >
                  <svg aria-hidden="true">
                    <use href="#i-chevron" />
                  </svg>
                </button>{" "}
                <div className="dropdown dropdown--narrow" id="about-menu" hidden>
                  <ul className="dropdown__list" role="list">
                    {" "}
                    <li>
                      <a className="dropdown__link" href="/about/team/">
                        <span className="sb sb--gold">Team</span>
                        <span className="dropdown__tag">The people behind ADDA.</span>
                        <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                      </a>
                    </li>{" "}
                    <li>
                      <a className="dropdown__link" href="/benefits/">
                        <span className="sb sb--pink">Benefits of ADDA</span>
                        <span className="dropdown__tag">Why build with ADDA.</span>
                        <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                      </a>
                    </li>{" "}
                    <li>
                      <a className="dropdown__link" href="/projects/">
                        <span className="sb sb--gold">Projects</span>
                        <span className="dropdown__tag">From the site and factory.</span>
                        <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                      </a>
                    </li>{" "}
                  </ul>
                </div>{" "}
              </li>{" "}
              <li>
                <a className="primary-nav__link" href="/difference/">
                  Difference
                </a>
              </li>{" "}
              <li>
                <a className="primary-nav__link" href="/contact/">
                  Contact Us
                </a>
              </li>{" "}
              <li className="has-dropdown" data-dropdown="">
                {" "}
                <button className="primary-nav__link" type="button" aria-expanded="false" aria-controls="more-menu">
                  {" "}
                  Explore{" "}
                  <svg aria-hidden="true">
                    <use href="#i-chevron" />
                  </svg>{" "}
                </button>{" "}
                <div className="dropdown" id="more-menu" hidden>
                  <ul className="dropdown__list" role="list">
                    {" "}
                    <li>
                      <a className="dropdown__link" href="/build/">
                        <span className="sb sb--pink">Build</span>
                        <span className="dropdown__tag">Bring your vision to life.</span>
                        <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                      </a>
                    </li>{" "}
                    <li>
                      <a className="dropdown__link" href="/nomics/">
                        <span className="sb sb--gold">Nomics</span>
                        <span className="dropdown__tag">The economics of building smarter.</span>
                        <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                      </a>
                    </li>{" "}
                    <li>
                      <a className="dropdown__link" href="/ice/">
                        <span className="sb sb--pink">Ice</span>
                        <span className="dropdown__tag">Engineering the future.</span>
                        <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                      </a>
                    </li>{" "}
                    <li>
                      <a className="dropdown__link" href="/tek/">
                        <span className="sb sb--gold">Tek</span>
                        <span className="dropdown__tag">Technology meets construction.</span>
                        <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                      </a>
                    </li>{" "}
                    <li>
                      <a className="dropdown__link" href="/qual/">
                        <span className="sb sb--pink">Qual</span>
                        <span className="dropdown__tag">Excellence you can measure.</span>
                        <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                      </a>
                    </li>{" "}
                    <li>
                      <a className="dropdown__link" href="/done/">
                        <span className="sb sb--gold">Done</span>
                        <span className="dropdown__tag">The proof is in the projects.</span>
                        <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                      </a>
                    </li>{" "}
                    <li>
                      <a className="dropdown__link" href="/now/">
                        <span className="sb sb--pink">Now</span>
                        <span className="dropdown__tag">Shaping tomorrow, today.</span>
                        <svg aria-hidden="true"><use href="#i-arrow" /></svg>
                      </a>
                    </li>{" "}
                  </ul>
                </div>{" "}
              </li>{" "}
            </ul>
          </nav>
          <div className="header-actions">
            {" "}
            <a className="header-link" href="/me/">
              <svg aria-hidden="true">
                <use href="#i-user" />
              </svg>
              Me
            </a>{" "}
            <a className="header-link" href="/ask/">
              Ask
            </a>{" "}
            {/* 15px label → graphite text on pink (approved rule) */}{" "}
            <a className="btn btn--primary btn--sm" href="/build/">
              Start building
            </a>{" "}
            <button
              className="menu-toggle"
              type="button"
              aria-expanded="false"
              aria-controls="mobile-menu"
              aria-label="Open menu"
              data-menu-toggle=""
            >
              {" "}
              <span className="menu-toggle__bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>{" "}
            </button>{" "}
          </div>
        </div>
      </header>
      {/* Mobile menu */}
      <div className="mobile-menu" id="mobile-menu" hidden data-mobile-menu="">
        <div className="container mobile-menu__inner">
          <div className="mobile-menu__group">
            <p className="eyebrow mobile-menu__label">Company</p>
            <ul className="mobile-menu__list" role="list">
              {" "}
              <li>
                <a className="mobile-menu__link" href="/">
                  <span className="sb sb--pink">Home</span>
                  <span className="dropdown__tag">Back to the start.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/about/">
                  <span className="sb sb--gold">About Us</span>
                  <span className="dropdown__tag">Who we are.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link mobile-menu__link--sub" href="/about/team/">
                  <span className="sb sb--gold">Team</span>
                  <span className="dropdown__tag">The people behind ADDA.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link mobile-menu__link--sub" href="/benefits/">
                  <span className="sb sb--gold">Benefits of ADDA</span>
                  <span className="dropdown__tag">Why build with ADDA.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link mobile-menu__link--sub" href="/projects/">
                  <span className="sb sb--gold">Projects</span>
                  <span className="dropdown__tag">From the site and factory.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/difference/">
                  <span className="sb sb--pink">Difference</span>
                  <span className="dropdown__tag">Why build any other way?</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/contact/">
                  <span className="sb sb--pink">Contact Us</span>
                  <span className="dropdown__tag">Get in touch.</span>
                </a>
              </li>{" "}
            </ul>
          </div>
          <div className="mobile-menu__group">
            <p className="eyebrow mobile-menu__label">Explore ADDA</p>
            <ul className="mobile-menu__list" role="list">
              {" "}
              <li>
                <a className="mobile-menu__link" href="/build/">
                  <span className="sb sb--pink">Build</span>
                  <span className="dropdown__tag">Bring your vision to life.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/nomics/">
                  <span className="sb sb--gold">Nomics</span>
                  <span className="dropdown__tag">The economics of building smarter.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/ice/">
                  <span className="sb sb--pink">Ice</span>
                  <span className="dropdown__tag">Engineering the future.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/tek/">
                  <span className="sb sb--gold">Tek</span>
                  <span className="dropdown__tag">Technology meets construction.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/qual/">
                  <span className="sb sb--pink">Qual</span>
                  <span className="dropdown__tag">Excellence you can measure.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/done/">
                  <span className="sb sb--gold">Done</span>
                  <span className="dropdown__tag">The proof is in the projects.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/now/">
                  <span className="sb sb--pink">Now</span>
                  <span className="dropdown__tag">Shaping tomorrow, today.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/me/">
                  <span className="sb sb--gold">Me</span>
                  <span className="dropdown__tag">Your project. Your space.</span>
                </a>
              </li>{" "}
              <li>
                <a className="mobile-menu__link" href="/ask/">
                  <span className="sb sb--pink">Ask</span>
                  <span className="dropdown__tag">Let's build something together.</span>
                </a>
              </li>{" "}
            </ul>
          </div>
          <div className="mobile-menu__group">
            <p className="eyebrow mobile-menu__label">What are you building?</p>
            <ul className="mobile-menu__audiences" role="list">
              {" "}
              <li>
                <a href="/developers/">
                  Developers{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a href="/architects/">
                  Architects{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a href="/homeowners/">
                  Homeowners{" "}
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </li>{" "}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
