"use client";

import { useState } from "react";
import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";

const certificates = [
  { src: "/images/event-outdoor-lights-1.jpeg", alt: "Certificate 1" },
  { src: "/images/banquet-hall.jpeg", alt: "Certificate 2" },
  { src: "/images/event-outdoor-lights-2.jpeg", alt: "Certificate 3" },
  { src: "/images/outdoor-canopy.jpeg", alt: "Certificate 4" },
  { src: "/images/table-decor.jpeg", alt: "Certificate 5" },
  { src: "/images/event-space.jpeg", alt: "Certificate 6" },
  { src: "/images/outdoor-evening.jpeg", alt: "Certificate 7" },
  { src: "/images/buffet-setup.jpeg", alt: "Certificate 8" },
  { src: "/images/stage-entrance.jpeg", alt: "Certificate 9" },
  { src: "/images/indoor-event.jpeg", alt: "Certificate 10" },
  { src: "/images/food-display.jpeg", alt: "Certificate 11" },
  { src: "/images/event-setup.jpeg", alt: "Certificate 12" },
  { src: "/images/canopy-lights.jpeg", alt: "Certificate 13" },
  { src: "/images/decor-details.jpeg", alt: "Certificate 14" },
  { src: "/images/table-arrangement.jpeg", alt: "Certificate 15" },
  { src: "/images/catering-setup.jpeg", alt: "Certificate 16" },
  { src: "/images/grand-outdoor.jpeg", alt: "Certificate 17" },
  { src: "/images/hero-event.jpeg", alt: "Certificate 18" },
];

export default function Certificates() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="certificates" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll animation="fade-in-up">
          <div className="text-center mb-16">
            <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
              Trust & Quality
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl text-dark font-bold mt-4 mb-6">
              Our <span className="text-gold italic">Certificates</span>
            </h2>
            <p className="text-dark/60 text-lg max-w-2xl mx-auto">
              Recognized for excellence in food safety, hygiene, and culinary
              standards. Our certifications reflect our unwavering commitment to
              quality.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {certificates.map((cert, i) => (
            <AnimateOnScroll key={cert.src} animation="scale-in" delay={i * 60}>
              <button
                onClick={() => setLightbox(i)}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 hover:-translate-y-1 w-full aspect-[3/4]"
              >
                <Image
                  src={cert.src}
                  alt={cert.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-xs uppercase tracking-widest font-medium">
                    View Certificate
                  </span>
                </div>
              </button>
            </AnimateOnScroll>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-dark/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox - 1 + certificates.length) % certificates.length);
            }}
            className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Previous"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div
            className="relative max-w-3xl max-h-[85vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={certificates[lightbox].src}
              alt={certificates[lightbox].alt}
              width={900}
              height={1200}
              className="object-contain w-full h-full max-h-[85vh] rounded-xl"
            />
            <p className="text-center text-white/60 text-sm mt-4 uppercase tracking-widest">
              {lightbox + 1} / {certificates.length}
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % certificates.length);
            }}
            className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Next"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
