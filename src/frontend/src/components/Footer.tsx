import { SiFacebook, SiInstagram, SiWhatsapp } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-thai-charcoal text-thai-ivory/80 py-12 lg:py-16">
      {/* Gold top line */}
      <div className="gold-divider mb-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src="/assets/generated/thai-basil-logo-transparent.dim_400x200.png"
              alt="Thai Basil"
              className="h-12 w-auto object-contain mb-4 brightness-150"
            />
            <p className="text-thai-ivory/60 font-body text-sm leading-relaxed mb-5">
              Authentic Thai cuisine in the heart of Indiranagar, Bengaluru.
              Open since 2017, loved by 1,700+ guests.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              <a
                href="https://instagram.com/thaibasilblr"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.instagram_link"
                className="w-9 h-9 rounded-full bg-thai-walnut-mid flex items-center justify-center hover:bg-thai-crimson transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram size={15} className="text-thai-ivory" />
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20order%20from%20Thai%20Basil"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.whatsapp_link"
                className="w-9 h-9 rounded-full bg-thai-walnut-mid flex items-center justify-center hover:bg-[#25D366] transition-colors"
                aria-label="WhatsApp"
              >
                <SiWhatsapp size={15} className="text-thai-ivory" />
              </a>
              <a
                href="https://facebook.com/thaibasilblr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-thai-walnut-mid flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook size={15} className="text-thai-ivory" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-bold text-thai-gold text-sm uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", id: "home" },
                { label: "Menu", id: "menu" },
                { label: "About Us", id: "about" },
                { label: "Gallery", id: "gallery" },
                { label: "Reviews", id: "reviews" },
                { label: "Contact", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-thai-ivory/60 hover:text-thai-gold font-body text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular dishes */}
          <div>
            <h4 className="font-display font-bold text-thai-gold text-sm uppercase tracking-widest mb-4">
              Popular Dishes
            </h4>
            <ul className="space-y-2">
              {[
                "Pad Thai Noodles",
                "Tom Yum Soup",
                "Mango Sticky Rice",
                "Pineapple Fried Rice",
                "Garlic Prawns",
                "Basil Chicken",
              ].map((dish) => (
                <li key={dish}>
                  <button
                    type="button"
                    onClick={() => scrollTo("menu")}
                    className="text-thai-ivory/60 hover:text-thai-gold font-body text-sm transition-colors"
                  >
                    {dish}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & contact */}
          <div>
            <h4 className="font-display font-bold text-thai-gold text-sm uppercase tracking-widest mb-4">
              Hours & Contact
            </h4>
            <div className="space-y-3 text-thai-ivory/60 font-body text-sm">
              <div>
                <p className="text-thai-ivory/90 font-semibold mb-0.5">
                  Opening Hours
                </p>
                <p>Mon – Sun</p>
                <p>12:00 PM – 11:00 PM</p>
              </div>
              <div>
                <p className="text-thai-ivory/90 font-semibold mb-0.5">
                  Location
                </p>
                <p>Indiranagar, Bengaluru</p>
              </div>
              <div>
                <a
                  href="tel:+919876543210"
                  className="hover:text-thai-gold transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>
              <div>
                <a
                  href="mailto:hello@thaibasil.in"
                  className="hover:text-thai-gold transition-colors"
                >
                  hello@thaibasil.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-body text-thai-ivory/40">
          <p>© {year} Thai Basil. All rights reserved.</p>
          <p>
            Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-thai-gold/60 hover:text-thai-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
