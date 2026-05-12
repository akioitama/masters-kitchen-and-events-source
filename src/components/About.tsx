"use client";

import AnimateOnScroll from "./AnimateOnScroll";

const stats = [
  { number: "30+", label: "Years Experience" },
  { number: "2500+", label: "Events Hosted" },
  { number: "50+", label: "Expert Chefs" },
  { number: "100%", label: "Client Satisfaction" },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimateOnScroll animation="slide-in-left">
            <div>
              <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
                Our Story
              </span>
              <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl text-dark font-bold mt-4 mb-8 leading-tight">
                A Passion for
                <br />
                <span className="text-gold italic">Perfection</span>
              </h2>
              <p className="text-dark/70 text-lg leading-relaxed mb-6">
                Founded with a vision to redefine culinary experiences, Masters
                Kitchen & Events has been at the forefront of premium catering
                and event planning for over three decades. Our commitment to
                excellence drives everything we do.
              </p>
              <p className="text-dark/70 text-lg leading-relaxed mb-10">
                From intimate private dinners to grand celebrations, we bring
                together world-class cuisine, stunning presentations, and
                seamless event coordination to create moments that last a
                lifetime.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 text-gold hover:text-gold-dark font-medium uppercase tracking-widest text-sm transition-colors group"
              >
                Learn More About Us
                <svg
                  className="w-5 h-5 group-hover:translate-x-2 transition-transform"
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
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-in-right">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div
                    className="rounded-2xl overflow-hidden h-48 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=500&auto=format&fit=crop')",
                    }}
                  />
                  <div
                    className="rounded-2xl overflow-hidden h-64 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=500&auto=format&fit=crop')",
                    }}
                  />
                </div>
                <div className="space-y-4 pt-8">
                  <div
                    className="rounded-2xl overflow-hidden h-64 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=500&auto=format&fit=crop')",
                    }}
                  />
                  <div
                    className="rounded-2xl overflow-hidden h-48 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=500&auto=format&fit=crop')",
                    }}
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gold text-white p-6 rounded-2xl shadow-xl">
                <span className="font-[family-name:var(--font-heading)] text-3xl font-bold block">
                  30+
                </span>
                <span className="text-sm uppercase tracking-wider">
                  Years of Excellence
                </span>
              </div>
            </div>
          </AnimateOnScroll>
        </div>

        <AnimateOnScroll animation="fade-in-up">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-dark/10">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <span className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-gold block mb-2">
                  {stat.number}
                </span>
                <span className="text-dark/60 text-sm uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
