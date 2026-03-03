import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useMenuItems } from "@/hooks/useQueries";
import { useEffect, useState } from "react";
import type { MenuItem } from "../backend.d";

// ─── LocalStorage extended data ───────────────────────────────────────────────
const LS_EXTENDED = "thai_basil_extended_data";
const LS_CUSTOM_CATEGORIES = "thai_basil_custom_categories";

interface ExtendedDishData {
  imageUrl?: string;
  offer?: string;
  hidden?: boolean;
}

type ExtendedMap = Record<string, ExtendedDishData>;

function loadExtended(): ExtendedMap {
  try {
    return JSON.parse(localStorage.getItem(LS_EXTENDED) ?? "{}") as ExtendedMap;
  } catch {
    return {};
  }
}

function loadCustomCategories(): string[] {
  try {
    return JSON.parse(
      localStorage.getItem(LS_CUSTOM_CATEGORIES) ?? "[]",
    ) as string[];
  } catch {
    return [];
  }
}

// ─── Static fallback data ──────────────────────────────────────────────────

const STATIC_MENU: MenuItem[] = [
  // Starters
  {
    id: 1n,
    name: "Spring Rolls",
    description:
      "Crispy golden rolls filled with vegetables & glass noodles, served with sweet chilli dip.",
    isPopular: false,
    category: "Starters",
    price: 280,
  },
  {
    id: 2n,
    name: "Chicken Satay",
    description:
      "Tender grilled chicken skewers marinated in Thai spices, served with peanut sauce.",
    isPopular: true,
    category: "Starters",
    price: 320,
  },
  {
    id: 3n,
    name: "Thai Fish Cakes",
    description:
      "Authentic Tod Mun Pla — spiced red curry fish cakes with kaffir lime & long beans.",
    isPopular: false,
    category: "Starters",
    price: 340,
  },
  // Soups
  {
    id: 4n,
    name: "Tom Yum Soup",
    description:
      "The iconic hot & sour prawn soup with lemongrass, galangal & kaffir lime leaves.",
    isPopular: true,
    category: "Soups",
    price: 380,
  },
  {
    id: 5n,
    name: "Tom Kha Gai",
    description:
      "Creamy coconut soup with chicken, galangal & fragrant Thai herbs. Silky & aromatic.",
    isPopular: false,
    category: "Soups",
    price: 360,
  },
  {
    id: 6n,
    name: "Thai Clear Soup",
    description:
      "Light, delicate broth with glass noodles, tofu & fresh vegetables.",
    isPopular: false,
    category: "Soups",
    price: 280,
  },
  // Main Course
  {
    id: 7n,
    name: "Basil Chicken",
    description:
      "Gai Pad Kra Pao — wok-tossed minced chicken with holy basil, chilli & oyster sauce.",
    isPopular: true,
    category: "Main Course",
    price: 420,
  },
  {
    id: 8n,
    name: "Green Curry",
    description:
      "Aromatic Thai green curry with your choice of protein in creamy coconut milk.",
    isPopular: false,
    category: "Main Course",
    price: 450,
  },
  {
    id: 9n,
    name: "Massaman Curry",
    description:
      "Rich, mild curry with potatoes & roasted peanuts — a Thai-Muslim classic.",
    isPopular: false,
    category: "Main Course",
    price: 480,
  },
  {
    id: 10n,
    name: "Garlic Prawns",
    description:
      "Succulent tiger prawns stir-fried with crispy garlic, pepper & fish sauce.",
    isPopular: true,
    category: "Main Course",
    price: 520,
  },
  // Rice & Noodles
  {
    id: 11n,
    name: "Pad Thai Noodles",
    description:
      "Thailand's most beloved dish — stir-fried rice noodles with egg, tamarind & peanuts.",
    isPopular: true,
    category: "Rice & Noodles",
    price: 380,
  },
  {
    id: 12n,
    name: "Pineapple Fried Rice",
    description:
      "Fragrant jasmine rice stir-fried in a fresh pineapple shell with cashews & raisins.",
    isPopular: true,
    category: "Rice & Noodles",
    price: 360,
  },
  {
    id: 13n,
    name: "Khao Pad",
    description:
      "Classic Thai fried rice with egg, spring onions & your choice of protein.",
    isPopular: false,
    category: "Rice & Noodles",
    price: 320,
  },
  // Desserts
  {
    id: 14n,
    name: "Mango Sticky Rice",
    description:
      "Kao Niew Mamuang — sweet glutinous rice with fresh Alphonso mango & coconut cream.",
    isPopular: true,
    category: "Desserts",
    price: 280,
  },
  {
    id: 15n,
    name: "Thai Tea Ice Cream",
    description:
      "House-churned ice cream infused with Thai iced tea — creamy, earthy & sweet.",
    isPopular: false,
    category: "Desserts",
    price: 220,
  },
  {
    id: 16n,
    name: "Coconut Pudding",
    description:
      "Silky baked coconut custard with a caramelised top & fresh coconut shavings.",
    isPopular: false,
    category: "Desserts",
    price: 240,
  },
  // Beverages
  {
    id: 17n,
    name: "Thai Iced Tea",
    description:
      "Chilled orange spiced tea with condensed milk — a Thai café staple.",
    isPopular: true,
    category: "Beverages",
    price: 180,
  },
  {
    id: 18n,
    name: "Lemongrass Cooler",
    description:
      "Refreshing cold-pressed lemongrass juice with ginger & a hint of kaffir lime.",
    isPopular: false,
    category: "Beverages",
    price: 160,
  },
  {
    id: 19n,
    name: "Coconut Water",
    description:
      "Fresh, chilled young coconut water served straight from the shell.",
    isPopular: false,
    category: "Beverages",
    price: 140,
  },
];

