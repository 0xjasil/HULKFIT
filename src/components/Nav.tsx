"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Location", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "The Workout", href: "#" },
  { label: "Hulk Fit X", href: "#" },
  { label: "Shop", href: "#" },
];

const MOBILE_LINKS = [
  { label: "Location", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "The Workout", href: "#" },
  { label: "Hulk Fit X", href: "#" },
  { label: "Shop", href: "#" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="header-inner">
          {/* Logo */}
          <a className="brand" href="/" aria-label="Hulk Fit home">
            <img
              src="/media/Neon HF Barbell Fitness Emblem.png"
              alt="Hulk Fit"
              width="88"
              height="88"
              className="brand-logo"
            />
          </a>

          {/* Desktop nav */}
          <nav className="primary-nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a className="nav-link" key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA buttons */}
          <div className="header-actions">
            <a className="btn btn--light btn--sm" href="#">
              Book Your First Class
            </a>
            <a className="btn btn--outline btn--sm" href="#">
              My Account
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="burger"
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M5.33 9.33a1.33 1.33 0 0 1 0-2.66h21.34a1.33 1.33 0 1 1 0 2.66H5.33ZM5.33 25.33a1.33 1.33 0 0 1 0-2.66h21.34a1.33 1.33 0 1 1 0 2.66H5.33ZM5.33 17.33a1.33 1.33 0 0 1 0-2.66h21.34a1.33 1.33 0 1 1 0 2.66H5.33Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`mobile-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="mobile-menu-head">
          <img
            src="/media/Neon HF Barbell Fitness Emblem.png"
            alt="Hulk Fit"
            style={{ width: 68, height: 68, objectFit: "contain" }}
          />
          <button
            className="mobile-close"
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            &#10005;
          </button>
        </div>

        <a className="btn" href="#">Book Your First Class</a>
        <a className="btn btn--outline" href="#">My Account</a>

        <nav className="mobile-menu-nav" aria-label="Mobile">
          {MOBILE_LINKS.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mobile-app-card">
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="app-card__brand">
              <img
                className="mobile-app-logo"
                src="/media/Neon HF Barbell Fitness Emblem.png"
                alt="Hulk Fit"
                style={{ width: 44, height: 44, objectFit: "contain" }}
              />
              <span>APP</span>
            </div>
            <p className="app-card__copy" style={{ fontSize: 13, maxWidth: 170 }}>
              <strong>The Best (Digital)</strong> Workout in the World — Now in Your Pocket.
            </p>
            <a className="text-link" href="#">
              Download the app
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none" aria-hidden="true">
                <path d="m1 1 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </div>
          <img src="/media/app.avif" alt="" aria-hidden="true" />
        </div>

        <div className="footer__social" style={{ marginTop: 20 }}>
          <a href="https://www.instagram.com/hulkfit_aj/" aria-label="Instagram">
            <img src="/media/ig.svg" alt="" />
          </a>
          <a href="#" aria-label="Facebook">
            <img src="/media/fb.svg" alt="" />
          </a>
        </div>
      </div>
    </>
  );
}
