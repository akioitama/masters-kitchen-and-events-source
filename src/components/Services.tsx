"use client";

import AnimateOnScroll from "./AnimateOnScroll";

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    title: "Wedding Catering",
    description:
      "Make your special day truly unforgettable with our exquisite wedding menus, from elegant cocktail hours to grand receptions tailored to your vision.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=600&auto=format&fit=crop",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Corporate Events",
    description:
      "Impress your clients and team with sophisticated corporate dining experiences, product launches, and conference catering that reflect your brand's excellence.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
      </svg>
    ),
    title: "Private Celebrations",
    description:
      "From milestone birthdays to anniversary dinners, we create intimate and personalized celebrations that honor your most precious moments.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=600&auto=format&fit=crop",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    title: "Outdoor & Garden Events",
    description:
      "Transform any outdoor space into a culinary paradise with our al fresco dining experiences, garden parties, and barbecue extravaganzas.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=600&auto=format&fit=crop",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll animation="fade-in-up">
          <div className="text-center mb-20">
            <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
              What We Offer
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl text-white font-bold mt-4 mb-6">
              Our <span className="text-gold italic">Services</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Every event is unique, and so is our approach. We offer a
              comprehensive range of services tailored to your specific needs.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <AnimateOnScroll
              key={service.title}
              animation="fade-in-up"
              delay={i * 150}
            >
              <div className="group relative overflow-hidden rounded-3xl bg-dark-light border border-white/5 hover:border-gold/30 transition-all duration-500">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-20 transition-opacity duration-700"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
                <div className="relative p-8 md:p-10">
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                    {service.icon}
                  </div>
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl text-white font-semibold mb-4">
                    {service.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 mt-6 text-gold text-sm uppercase tracking-widest group-hover:gap-4 transition-all"
                  >
                    Learn More
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
