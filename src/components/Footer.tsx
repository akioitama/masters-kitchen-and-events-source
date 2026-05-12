export default function Footer() {
  return (
    <footer className="bg-[#111] py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/images/logo.jpeg"
                alt="Masters Kitchen & Events"
                className="w-14 h-14 rounded-lg object-contain bg-white p-1"
              />
              <div>
                <span className="text-white text-lg font-semibold font-[family-name:var(--font-heading)]">
                  Masters Kitchen
                </span>
                <span className="block text-gold text-[10px] uppercase tracking-[0.3em] -mt-1">
                  & Events
                </span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              Elevating every occasion with culinary artistry and flawless event
              coordination since 1995.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["About", "Services", "Menu", "Gallery", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-white/40 hover:text-gold text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Wedding Catering",
                "Corporate Events",
                "Private Parties",
                "Outdoor Events",
                "Consultations",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-white/40 hover:text-gold text-sm transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">
              Opening Hours
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between">
                <span className="text-white/40">Mon - Fri</span>
                <span className="text-white/70">9:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/40">Saturday</span>
                <span className="text-white/70">10:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/40">Sunday</span>
                <span className="text-white/70">By Appointment</span>
              </li>
            </ul>

            <div className="mt-8">
              <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
                Newsletter
              </h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-white/5 border border-white/10 rounded-l-full px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:border-gold focus:outline-none transition-colors"
                />
                <button className="bg-gold hover:bg-gold-dark text-white px-5 py-2.5 rounded-r-full text-xs uppercase tracking-wider transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} Masters Kitchen & Events. All
            rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/30 hover:text-gold text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/30 hover:text-gold text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
