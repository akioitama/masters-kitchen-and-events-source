"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const scrollY = window.scrollY;
      const overlay = sectionRef.current.querySelector(
        ".parallax-bg"
      ) as HTMLElement;
      if (overlay) {
        overlay.style.transform = `translateY(${scrollY * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="parallax-bg absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/50 to-dark/80" />

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <div className="animate-fade-in-up">
          <span className="inline-block text-gold text-sm uppercase tracking-[0.4em] mb-6 border border-gold/30 px-6 py-2 rounded-full">
            Premium Catering & Events
          </span>
        </div>

        <h1 className="animate-fade-in-up delay-200 opacity-0 font-[family-name:var(--font-heading)] text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-tight mb-8">
          Where Culinary
          <br />
          <span className="text-gold italic">Excellence</span>
          <br />
          Meets Celebration
        </h1>

        <p className="animate-fade-in-up delay-400 opacity-0 text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Crafting unforgettable dining experiences and bespoke events that
          transform your most cherished moments into extraordinary memories.
        </p>

        <div className="animate-fade-in-up delay-500 opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#services"
            className="bg-gold hover:bg-gold-dark text-white px-10 py-4 rounded-full text-sm uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-2xl hover:shadow-gold/30 hover:-translate-y-1"
          >
            Explore Our Services
          </a>
          <a
            href="#menu"
            className="border border-white/30 hover:border-gold text-white hover:text-gold px-10 py-4 rounded-full text-sm uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-1"
          >
            View Menu
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-white/50 hover:text-gold transition-colors">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
