const LINK_COLUMNS = [
  [
    { label: "About Us", href: "#" },
    { label: "Classes", href: "#" },
    { label: "Hulk Fit X", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
  ],
  [
    { label: "Community Events", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "Corporate Events", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Franchise", href: "#" },
  ],
  [
    { label: "Fuel Bar", href: "#" },
    { label: "Gift Cards", href: "#" },
    { label: "Global Expansion", href: "#" },
    { label: "Instructors", href: "#" },
    { label: "Loyalty", href: "#" },
  ],
  [
    { label: "Accessibility", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__grid">
          {/* Brand column */}
          <div className="footer__brand">
            <a className="footer__logo" href="/" aria-label="Hulk Fit home">
              <img
                src="/media/Neon HF Barbell Fitness Emblem.png"
                alt="Hulk Fit"
                width="64"
                height="64"
              />
            </a>
            <div className="footer__actions">
              <a className="btn btn--light" href="#">My Account</a>
              <a className="btn btn--outline" href="#">Book Your First Class</a>
            </div>
          </div>

          {/* Link columns */}
          <nav className="footer__links" aria-label="Footer">
            {LINK_COLUMNS.map((column, index) => (
              <div className="footer__links__column" key={index}>
                {column.map((link) => (
                  <a key={link.label} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </nav>

          {/* App card */}
          <div className="app-card">
            <div className="app-card__brand">
              <img
                src="/media/Neon HF Barbell Fitness Emblem.png"
                alt="Hulk Fit"
                style={{ width: 44, height: 44, objectFit: "contain" }}
              />
              <span>APP</span>
            </div>
            <p className="app-card__copy">
              <strong>The Best (Digital)</strong> Workout in the World — Now in Your Pocket.
            </p>
            <div className="app-card__stores">
              <a className="store-badge" href="#" aria-label="Download on the App Store">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.36 12.76c-.02-2.1 1.72-3.11 1.8-3.16-.98-1.43-2.5-1.63-3.04-1.65-1.3-.13-2.53.76-3.19.76-.66 0-1.67-.74-2.74-.72-1.41.02-2.71.82-3.44 2.08-1.47 2.55-.37 6.33 1.05 8.4.7 1.01 1.53 2.14 2.62 2.1 1.05-.04 1.45-.68 2.72-.68s1.63.68 2.74.66c1.13-.02 1.85-1.03 2.54-2.04.8-1.17 1.13-2.3 1.15-2.36-.03-.01-2.2-.85-2.21-3.39ZM14.27 6.02c.58-.7.97-1.67.86-2.64-.84.03-1.85.56-2.45 1.26-.54.62-1.01 1.6-.88 2.55.93.07 1.89-.47 2.47-1.17Z" />
                </svg>
                <span>Download on the<b>App Store</b></span>
              </a>
              <a className="store-badge" href="#" aria-label="Get it on Google Play">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3.6 2.4 14 12 3.6 21.6c-.36-.2-.6-.58-.6-1.05V3.45c0-.47.24-.85.6-1.05ZM15.46 13.46l2.6 2.6-11.8 6.72 9.2-9.32ZM18.06 8l2.98 1.7c.72.4.72 1.4 0 1.8l-2.98 1.7-2.86-2.6L18.06 8ZM6.26 1.22l11.8 6.72-2.6 2.6-9.2-9.32Z" />
                </svg>
                <span>GET IT ON<b>Google Play</b></span>
              </a>
            </div>
            <img className="app-card__phone" src="/media/app.avif" alt="" aria-hidden="true" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <div className="language">
            <span>Language</span>
            <label className="sr-only" htmlFor="language">Select language</label>
            <select id="language" defaultValue="en">
              <option value="en">English</option>
              <option value="ar">Arabic</option>
              <option value="fr">French</option>
            </select>
          </div>

          <div className="footer__social">
            <a href="https://www.instagram.com/hulkfit_aj/" aria-label="Instagram">
              <img src="/media/ig.svg" alt="" />
            </a>
            <a href="#" aria-label="Facebook">
              <img src="/media/fb.svg" alt="" />
            </a>
          </div>

          <p className="copyright">&copy; Hulk Fit 2026</p>
        </div>
      </div>
    </footer>
  );
}
