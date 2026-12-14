export default function Amenities() {
  return (
    <section className="amenities page-container" aria-labelledby="amenities-title">
      <span className="eyebrow">More Than Just a Workout</span>
      <h2 id="amenities-title">
        You&rsquo;re Exactly Where
        <br /> You Need to Be
      </h2>

      <div className="amenities__grid">
        <article className="amenity-card">
          <div className="amenity-card__image">
            <img src="/media/fuel-bar.webp" alt="Fuel Bar" width="715" height="357" />
          </div>
          <div className="amenity-card__body">
            <h3>Fuel Bar</h3>
            <p>
              Real nutrition, unreal convenience. The Hulk Fit Fuel Bar offers
              high-performance shakes and supplements that power your body without slowing
              down your life. PRO TIP: Pre-order your shake before class so it&apos;s
              waiting for you once you&rsquo;re done.
            </p>
          </div>
        </article>

        <article className="amenity-card">
          <div className="amenity-card__image">
            <img src="/media/locker-rooms.webp" alt="Locker Rooms" width="715" height="357" />
          </div>
          <div className="amenity-card__body">
            <h3>Locker Rooms</h3>
            <p>
              Private showers, plush towels, and Dyson hair dryers. Enjoy premium
              products including: Hand Wash, Hand Lotion, Detox Shampoo, Hair
              Conditioner, Body Cleanser, and Face Cleanser.
            </p>
          </div>
        </article>

        <article className="amenity-card">
          <div className="amenity-card__image">
            <img src="/media/shop.webp" alt="The Hulk Fit Shop" width="715" height="357" />
          </div>
          <div className="amenity-card__body">
            <h3>The Hulk Fit Shop</h3>
            <p>
              From iconic Hulk Fit apparel to exclusive collaborations, the
              Hulk Fit Shop brings Green Room power into your daily life.
            </p>
            <a className="text-link" href="#">
              Explore The Hulk Fit Shop
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none" aria-hidden="true">
                <path d="m1 1 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </div>
        </article>
      </div>

      <div className="amenities__cta">
        <a className="btn" href="#">Explore All Amenities</a>
      </div>
    </section>
  );
}