// ─── Dish image map ────────────────────────────────────────────────────────

const DISH_IMAGES: Record<string, string> = {
  "Pad Thai Noodles": "/assets/generated/pad-thai.dim_600x600.jpg",
  "Tom Yum Soup": "/assets/generated/tom-yum.dim_600x600.jpg",
  "Mango Sticky Rice": "/assets/generated/mango-sticky-rice.dim_600x600.jpg",
  "Pineapple Fried Rice":
    "/assets/generated/pineapple-fried-rice.dim_600x600.jpg",
  "Garlic Prawns": "/assets/generated/garlic-prawns.dim_600x600.jpg",
  "Basil Chicken": "/assets/generated/basil-chicken.dim_600x600.jpg",
};

// Warm, textured placeholder tiles per category — rich tones, not broken voids
const PLACEHOLDER_STYLES: Record<string, { bg: string; emoji: string }> = {
  Starters: { bg: "from-amber-800 via-amber-700 to-orange-800", emoji: "🥢" },
  Soups: { bg: "from-red-900 via-rose-800 to-red-800", emoji: "🍜" },
  "Main Course": {
    bg: "from-orange-900 via-amber-800 to-yellow-800",
    emoji: "🍛",
  },
  "Rice & Noodles": {
    bg: "from-yellow-800 via-amber-700 to-orange-700",
    emoji: "🍚",
  },
  Desserts: { bg: "from-pink-900 via-rose-700 to-amber-700", emoji: "🍮" },
  Beverages: { bg: "from-teal-900 via-emerald-800 to-teal-700", emoji: "🧋" },
};

const DEFAULT_CATEGORIES = [
  "All",
  "Starters",
  "Soups",
  "Main Course",
  "Rice & Noodles",
  "Desserts",
  "Beverages",
];

// ─── Components ──────────────────────────────────────────────────────────────

