"use client";

import { useState } from "react";

const STUDIOS = ["Kottakkal — Puthur"];

export default function Newsletter() {
  const [firstName, setFirstName] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div className="newsletter__inner">
        <h3 id="newsletter-title">Newsletter Signup</h3>

        {sent ? (
          <p className="newsletter__success" role="status">
            Thank you! Your submission has been received!
          </p>
        ) : (
          <form
            className="newsletter__grid"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <div className="field">
              <label htmlFor="first-name">First Name*</label>
              <input id="first-name" name="firstName" type="text" placeholder="Type here" required />
            </div>
            <div className="field">
              <label htmlFor="last-name">Last Name*</label>
              <input id="last-name" name="lastName" type="text" placeholder="Type here" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email*</label>
              <input id="email" name="email" type="email" placeholder="Type here" required />
            </div>
            <div className="field">
              <label htmlFor="studio">Select Your Studio*</label>
              <select id="studio" name="studio" required defaultValue="">
                <option value="" disabled>Select an Option</option>
                {STUDIOS.map((studio) => (
                  <option key={studio} value={studio}>{studio}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>First Time to Hulk Fit?*</label>
              <div className="toggle" role="group" aria-label="First time to Hulk Fit">
                <button
                  type="button"
                  className={firstName ? "is-active" : ""}
                  aria-pressed={firstName}
                  onClick={() => setFirstName(true)}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className={!firstName ? "is-active" : ""}
                  aria-pressed={!firstName}
                  onClick={() => setFirstName(false)}
                >
                  No
                </button>
              </div>
            </div>
            <div className="newsletter__consent">
              <label>
                <input type="checkbox" required />
                <span>
                  I have read and agree to the{" "}
                  <a href="#">Privacy Policy</a>
                </span>
              </label>
            </div>
            <div className="newsletter__submit">
              <button className="btn" type="submit">Submit</button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
