"use client";

import { useState } from "react";
import AnimateOnScroll from "./AnimateOnScroll";

const testimonials = [
  {
    name: "Ayesha & Bilal Malik",
    role: "Wedding Reception",
    text: "Masters Kitchen made our wedding day absolutely magical. The food was beyond exceptional, and every guest commented on how incredible the experience was. They truly went above and beyond.",
    rating: 5,
  },
  {
    name: "Usman Tariq",
    role: "Corporate Gala",
    text: "We've hired Masters Kitchen for three consecutive annual galas, and they never fail to impress. Their attention to detail and ability to scale without losing quality is remarkable.",
    rating: 5,
  },
  {
    name: "Fatima Hussain",
    role: "Birthday Celebration",
    text: "From the initial consultation to the last plate served, everything was perfect. The team understood our vision and executed it flawlessly. Our guests are still talking about the food!",
    rating: 5,
  },
  {
    name: "Hassan & Sana Sheikh",
    role: "Anniversary Dinner",
    text: "An intimate dinner for 40 guests turned into the most memorable evening of our lives. The multi-course menu was curated with such thought and precision. Truly world-class.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-gold"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll animation="fade-in-up">
          <div className="text-center mb-16">
            <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
              Client Love
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl text-dark font-bold mt-4 mb-6">
              What People <span className="text-gold italic">Say</span>
            </h2>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll animation="fade-in-up" delay={200}>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-dark/5 relative">
              <svg
                className="absolute top-8 left-8 w-12 h-12 text-gold/20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11h4v10H0z" />
              </svg>

              <div className="relative z-10">
                <Stars count={testimonials[current].rating} />
                <p className="font-[family-name:var(--font-heading)] text-xl md:text-2xl text-dark/80 leading-relaxed mt-6 mb-8 italic">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-dark text-lg">
                    {testimonials[current].name}
                  </p>
                  <p className="text-gold text-sm uppercase tracking-wider">
                    {testimonials[current].role}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full border border-dark/10 flex items-center justify-center text-dark/40 hover:text-gold hover:border-gold transition-all"
                aria-label="Previous testimonial"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === current ? "bg-gold w-8" : "bg-dark/20"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-12 h-12 rounded-full border border-dark/10 flex items-center justify-center text-dark/40 hover:text-gold hover:border-gold transition-all"
                aria-label="Next testimonial"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
