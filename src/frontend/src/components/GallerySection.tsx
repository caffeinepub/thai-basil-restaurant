import { useEffect, useRef, useState } from "react";

const GALLERY_ITEMS = [
  {
    src: "/assets/generated/pad-thai.dim_600x600.jpg",
    alt: "Pad Thai Noodles",
    label: "Pad Thai Noodles",
    className: "row-span-1",
  },
  {
    src: "/assets/generated/tom-yum.dim_600x600.jpg",
    alt: "Tom Yum Soup",
    label: "Tom Yum Soup",
    className: "row-span-2",
  },
  {
    src: "/assets/generated/garlic-prawns.dim_600x600.jpg",
    alt: "Garlic Prawns",
    label: "Garlic Prawns",
    className: "row-span-1",
  },
  {
    src: "/assets/generated/restaurant-interior.dim_800x600.jpg",
    alt: "Thai Basil Dining Room",
    label: "Our Dining Room",
    className: "row-span-2",
  },
  {
    src: "/assets/generated/mango-sticky-rice.dim_600x600.jpg",
    alt: "Mango Sticky Rice",
    label: "Mango Sticky Rice",
    className: "row-span-1",
  },
  {
    src: "/assets/generated/pineapple-fried-rice.dim_600x600.jpg",
    alt: "Pineapple Fried Rice",
    label: "Pineapple Fried Rice",
    className: "row-span-1",
  },
  {
    src: "/assets/generated/basil-chicken.dim_600x600.jpg",
    alt: "Basil Chicken",
    label: "Basil Chicken",
    className: "row-span-1",
  },
];

export function GallerySection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      ref={ref}
      data-ocid="gallery.section"
      className="section-dark py-20 lg:py-28"
    >
      {/* Gold divider top */}
      <div className="gold-divider mb-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-thai-gold text-xs font-body font-semibold tracking-[0.25em] uppercase mb-3">
            Gallery
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-thai-ivory mb-4">
            A Feast for the Eyes
          </h2>
          <div className="gold-divider max-w-xs mx-auto mb-0" />
        </div>

        {/* Masonry-style grid */}
        <div
          className={`columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={item.src}
              className="relative overflow-hidden rounded-lg group break-inside-avoid mb-3 block"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 block"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-thai-walnut/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="text-thai-gold font-display font-semibold text-sm leading-tight">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gold divider bottom */}
      <div className="gold-divider mt-20 lg:mt-28" />
    </section>
  );
}
