export default function RedRoom() {
  return (
    <section className="red-room" aria-labelledby="red-room-title">
      <div className="red-room__notch" aria-hidden="true" />
      <div className="red-room__inner">
        <span className="eyebrow">The Green Room</span>
        <h2 id="red-room-title">
          What to Expect in
          <br /> Your First Workout
        </h2>
        <p>The lights, the music, the people — the entire experience is unparalleled.</p>
        <div className="red-room__video">
          <video autoPlay loop muted playsInline aria-hidden="true">
            <source src="/media/hero.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
