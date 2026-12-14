export default function Instructors() {
  return (
    <section className="instructors page-container" aria-labelledby="instructors-title">
      <div className="instructors__card">
        <div className="instructors__image">
          <img
            src="/media/instructors.webp"
            alt="Best in class fitness instructors"
            width="1600"
            height="1067"
            loading="lazy"
          />
        </div>
        <div className="instructors__body">
          <h2 id="instructors-title">
            Best-in-Class
            <br /> Fitness Instructors
          </h2>
          <span className="eyebrow instructors__join">Join the Hustle</span>
          <p>
            New to Hulk Fit? You&rsquo;re in good hands. Our instructors cue every
            interval, offer options for every level, and help you feel confident fast. Let
            them know before class if you&rsquo;re brand new, coming back from time off, or
            working around an injury&mdash;they&rsquo;ll help you choose the right speeds,
            weights, and modifications.
          </p>
          <a className="btn btn--light" href="#">Book Your First Class</a>
        </div>
      </div>
    </section>
  );
}
