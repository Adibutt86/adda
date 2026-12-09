export default function Footer() {
  return (
    <>
      {/* 14. FOOTER ============================================================ */}
      <footer className="site-footer" aria-labelledby="footer-title">
        <h2 id="footer-title" className="visually-hidden">
          ADDA site information
        </h2>
        <div className="container footer-main">
          <div className="footer-brand">
            {" "}
            <img
              src="/assets/img/brand/adda-logo-master-480.webp"
              width="480"
              height="160"
              loading="lazy"
              alt="ADDA"
            />{" "}
            <p className="motto">
              <span className="motto__a">Adda excellence</span> <span className="motto__b">Adda space</span>
            </p>
            <p>A construction technology brand, not simply a timber-frame supplier.</p>
            <ul className="social-list" role="list" aria-label="ADDA on social media">
              {" "}
              <li>
                <a href="#" data-pending="social" data-label="Instagram" aria-label="ADDA on Instagram">
                  <svg aria-hidden="true">
                    <use href="#i-instagram" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a href="#" data-pending="social" data-label="LinkedIn" aria-label="ADDA on LinkedIn">
                  <svg aria-hidden="true">
                    <use href="#i-linkedin" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a href="#" data-pending="social" data-label="YouTube" aria-label="ADDA on YouTube">
                  <svg aria-hidden="true">
                    <use href="#i-youtube" />
                  </svg>
                </a>
              </li>{" "}
              <li>
                <a href="#" data-pending="social" data-label="Facebook" aria-label="ADDA on Facebook">
                  <svg aria-hidden="true">
                    <use href="#i-facebook" />
                  </svg>
                </a>
              </li>{" "}
            </ul>
          </div>
          <details className="footer-group" open data-footer-group="">
            <summary>
              <span className="footer-title">Company</span>
            </summary>
            <ul className="footer-list" role="list">
              {" "}
              <li>
                <a href="/about/">About Us</a>
              </li>{" "}
              <li>
                <a href="/about/team/">Team</a>
              </li>{" "}
              <li>
                <a href="/benefits/">Benefits of ADDA</a>
              </li>{" "}
              <li>
                <a href="/projects/">Project Posts</a>
              </li>{" "}
              <li>
                <a href="/contact/">Contact Us</a>
              </li>{" "}
            </ul>
          </details>
          <details className="footer-group" open data-footer-group="">
            <summary>
              <span className="footer-title">Explore</span>
            </summary>
            <ul className="footer-list" role="list">
              {" "}
              <li>
                <a href="/build/">
                  <span className="sb sb--pink">Build</span>
                </a>
              </li>{" "}
              <li>
                <a href="/nomics/">
                  <span className="sb sb--gold">Nomics</span>
                </a>
              </li>{" "}
              <li>
                <a href="/ice/">
                  <span className="sb sb--pink">Ice</span>
                </a>
              </li>{" "}
              <li>
                <a href="/tek/">
                  <span className="sb sb--gold">Tek</span>
                </a>
              </li>{" "}
              <li>
                <a href="/difference/">
                  <span className="sb sb--pink">Difference</span>
                </a>
              </li>{" "}
            </ul>
          </details>
          <details className="footer-group" open data-footer-group="">
            <summary>
              <span className="footer-title">More</span>
            </summary>
            <ul className="footer-list" role="list">
              {" "}
              <li>
                <a href="/qual/">
                  <span className="sb sb--pink">Qual</span>
                </a>
              </li>{" "}
              <li>
                <a href="/done/">
                  <span className="sb sb--gold">Done</span>
                </a>
              </li>{" "}
              <li>
                <a href="/now/">
                  <span className="sb sb--pink">Now</span>
                </a>
              </li>{" "}
              <li>
                <a href="/me/">
                  <span className="sb sb--gold">Me</span>
                </a>
              </li>{" "}
              <li>
                <a href="/ask/">
                  <span className="sb sb--pink">Ask</span>
                </a>
              </li>{" "}
            </ul>
          </details>
          <details className="footer-group" open data-footer-group="">
            <summary>
              <span className="footer-title">Your project</span>
            </summary>
            <div className="footer-contact">
              <ul className="footer-list" role="list">
                {" "}
                <li>
                  <a href="/developers/">Developers</a>
                </li>{" "}
                <li>
                  <a href="/architects/">Architects</a>
                </li>{" "}
                <li>
                  <a href="/homeowners/">Homeowners</a>
                </li>{" "}
              </ul>{" "}
              <address>
                {" "}
                <p className="footer-title">Contact</p>{" "}
                <span className="footer-address">
                  Aghaclogha, Tydavnet,
                  <br />
                  Co. Monaghan, H18 WF89
                </span>
                <a className="footer-address__link" href="mailto:info@addabuild.ie">
                  info@addabuild.ie
                </a>
                <a className="footer-address__link" href="tel:+353862657026">
                  Adrian +353 86 265 7026
                </a>
                <a className="footer-address__link" href="tel:+353862105245">
                  Damien +353 86 210 5245
                </a>{" "}
              </address>{" "}
              <a className="link-arrow" href="/ask/">
                Request a consultation{" "}
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>{" "}
            </div>
          </details>
        </div>
        <div className="container footer-bottom">
          <p>
            © <span data-year="">2026</span> ADDA Timber Engineering. All rights reserved.
          </p>
          <ul className="footer-legal" role="list">
            {" "}
            <li>
              <a href="/privacy/">Privacy</a>
            </li>{" "}
            <li>
              <a href="/cookies/">Cookies</a>
            </li>{" "}
            <li>
              <a href="/accessibility/">Accessibility</a>
            </li>{" "}
          </ul>
        </div>
      </footer>
      {/* Sticky mobile CTA (19px label → white on pink) */}
      <div className="sticky-cta" data-sticky-cta="">
        {" "}
        <a className="btn btn--primary" href="/build/">
          Start building{" "}
          <svg aria-hidden="true">
            <use href="#i-arrow" />
          </svg>
        </a>{" "}
      </div>
      {/* Dialog for pages in the next development phase / pending client links */}
      <dialog className="dialog" id="route-dialog" aria-labelledby="route-dialog-title" data-route-dialog="">
        <div className="dialog__inner">
          {" "}
          <button className="dialog__close" type="button" aria-label="Close" data-dialog-close="">
            <svg className="icon" aria-hidden="true">
              <use href="#i-close" />
            </svg>
          </button>{" "}
          <p className="eyebrow" data-dialog-eyebrow="">
            Next development phase
          </p>
          <h2 className="dialog__title" id="route-dialog-title" data-dialog-title="">
            ADDA-BUILD
          </h2>
          <p className="dialog__tagline" data-dialog-tagline="">
            Bring your vision to life.
          </p>
          <p data-dialog-text="">
            This page is part of the next development phase. The homepage is the first approved page of the new ADDA
            website.
          </p>
          <div className="btn-row">
            {" "}
            <button className="btn btn--primary btn--sm" type="button" data-dialog-close="">
              Continue exploring
            </button>{" "}
          </div>
        </div>
      </dialog>
    </>
  );
}
