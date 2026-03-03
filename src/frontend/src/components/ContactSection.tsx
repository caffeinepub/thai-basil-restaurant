import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

export function ContactSection() {
  return (
    <section
      id="contact"
      data-ocid="contact.section"
      className="section-dark py-20 lg:py-28"
    >
      {/* Gold divider top */}
      <div className="gold-divider mb-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-thai-gold text-xs font-body font-semibold tracking-[0.25em] uppercase mb-3">
            Find Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-thai-ivory mb-4">
            Visit Us
          </h2>
          <div className="gold-divider max-w-xs mx-auto mb-0" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Info side */}
          <div className="space-y-8">
            {/* Contact cards */}
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start gap-4 bg-thai-walnut-mid rounded-lg p-4 border border-thai-gold/15">
                <div className="w-9 h-9 rounded-full bg-thai-crimson/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={16} className="text-thai-gold" />
                </div>
                <div>
                  <p className="font-body font-semibold text-thai-gold text-sm mb-0.5">
                    Address
                  </p>
                  <p className="text-thai-ivory/80 font-body text-sm leading-relaxed">
                    12th Main Road, HAL 2nd Stage,
                    <br />
                    Indiranagar, Bengaluru – 560038
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 bg-thai-walnut-mid rounded-lg p-4 border border-thai-gold/15">
                <div className="w-9 h-9 rounded-full bg-thai-crimson/20 flex items-center justify-center flex-shrink-0">
                  <Phone size={16} className="text-thai-gold" />
                </div>
                <div>
                  <p className="font-body font-semibold text-thai-gold text-sm mb-0.5">
                    Phone
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="text-thai-ivory/80 font-body text-sm hover:text-thai-gold transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 bg-thai-walnut-mid rounded-lg p-4 border border-thai-gold/15">
                <div className="w-9 h-9 rounded-full bg-thai-crimson/20 flex items-center justify-center flex-shrink-0">
                  <Mail size={16} className="text-thai-gold" />
                </div>
                <div>
                  <p className="font-body font-semibold text-thai-gold text-sm mb-0.5">
                    Email
                  </p>
                  <a
                    href="mailto:hello@thaibasil.in"
                    className="text-thai-ivory/80 font-body text-sm hover:text-thai-gold transition-colors"
                  >
                    hello@thaibasil.in
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 bg-thai-walnut-mid rounded-lg p-4 border border-thai-gold/15">
                <div className="w-9 h-9 rounded-full bg-thai-crimson/20 flex items-center justify-center flex-shrink-0">
                  <Clock size={16} className="text-thai-gold" />
                </div>
                <div>
                  <p className="font-body font-semibold text-thai-gold text-sm mb-0.5">
                    Opening Hours
                  </p>
                  <p className="text-thai-ivory/80 font-body text-sm">
                    Mon – Sun: 12:00 PM – 11:00 PM
                  </p>
                  <p className="text-thai-gold/60 font-body text-xs mt-0.5">
                    Open all days including public holidays
                  </p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div>
              <p className="text-thai-gold font-body font-semibold text-sm mb-3">
                Follow & Order
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://instagram.com/thaibasilblr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-body font-medium hover:opacity-90 transition-opacity"
                >
                  <SiInstagram size={14} />
                  @thaibasilblr
                </a>
                <a
                  href="https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20order%20from%20Thai%20Basil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-full text-sm font-body font-medium hover:opacity-90 transition-opacity"
                >
                  <SiWhatsapp size={14} />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Map side */}
          <div className="rounded-xl overflow-hidden border border-thai-gold/20 shadow-warm h-96 lg:h-[480px]">
            <iframe
              data-ocid="contact.map_marker"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9970843506946!2d77.64082731482218!3d12.97180849085511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1329d5fa8c4d%3A0x491b6e7f2e0cd21b!2sIndiranagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Thai Basil restaurant location — Indiranagar, Bengaluru"
            />
          </div>
        </div>
      </div>

      {/* Gold divider bottom */}
      <div className="gold-divider mt-20 lg:mt-28" />
    </section>
  );
}
