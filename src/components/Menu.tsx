"use client";

import AnimateOnScroll from "./AnimateOnScroll";

const cuisines = [
  {
    name: "Pakistani",
    flag: "https://flagcdn.com/w80/pk.png",
    description:
      "Authentic flavours from traditional biryanis, karahis, BBQ platters, nihari, and much more — bringing the soul of Pakistani hospitality to your event.",
  },
  {
    name: "Chinese",
    flag: "https://flagcdn.com/w80/cn.png",
    description:
      "From sizzling stir-fries and dim sum to classic Manchurian and chow mein, our Chinese menu offers bold and vibrant flavours for every palate.",
  },
  {
    name: "Italian",
    flag: "https://flagcdn.com/w80/it.png",
    description:
      "Handcrafted pastas, wood-fired pizzas, creamy risottos, and indulgent desserts — experience the charm of Italian cuisine at your celebration.",
  },
  {
    name: "Mexican",
    flag: "https://flagcdn.com/w80/mx.png",
    description:
      "Tacos, enchiladas, nachos, and fresh salsas — our Mexican spread brings colour, spice, and fiesta vibes to any event.",
  },
  {
    name: "Thai",
    flag: "https://flagcdn.com/w80/th.png",
    description:
      "Aromatic curries, pad thai, spring rolls, and more — our Thai selections bring the perfect balance of sweet, sour, salty, and spicy.",
  },
  {
    name: "Continental",
    flag: "https://flagcdn.com/w80/eu.png",
    description:
      "Elegant soups, grills, steaks, and gourmet platters — refined Continental cuisine for a sophisticated dining experience.",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll animation="fade-in-up">
          <div className="text-center mb-16">
            <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
              Culinary Excellence
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl text-dark font-bold mt-4 mb-6">
              Our <span className="text-gold italic">Cuisines</span>
            </h2>
            <p className="text-dark/60 text-lg max-w-2xl mx-auto">
              We specialize in a wide range of cuisines to make your event truly
              special. Every dish is prepared with passion by our expert chefs.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cuisines.map((cuisine, i) => (
            <AnimateOnScroll key={cuisine.name} animation="fade-in-up" delay={i * 100}>
              <div className="bg-white rounded-2xl p-8 border border-dark/5 hover:border-gold/20 hover:shadow-xl hover:shadow-gold/5 transition-all duration-300 group text-center h-full">
                <img
                  src={cuisine.flag}
                  alt={`${cuisine.name} flag`}
                  className="w-16 h-11 object-cover rounded-md shadow-sm mx-auto mb-5"
                />
                <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-dark group-hover:text-gold transition-colors mb-4">
                  {cuisine.name}
                </h3>
                <p className="text-dark/50 text-sm leading-relaxed">
                  {cuisine.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll animation="fade-in-up" delay={400}>
          <div className="text-center mt-16 bg-white rounded-3xl p-10 border border-dark/5 max-w-2xl mx-auto">
            <p className="text-dark/60 text-lg mb-6">
              Menus are fully customizable based on your event requirements, guest
              count, and preferences.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-gold hover:bg-gold-dark text-white px-8 py-4 rounded-full text-sm uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-xl hover:shadow-gold/25 hover:-translate-y-1"
            >
              Contact Us for Full Menu
              <svg
                className="w-5 h-5"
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
      </div>
    </section>
  );
}
