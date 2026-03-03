import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NavigationProps {
  onReserve: () => void;
  onAdminClick?: () => void;
}

const navLinks = [
  { href: "#home", label: "Home", ocid: "nav.home_link" },
  { href: "#menu", label: "Menu", ocid: "nav.menu_link" },
  { href: "#about", label: "About", ocid: "nav.about_link" },
  { href: "#gallery", label: "Gallery", ocid: "nav.gallery_link" },
  { href: "#reviews", label: "Reviews", ocid: "nav.reviews_link" },
  { href: "#contact", label: "Contact", ocid: "nav.contact_link" },
];

export function Navigation({ onReserve, onAdminClick }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-thai-walnut/95 backdrop-blur-md shadow-warm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("#home")}
          className="flex items-center gap-2 flex-shrink-0"
          aria-label="Thai Basil — scroll to top"
        >
          <img
            src="/assets/generated/thai-basil-logo-transparent.dim_400x200.png"
            alt="Thai Basil"
            className="h-10 lg:h-12 w-auto object-contain"
          />
        </button>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-ocid={link.ocid}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm font-body font-medium text-thai-ivory/90 hover:text-thai-gold transition-colors duration-200 tracking-wide uppercase"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {onAdminClick && (
            <button
              type="button"
              data-ocid="nav.admin_link"
              onClick={onAdminClick}
              className="text-xs font-body font-medium text-thai-gold/60 hover:text-thai-gold transition-colors tracking-wide uppercase"
            >
              Admin
            </button>
          )}
          <Button
            data-ocid="nav.reserve_button"
            onClick={onReserve}
            className="bg-thai-crimson hover:bg-thai-crimson-light text-thai-ivory border border-thai-gold/30 font-body font-semibold tracking-wide text-sm px-5 py-2 h-9 transition-all duration-200 shadow-gold"
          >
            Reserve a Table
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          data-ocid="nav.mobile_menu_toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-thai-ivory p-2 rounded-md hover:bg-white/10 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-thai-walnut/98 backdrop-blur-md border-t border-thai-gold/20 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid={link.ocid}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="block py-3 px-3 text-thai-ivory/90 hover:text-thai-gold hover:bg-white/5 rounded-md transition-colors font-body font-medium tracking-wide text-sm uppercase"
            >
              {link.label}
            </a>
          ))}
          {onAdminClick && (
            <button
              type="button"
              data-ocid="nav.admin_link"
              onClick={() => {
                setMobileOpen(false);
                onAdminClick();
              }}
              className="block py-3 px-3 text-thai-gold/70 hover:text-thai-gold hover:bg-white/5 rounded-md transition-colors font-body font-medium tracking-wide text-sm uppercase w-full text-left"
            >
              Admin
            </button>
          )}
          <div className="pt-3 pb-1">
            <Button
              data-ocid="nav.reserve_button"
              onClick={() => {
                setMobileOpen(false);
                onReserve();
              }}
              className="w-full bg-thai-crimson hover:bg-thai-crimson-light text-thai-ivory font-semibold tracking-wide"
            >
              Reserve a Table
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
