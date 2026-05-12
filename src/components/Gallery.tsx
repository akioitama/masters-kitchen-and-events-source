"use client";

import Image from "next/image";
import { useState } from "react";
import AnimateOnScroll from "./AnimateOnScroll";

const images = [
  { src: "/images/gallery/event-setup-1.jpeg", alt: "Grand Event Setup", local: true },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600&auto=format&fit=crop", alt: "Fine Dining", local: false },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop", alt: "Gourmet Cuisine", local: false },
  { src: "/images/gallery/event-setup-3.jpeg", alt: "Outdoor Catering", local: true },
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=600&auto=format&fit=crop", alt: "Celebration Event", local: false },
  { src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=600&auto=format&fit=crop", alt: "Chef's Special", local: false },
  { src: "/images/gallery/event-setup-4.jpeg", alt: "Decorated Venue", local: true },
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=600&auto=format&fit=crop", alt: "Wedding Reception", local: false },
  { src: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=600&auto=format&fit=crop", alt: "Elegant Table Setting", local: false },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll animation="fade-in-up">
          <div className="text-center mb-16">
            <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
              Our Portfolio
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl text-white font-bold mt-4 mb-6">
              Event <span className="text-gold italic">Gallery</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              A glimpse into the unforgettable experiences we&apos;ve crafted for
              our valued clients.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <AnimateOnScroll key={img.src} animation="scale-in" delay={i * 80}>
              <button
                onClick={() => setLightbox(i)}
                className="group relative overflow-hidden rounded-2xl w-full aspect-[4/3]"
              >
                {img.local ? (
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                ) : (
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${img.src}')` }}
                  />
                )}
                <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/40 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-white text-sm uppercase tracking-widest border border-white/50 px-4 py-2 rounded-full">
                    {img.alt}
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
              setLightbox((lightbox - 1 + images.length) % images.length);
            }}
            className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Previous"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div
            className="relative max-w-4xl max-h-[85vh] w-full aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            {images[lightbox].local ? (
              <Image
                src={images[lightbox].src}
                alt={images[lightbox].alt}
                fill
                className="object-contain rounded-xl"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={images[lightbox].src}
                alt={images[lightbox].alt}
                className="object-contain w-full h-full rounded-xl"
              />
            )}
            <p className="absolute -bottom-8 left-0 right-0 text-center text-white/60 text-sm uppercase tracking-widest">
              {images[lightbox].alt} — {lightbox + 1} / {images.length}
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % images.length);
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
