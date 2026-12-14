export default function Hero() {
  return (
    <section className="hero" aria-label="Find your nearest Hulk Fit studio">
      <div className="hero__media">
        <video autoPlay loop muted playsInline aria-hidden="true">
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__title-col">
          <h1>The Best Workout in the World&trade;</h1>
        </div>

        <div className="hero__search">
          <div className="hero__search-head">
            <h2>Find a Studio</h2>
          </div>
          <p className="hero__search-copy">
            One location in Kottakkal, Kerala. Find us on Malappuram Road, near the
            Indian Oil petrol pump.
          </p>
          <a
            className="btn"
            href="https://www.google.com/maps/search/?api=1&query=Puthur+Malappuram+Road+Kottakkal+Kerala+676503"
            target="_blank"
            rel="noopener noreferrer"
          >
            Find a Studio
          </a>
        </div>
      </div>
    </section>
  );
}
