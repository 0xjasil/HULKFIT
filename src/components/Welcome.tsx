export default function Welcome() {
  return (
    <section className="welcome" aria-label="Welcome to Hulk Fit">
      {/* Desktop: full-width background image with overlay text */}
      <div className="welcome__inner">
        <div className="welcome__bg-wrap">
          <img
            src="/media/Hulk Fit Neon Gym Emblem.png"
            alt=""
            aria-hidden="true"
            className="welcome__bg-img"
          />
          <div className="welcome__bg-overlay" aria-hidden="true" />
        </div>
        <h2 className="welcome__heading">Welcome to Hulk Fit</h2>
      </div>

      {/* Mobile */}
      <div className="welcome__mobile">
        <div className="welcome__mobile-img-wrap">
          <img
            src="/media/Hulk Fit Neon Gym Emblem.png"
            alt="Hulk Fit Neon Gym Emblem"
            width="340"
            height="340"
            className="welcome__mobile-emblem"
          />
          <div className="welcome__bg-overlay" aria-hidden="true" />
        </div>
        <h2>Welcome to<br />Hulk Fit</h2>
      </div>
    </section>
  );
}
