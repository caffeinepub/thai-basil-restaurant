import { Bike, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: UtensilsCrossed, label: "Dine-in" },
    { icon: ShoppingBag, label: "Takeaway" },
    { icon: Bike, label: "No-contact Delivery" },
  ];

  return (
    <section
      id="about"
      ref={ref}
      data-ocid="about.section"
      className="section-dark py-20 lg:py-28"
    >
      {/* Gold divider top */}
      <div className="gold-divider mb-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text side */}
          <div
            className={`transition-all duration-700 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            {/* Decorative label */}
            <p className="text-thai-gold text-xs font-body font-semibold tracking-[0.25em] uppercase mb-4">
              Our Story
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-thai-ivory font-bold leading-tight mb-6">
              A Little Corner of
              <br />
              <span className="text-thai-gold italic">Thailand</span> in
              Bangalore
            </h2>

            {/* Gold accent line */}
            <div className="w-16 h-0.5 bg-thai-gold mb-7" />

            <div className="space-y-4 text-thai-ivory/80 font-body text-base leading-relaxed">
              <p>
                Nestled in the vibrant heart of Indiranagar, Thai Basil was born
                from a deep love for the bold, aromatic flavours of authentic
                Thai cooking. Every dish on our menu follows{" "}
                <strong className="text-thai-gold">
                  secret family recipes
                </strong>{" "}
                passed down through generations — unchanged, uncompromised.
              </p>
              <p>
                Step inside and discover our intimate{" "}
                <strong className="text-thai-gold">20-seat dining room</strong>{" "}
                adorned with brass lotus flowers, hand-painted murals, and the
                warm glow of golden lanterns. The ambience is intentionally cozy
                — because the best Thai meals are always shared close together.
              </p>
              <p>
                From the fiery depths of Tom Yum to the sweet, creamy perfection
                of our legendary Mango Sticky Rice, every bite is a passport to
                Bangkok. We source fresh galangal, kaffir lime leaves, and Thai
                basil daily, so flavours are as vibrant as the streets of
                Chatuchak.
              </p>
            </div>

            {/* Feature badges */}
            <div className="flex flex-wrap gap-3 mt-8 mb-8">
              {features.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 border border-thai-gold/40 rounded-full px-4 py-2 text-thai-gold font-body font-medium text-sm"
                >
                  <Icon size={14} />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            {/* Stat */}
            <div className="inline-flex items-center gap-3 bg-thai-walnut-mid rounded-lg px-5 py-3 border border-thai-gold/20">
              <span className="text-2xl font-display font-bold text-thai-gold">
                4.3★
              </span>
              <span className="text-thai-ivory/80 font-body text-sm">
                from 1,700+ happy guests
              </span>
            </div>
          </div>

          {/* Image side */}
          <div
            className={`transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-3 border border-thai-gold/25 rounded-lg" />
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-thai-gold/60 rounded-tr-lg" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-thai-gold/60 rounded-bl-lg" />

              <img
                src="/assets/generated/restaurant-interior.dim_800x600.jpg"
                alt="Thai Basil restaurant interior — warm, cozy, authentic"
                className="relative z-10 w-full rounded-lg object-cover aspect-[4/3] shadow-warm"
                loading="lazy"
              />

              {/* Badge overlay */}
              <div className="absolute -bottom-5 -right-5 z-20 bg-thai-crimson border border-thai-gold/40 rounded-lg px-4 py-3 text-center shadow-gold">
                <p className="text-thai-gold font-display font-bold text-2xl leading-none">
                  Since
                </p>
                <p className="text-thai-ivory font-display font-bold text-3xl leading-none">
                  2017
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gold divider bottom */}
      <div className="gold-divider mt-20 lg:mt-28" />
    </section>
  );
}
