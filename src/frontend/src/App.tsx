import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { AboutSection } from "./components/AboutSection";
import { AdminPage } from "./components/AdminPage";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { GallerySection } from "./components/GallerySection";
import { HeroSection } from "./components/HeroSection";
import { MenuSection } from "./components/MenuSection";
import { Navigation } from "./components/Navigation";
import { ReservationModal } from "./components/ReservationModal";
import { ReviewsSection } from "./components/ReviewsSection";

function useSEO() {
  useEffect(() => {
    // Title
    document.title =
      "Thai Basil | Best Thai Restaurant in Bangalore | Indiranagar";

    // Helper to upsert meta tags
    const setMeta = (attrs: Record<string, string>) => {
      const selector = attrs.name
        ? `meta[name="${attrs.name}"]`
        : `meta[property="${attrs.property}"]`;
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        document.head.appendChild(el);
      }
      for (const [k, v] of Object.entries(attrs)) {
        el!.setAttribute(k, v);
      }
    };

    setMeta({
      name: "description",
      content:
        "Experience authentic Thai cuisine at Thai Basil, Indiranagar Bangalore. Rated 4.3★ by 1700+ guests. Dine-in, takeaway & delivery. Famous for Pad Thai, Tom Yum & Mango Sticky Rice.",
    });
    setMeta({
      name: "keywords",
      content:
        "best thai restaurant in bangalore, thai food indiranagar, pad thai bangalore, tom yum soup bangalore, thai basil restaurant",
    });
    setMeta({
      property: "og:title",
      content: "Thai Basil | Best Thai Restaurant in Bangalore | Indiranagar",
    });
    setMeta({
      property: "og:description",
      content:
        "Experience authentic Thai cuisine at Thai Basil, Indiranagar Bangalore. Rated 4.3★ by 1700+ guests.",
    });
    setMeta({
      property: "og:image",
      content: `${window.location.origin}/assets/generated/hero-banner.dim_1600x900.jpg`,
    });
    setMeta({ property: "og:type", content: "website" });
    setMeta({
      name: "twitter:card",
      content: "summary_large_image",
    });
    setMeta({
      name: "twitter:title",
      content: "Thai Basil | Best Thai Restaurant in Bangalore | Indiranagar",
    });
    setMeta({
      name: "twitter:description",
      content:
        "Experience authentic Thai cuisine at Thai Basil, Indiranagar Bangalore. Rated 4.3★ by 1700+ guests.",
    });
    setMeta({
      name: "twitter:image",
      content: `${window.location.origin}/assets/generated/hero-banner.dim_1600x900.jpg`,
    });
  }, []);
}

export default function App() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  useSEO();

  // Admin panel — full-screen takeover
  if (showAdmin) {
    return (
      <>
        <AdminPage onBack={() => setShowAdmin(false)} />
        <Toaster richColors position="top-right" />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-thai-ivory">
      {/* Sticky Navigation */}
      <Navigation
        onReserve={() => setReservationOpen(true)}
        onAdminClick={() => setShowAdmin(true)}
      />

      <main>
        {/* 1 — Hero */}
        <HeroSection onReserve={() => setReservationOpen(true)} />

        {/* 2 — About */}
        <AboutSection />

        {/* 3 — Menu */}
        <MenuSection />

        {/* 4 — Gallery */}
        <GallerySection />

        {/* 5 — Reviews */}
        <ReviewsSection />

        {/* 6 — Contact */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Reservation Modal */}
      <ReservationModal
        open={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20order%20from%20Thai%20Basil"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="whatsapp.button"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#1fba59] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
        aria-label="Order on WhatsApp"
      >
        <SiWhatsapp size={26} className="text-white" />
      </a>

      <Toaster richColors position="top-right" />
    </div>
  );
}
