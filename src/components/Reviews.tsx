"use client";

import { useRef, useState } from "react";

const REVIEWS = [
  {
    name: "Andrew",
    image: "/media/testimonial-1.avif",
    text: "The best workout around! I love Hulk Fit. It can be intimidating to go to a new gym, but because Hulk Fit fosters such a wonderful sense of community I\u2019ve always felt welcomed.",
  },
  {
    name: "James S",
    image: "/media/testimonial-2.avif",
    text: "Great clubs, great vibes and community. When you think you can't go to a class or make it through before you know it the music and instructors have you hitting above your best. Highly recommend.",
  },
  {
    name: "Hajar Amazigh",
    image: "/media/testimonial-3.avif",
    text: "Hulk Fit is honestly the perfect place for anyone who wants to train effectively in a short time and really feel the results! The energy, the music, and the professionalism of the coaches make all the difference.",
  },
];

export default function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    setActive(index);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  return (
    <section className="reviews page-container" aria-labelledby="reviews-title">
      <h2 id="reviews-title">What Our Members Say</h2>
      <p className="reviews__sub">
        Real stories from the Hulk Fit community.
      </p>

      <div
        className="reviews__track"
        ref={trackRef}
        onScroll={(event) => {
          const el = event.currentTarget;
          const cards = [...el.children] as HTMLElement[];
          const center = el.scrollLeft + el.clientWidth / 2;
          let closest = 0;
          let distance = Infinity;
          cards.forEach((card, index) => {
            const d = Math.abs(card.offsetLeft + card.clientWidth / 2 - center);
            if (d < distance) {
              distance = d;
              closest = index;
            }
          });
          setActive(closest);
        }}
      >
        {REVIEWS.map((review) => (
          <article
            className="review-card"
            key={review.name}
            style={{ backgroundImage: `url(${review.image})` }}
          >
            <div className="review-card__stars" aria-label="5 out of 5 stars">
              &#9733;&#9733;&#9733;&#9733;&#9733;
            </div>
            <p className="review-card__text">{review.text}</p>
            <p className="review-card__author">{review.name}</p>
          </article>
        ))}
      </div>

      <div className="reviews__dots">
        {REVIEWS.map((review, index) => (
          <button
            key={review.name}
            type="button"
            className={`reviews__dot${active === index ? " is-active" : ""}`}
            aria-label={`Show review ${index + 1}`}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  );
}
