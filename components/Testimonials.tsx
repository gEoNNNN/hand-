"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/content";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[index];

  const goPrevious = () => setIndex((value) => (value - 1 + total) % total);
  const goNext = () => setIndex((value) => (value + 1) % total);

  return (
    <section className="section testimonialsSection" aria-labelledby="testimonials-title">
      <div className="container testimonialsGrid">
        <div className="testimonialsIntro">
          <p className="eyebrow">Purtate cu drag</p>
          <h2 id="testimonials-title" className="sectionTitle">
            Cuvinte care ne <em>țin de cald.</em>
          </h2>
          <p className="sectionLead">
            Peste 1.200 de femei din Moldova, România și diaspora au ales să poarte tradiția mai
            departe. Iată ce ne scriu.
          </p>

          <div
            className="ratingSummary"
            role="img"
            aria-label="Evaluare medie 4,9 din 5, peste 180 de recenzii verificate"
          >
            <span className="ratingScore" aria-hidden="true">
              4,9
            </span>
            <div>
              <span className="stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <p>din 5 · 180+ recenzii verificate</p>
            </div>
          </div>
        </div>

        <div className="testimonialCard">
          <div className="testimonialTop">
            <span className="quoteMark" aria-hidden="true">
              „
            </span>
            <p className="testimonialCounter" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
              <span>/</span>
              {String(total).padStart(2, "0")}
            </p>
          </div>

          <figure className="testimonialFigure" key={index} aria-live="polite">
            <div className="stars testimonialStars" role="img" aria-label="5 din 5 stele">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star
                  key={starIndex}
                  size={14}
                  fill="currentColor"
                  strokeWidth={0}
                  aria-hidden="true"
                />
              ))}
            </div>
            <blockquote className="testimonialQuote">
              <p>„{current.quote}”</p>
            </blockquote>
            <figcaption className="testimonialAuthor">
              <span className="authorAvatar" aria-hidden="true">
                {current.initials}
              </span>
              <span>
                <cite className="authorName">{current.name}</cite>
                <span className="authorMeta">
                  {current.city} · a purtat {current.product}
                </span>
              </span>
            </figcaption>
          </figure>

          <div className="testimonialControls">
            <div className="testimonialDots" role="group" aria-label="Alege recenzia">
              {TESTIMONIALS.map((testimonial, dotIndex) => (
                <button
                  key={testimonial.name}
                  type="button"
                  className={`testimonialDot${dotIndex === index ? " isActive" : ""}`}
                  aria-label={`Vezi recenzia ${dotIndex + 1} din ${total}`}
                  aria-current={dotIndex === index ? "true" : undefined}
                  onClick={() => setIndex(dotIndex)}
                />
              ))}
            </div>
            <div className="testimonialArrows">
              <button
                type="button"
                className="iconButton testimonialArrow"
                aria-label="Recenzia anterioară"
                onClick={goPrevious}
              >
                <ArrowLeft size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="iconButton testimonialArrow"
                aria-label="Recenzia următoare"
                onClick={goNext}
              >
                <ArrowRight size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