function MenuItemCard({
  item,
  index,
  extData,
}: {
  item: MenuItem;
  index: number;
  extData: ExtendedDishData;
}) {
  // Prioritize admin-uploaded image, then static DISH_IMAGES map
  const imageSrc = extData.imageUrl ?? DISH_IMAGES[item.name];
  const placeholder = PLACEHOLDER_STYLES[item.category] ?? {
    bg: "from-stone-800 via-stone-700 to-amber-800",
    emoji: "🍽️",
  };

  return (
    <div
      data-ocid={`menu.item.${index}`}
      className="bg-card rounded-lg overflow-hidden border border-thai-gold/15 shadow-card hover:shadow-warm hover:-translate-y-1.5 transition-all duration-300 flex flex-col group"
    >
      {/* Image / Placeholder tile */}
      <div className="relative aspect-[4/3] overflow-hidden flex-shrink-0">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          /* Rich textured placeholder — clearly intentional, not broken */
          <div
            className={`w-full h-full bg-gradient-to-br ${placeholder.bg} flex flex-col items-center justify-center gap-2`}
            style={{
              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,215,100,0.08) 0%, transparent 50%),
                                radial-gradient(circle at 80% 80%, rgba(255,100,50,0.07) 0%, transparent 50%)`,
            }}
          >
            <span
              className="text-4xl select-none"
              role="img"
              aria-hidden="true"
            >
              {placeholder.emoji}
            </span>
            <span className="text-thai-ivory/70 font-display font-bold text-sm px-4 text-center leading-tight">
              {item.name}
            </span>
          </div>
        )}
        {item.isPopular && (
          <Badge className="absolute top-2 left-2 bg-thai-crimson text-thai-ivory border-none text-xs font-body font-semibold px-2 py-0.5 shadow-sm">
            ★ Customer Favorite
          </Badge>
        )}
        {extData.offer && (
          <Badge className="absolute bottom-2 left-2 bg-emerald-600/90 text-white border-none text-[10px] font-body font-semibold px-2 py-0.5 shadow-sm backdrop-blur-sm">
            🏷 {extData.offer}
          </Badge>
        )}
      </div>

      {/* Info — category chip removed (redundant with active tab) */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-foreground text-base mb-1.5 leading-tight">
          {item.name}
        </h3>
        <p className="text-muted-foreground font-body text-xs leading-relaxed flex-1 line-clamp-2 mb-3">
          {item.description}
        </p>
        <div className="flex items-center justify-between border-t border-border/60 pt-3 mt-auto">
          <span className="text-thai-crimson font-display font-bold text-xl tracking-tight">
            ₹{item.price}
          </span>
          {item.isPopular && (
            <span className="text-[10px] font-body font-semibold text-thai-gold/80 uppercase tracking-widest">
              Popular
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-card rounded-lg overflow-hidden border border-thai-gold/15 shadow-card">
      <Skeleton className="aspect-[4/3] w-full animate-shimmer" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-4 w-3/4 animate-shimmer" />
        <Skeleton className="h-3 w-full animate-shimmer" />
        <Skeleton className="h-3 w-2/3 animate-shimmer" />
        <div className="flex justify-between pt-1">
          <Skeleton className="h-5 w-16 animate-shimmer" />
          <Skeleton className="h-4 w-20 animate-shimmer" />
        </div>
      </div>
    </div>
  );
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: backendItems, isLoading } = useMenuItems();
  const [extMap, setExtMap] = useState<ExtendedMap>(loadExtended);
  const [customCategories, setCustomCategories] =
    useState<string[]>(loadCustomCategories);

  // Re-read extended data & custom categories on focus (admin may have changed them)
  useEffect(() => {
    const refresh = () => {
      setExtMap(loadExtended());
      setCustomCategories(loadCustomCategories());
    };
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const CATEGORIES = [...DEFAULT_CATEGORIES, ...customCategories];

  // Use backend data if available, else fallback to static
  const rawItems =
    backendItems && backendItems.length > 0 ? backendItems : STATIC_MENU;

  // Filter out admin-hidden items
  const allItems = rawItems.filter((item) => !extMap[String(item.id)]?.hidden);

  const filtered =
    activeCategory === "All"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      data-ocid="menu.section"
      className="section-cream py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-thai-crimson text-xs font-body font-semibold tracking-[0.25em] uppercase mb-3">
            Explore
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-thai-charcoal mb-4">
            Our Menu
          </h2>
          <div className="gold-divider max-w-xs mx-auto mb-6" />
          <p className="text-muted-foreground font-body text-base max-w-xl mx-auto">
            From fragrant curries to beloved street food classics — every dish
            is made fresh daily with authentic Thai ingredients.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              data-ocid="menu.tab"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-body font-medium tracking-wide transition-all duration-200 border ${
                activeCategory === cat
                  ? "bg-thai-crimson text-thai-ivory border-thai-crimson shadow-gold"
                  : "bg-white text-thai-charcoal border-thai-gold/30 hover:border-thai-crimson hover:text-thai-crimson"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading state */}
        {isLoading && (
          <div
            data-ocid="menu.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {(["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"] as const).map(
              (k) => (
                <SkeletonCard key={k} />
              ),
            )}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && filtered.length === 0 && (
          <div data-ocid="menu.empty_state" className="text-center py-16">
            <p className="text-muted-foreground font-body text-base">
              No dishes found in this category.
            </p>
          </div>
        )}

        {/* Menu grid */}
        {!isLoading && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((item, i) => (
              <MenuItemCard
                key={Number(item.id)}
                item={item}
                index={i + 1}
                extData={extMap[String(item.id)] ?? {}}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
