import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";

interface HeroSectionProps {
  onReserve: () => void;
}

export function HeroSection({ onReserve }: HeroSectionProps) {
  const [phase, setPhase] = useState(0);

  // Single, clean stagger: mount → reveal label (0) → heading (1) → rating (2) → CTAs (3)
  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 180),
      setTimeout(() => setPhase(2), 500),
      setTimeout(() => setPhase(3), 780),
      setTimeout(() => setPhase(4), 1020),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const shown = (n: number) =>
    phase >= n ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5";

  return (
    <section
      id="home"
      data-ocid="hero.section"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banner.dim_1600x900.jpg')",
        }}
      />
      {/* Layered overlays for cinematic depth */}
      <div className="absolute inset-0 bg-thai-charcoal/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-thai-walnut/40 via-transparent to-thai-walnut/80" />
      {/* Vignette edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(20,12,4,0.55)_100%)]" />

      {/* Decorative gold rule top */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-thai-gold to-transparent opacity-80" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Location label */}
        <p
          className={`text-thai-gold text-xs sm:text-sm font-body font-semibold tracking-[0.3em] uppercase mb-5 transition-all duration-700 ${shown(1)}`}
        >
          Authentic Thai Cuisine &nbsp;•&nbsp; Indiranagar, Bengaluru
        </p>

        {/* Main heading */}
        <h1
          className={`font-display text-[2.4rem] sm:text-5xl md:text-6xl lg:text-7xl text-thai-ivory font-bold leading-[1.08] mb-6 text-shadow-warm transition-all duration-700 ${shown(2)}`}
        >
          Experience Authentic
          <br />
          <em className="text-thai-gold not-italic">Thai Flavours</em>
          <br />
          <span className="text-[0.78em] font-normal tracking-[0.01em] text-thai-ivory/90">
            in the Heart of Indiranagar
          </span>
        </h1>

        {/* Rating pill */}
        <div
          className={`inline-flex items-center gap-2.5 bg-thai-walnut/60 backdrop-blur-sm border border-thai-gold/30 rounded-full px-5 py-2 mb-10 transition-all duration-700 ${shown(3)}`}
        >
          <span className="text-thai-gold text-lg tracking-widest leading-none">
            ★★★★☆
          </span>
          <span className="w-px h-4 bg-thai-gold/40" />
          <span className="text-thai-ivory/90 font-body text-sm">
            <strong className="text-thai-gold font-bold">4.3</strong>
            <span className="text-thai-ivory/60">
              {" "}
              / 5 &nbsp;·&nbsp; 1,700+ Reviews
            </span>
          </span>
        </div>

        {/* CTA row — all three buttons same height */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 transition-all duration-700 ${shown(4)}`}
        >
          {/* Ghost gold outline */}
          <Button
            data-ocid="hero.view_menu_button"
            onClick={scrollToMenu}
            variant="outline"
            className="w-full sm:w-auto border border-thai-gold/70 text-thai-gold hover:bg-thai-gold hover:text-thai-walnut font-body font-semibold tracking-wide px-7 h-12 text-sm transition-all duration-300 bg-transparent rounded-sm"
          >
            View Menu
          </Button>

          {/* Primary crimson CTA with gold top accent */}
          <Button
            data-ocid="hero.reserve_button"
            onClick={onReserve}
            className="w-full sm:w-auto bg-thai-crimson hover:bg-thai-crimson-light text-thai-ivory font-body font-semibold tracking-wide px-7 h-12 text-sm transition-all duration-300 shadow-gold border-0 rounded-sm [box-shadow:inset_0_2px_0_0_oklch(var(--thai-gold)/0.45),0_4px_20px_0_rgba(120,30,20,0.45)]"
          >
            Reserve a Table
          </Button>

          {/* WhatsApp — matched height */}
          <a
            href="https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20order%20from%20Thai%20Basil"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="hero.order_now_button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fba59] text-white font-body font-semibold tracking-wide px-7 h-12 rounded-sm text-sm transition-all duration-300 shadow-md"
          >
            <SiWhatsapp size={16} />
            Order Now
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <span className="text-thai-gold/50 font-body text-[10px] tracking-[0.2em] uppercase">
          Scroll
        </span>
        <ChevronDown size={20} className="text-thai-gold/50 animate-bounce" />
      </div>

      {/* Gold rule bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-thai-gold/50 to-transparent" />
    </section>
  );
}
