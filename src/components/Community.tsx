const STEPS = [
  {
    title: "A Simple Format",
    text: "You'll rotate between treadmill and floor (or choose Double Floor). The instructor guides every interval.",
  },
  {
    title: "Go at your pace",
    text: "Walk, jog, or run. Lift lighter or heavier. Options and modifications are always available.",
  },
  {
    title: "High energy, inclusive community",
    text: "Once you make it to the Green Room, you have the support of an entire community to keep you motivated.",
  },
];

export default function Community() {
  return (
    <section className="community page-container" aria-labelledby="community-title">
      <h2 id="community-title">
        High Energy,
        <br /> Inclusive Community
      </h2>

      <div className="community__timeline">
        {STEPS.map((step) => (
          <div className="timeline-item" key={step.title}>
            <span className="timeline-item__dot" aria-hidden="true" />
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>

      <div className="community__cta">
        <a className="btn" href="#">Book Your First Class</a>
        <a className="text-link" href="#">
          Learn more about the workout
          <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true">
            <path d="m1 1 6 6-6 6" stroke="currentColor" strokeWidth="2" />
          </svg>
        </a>
      </div>
    </section>
  );
}
