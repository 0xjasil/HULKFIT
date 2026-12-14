export default function WorkoutSplit() {
  return (
    <section className="workout-split" aria-labelledby="workout-title">
      <div className="workout-split__inner">
        <h2 id="workout-title">
          Run <span>X</span> Lift
        </h2>
        <p className="workout-split__sub">Instructor led, driven by you.</p>

        <div className="workout-cards">
          <article className="workout-card">
            <div className="workout-card__image">
              <img src="/media/run.webp" alt="Run" width="1440" height="960" loading="lazy" />
            </div>
            <div className="workout-card__body">
              <div className="workout-card__title-row">
                <h3 className="workout-card__title">Run</h3>
                <span className="tag">Cardio</span>
              </div>
              <p className="workout-card__sub">Interval Cardio</p>
              <p className="workout-card__text">
                Go at your pace on top-of-the-line Woodway treadmills with instructors
                leading you every step. Walk, jog, run, or sprint - the class is yours. If
                running isn&rsquo;t for you, opt for a double floor spot. You&rsquo;ll spend
                the whole class strength training on the floor.
              </p>
            </div>
          </article>

          <article className="workout-card">
            <div className="workout-card__image">
              <img src="/media/lift.webp" alt="Lift" width="1440" height="960" loading="lazy" />
            </div>
            <div className="workout-card__body">
              <div className="workout-card__title-row">
                <h3 className="workout-card__title">Lift</h3>
                <span className="tag">Strength</span>
              </div>
              <p className="workout-card__sub">Strength Training</p>
              <p className="workout-card__text">
                Build muscle consistently and effectively with weights and bodyweight
                moves through the expert direction of our instructors. Our weekly
                schedule takes you through a daily muscle focus that targets different
                parts of your body for a balanced training regimen.
              </p>
            </div>
          </article>

          <p className="pro-tip">
            <strong>Pro Tip:</strong> If you prefer not to run, skip the treadmill and book
            a double floor spot.
          </p>
        </div>
      </div>
    </section>
  );
}
