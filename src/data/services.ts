import type { ServiceCategory, ServiceItem } from "@/types";

/**
 * Complete service menu and pricing, transcribed from the salon's official
 * brochure. Prices are never duplicated in components — everything renders
 * from this file. Update prices here only.
 */
export const serviceCategories: readonly ServiceCategory[] = [
  {
    id: "threading",
    name: "Threading",
    shortName: "Threading",
    description:
      "Gentle, precise threading for cleanly shaped brows and smooth, radiant skin.",
    items: [
      { id: "threading-eyebrows", name: "Eyebrows", minPrice: 10, priceLabel: "$10" },
      { id: "threading-chin", name: "Chin", minPrice: 5, priceLabel: "$5 and up", startingFrom: true },
      { id: "threading-upper-lip", name: "Upper Lip", minPrice: 5, priceLabel: "$5" },
      { id: "threading-sideburns", name: "Sideburns", minPrice: 10, priceLabel: "$10" },
      { id: "threading-full-face", name: "Full Face", minPrice: 35, priceLabel: "$35 and up", startingFrom: true },
    ],
  },
  {
    id: "waxing",
    name: "Waxing",
    shortName: "Waxing",
    description:
      "Smooth, long-lasting waxing for face and body with soothing aftercare.",
    items: [
      { id: "waxing-arms", name: "Arms", minPrice: 35, priceLabel: "$35 and up", startingFrom: true },
      { id: "waxing-underarms", name: "Underarms", minPrice: 15, priceLabel: "$15 and up", startingFrom: true },
      { id: "waxing-full-legs", name: "Full Legs", minPrice: 50, priceLabel: "$50 and up", startingFrom: true },
      { id: "waxing-half-legs", name: "Half Legs", minPrice: 35, priceLabel: "$35 and up", startingFrom: true },
      { id: "waxing-below-the-knee", name: "Below-the-Knee", minPrice: 35, priceLabel: "$35 and up", startingFrom: true },
      { id: "waxing-full-face", name: "Full Face Wax", minPrice: 35, priceLabel: "$35 and up", startingFrom: true },
      { id: "waxing-stomach", name: "Stomach", minPrice: 30, priceLabel: "$30 and up", startingFrom: true },
      { id: "waxing-back", name: "Back", minPrice: 35, priceLabel: "$35 and up", startingFrom: true },
      { id: "waxing-bikini", name: "Bikini", minPrice: 50, priceLabel: "$50 and up", startingFrom: true },
    ],
  },
  {
    id: "haircuts-styling",
    name: "Haircuts & Styling",
    shortName: "Haircuts",
    description:
      "Personalized cuts, blowouts and styling for every hair length and texture.",
    items: [
      { id: "haircut-super-thick", name: "Super Thick Hair Cut & Style", minPrice: 75, priceLabel: "$75" },
      { id: "haircut-thick", name: "Thick Hair Cut & Style", minPrice: 65, priceLabel: "$65" },
      { id: "haircut-medium", name: "Medium Hair Cut & Style", minPrice: 55, priceLabel: "$55" },
      { id: "haircut-straight-cut", name: "Straight Cut", minPrice: 35, priceLabel: "$35" },
      { id: "haircut-u-cut", name: "U-Cut", minPrice: 45, priceLabel: "$45" },
      {
        id: "haircut-girls",
        name: "Girls Haircut (Under 10 Years)",
        minPrice: 35,
        priceLabel: "$35",
      },
      { id: "hair-wash", name: "Hair Wash", minPrice: 20, priceLabel: "$20" },
      { id: "hair-setting", name: "Hair Setting", minPrice: 50, priceLabel: "$50" },
    ],
  },
  {
    id: "mens-haircuts",
    name: "Men's Haircuts",
    shortName: "Men's Cuts",
    description: "Classic and contemporary haircuts for men and boys.",
    items: [
      { id: "mens-haircut", name: "Men's Haircut", minPrice: 25, priceLabel: "$25" },
      { id: "boys-haircut", name: "Boys Haircut (Under 12 Years)", minPrice: 20, priceLabel: "$20" },
    ],
  },
  {
    id: "makeup-hair",
    name: "Makeup & Hair",
    shortName: "Makeup & Bridal",
    description:
      "Occasion-ready makeup, hairstyling and saree draping, including complete bridal packages.",
    items: [
      { id: "makeup", name: "Makeup", minPrice: 100, priceLabel: "$100" },
      { id: "hairstyles", name: "Hairstyles", minPrice: 100, priceLabel: "$100 and up", startingFrom: true },
      { id: "saree-draping", name: "Saree Draping", minPrice: 50, priceLabel: "$50" },
      {
        id: "bridal-package",
        name: "Bridal Package",
        minPrice: 500,
        priceLabel: "$500",
        includes: ["Bridal Makeup", "Hairstyle", "Saree Draping"],
      },
    ],
  },
  {
    id: "facials",
    name: "Facials",
    shortName: "Facials",
    description:
      "Refreshing facials, cleanups and herbal treatments for a healthy, luminous glow.",
    items: [
      { id: "facial-oxy-bleach", name: "Oxy Bleach", minPrice: 30, priceLabel: "$30 and up", startingFrom: true },
      { id: "facial-d-tan", name: "D-Tan", minPrice: 30, priceLabel: "$30" },
      { id: "facial-natural-dtan", name: "Natural D-Tan", minPrice: 30, priceLabel: "$30" },
      { id: "facial-cleanup", name: "Cleanup", minPrice: 30, priceLabel: "$30" },
      { id: "facial-shahnaz-herbal", name: "Shahnaz Herbal Facial", minPrice: 50, priceLabel: "$50" },
      { id: "facial-fruit", name: "Fruit Facial", minPrice: 55, priceLabel: "$55" },
      { id: "facial-shahnaz-pearl", name: "Shahnaz Pearl Facial", minPrice: 75, priceLabel: "$75" },
      { id: "facial-shahnaz-oxy", name: "Shahnaz Oxy Facial", minPrice: 70, priceLabel: "$70" },
      { id: "facial-shahnaz-gold", name: "Shahnaz Gold Facial", minPrice: 70, priceLabel: "$70" },
      { id: "facial-shahnaz-diamond", name: "Shahnaz Diamond Facial", minPrice: 70, priceLabel: "$70" },
      { id: "facial-vitamin-c", name: "Vitamin C Facial", minPrice: 75, priceLabel: "$75" },
      { id: "facial-hydra", name: "Hydra Facial", minPrice: 100, priceLabel: "$100" },
      { id: "facial-hand-massage", name: "Hand Massage", minPrice: 50, priceLabel: "$50" },
    ],
  },
  {
    id: "tinting",
    name: "Tinting",
    shortName: "Tinting",
    description: "Rich, lasting tint to define brows beautifully.",
    items: [
      { id: "tinting-eyebrow", name: "Eyebrow Tinting", minPrice: 25, priceLabel: "$25" },
    ],
  },
  {
    id: "hair-color-highlights",
    name: "Hair Color & Highlights",
    shortName: "Color",
    description:
      "Dimensional color, balayage and highlights tailored to your hair length.",
    items: [
      {
        id: "balayage-short",
        name: "Full Highlights / Balayage — Short Hair",
        minPrice: 200,
        priceLabel: "$200",
      },
      {
        id: "balayage-medium",
        name: "Full Highlights / Balayage — Medium Hair",
        minPrice: 250,
        priceLabel: "$250",
      },
      {
        id: "balayage-long",
        name: "Full Highlights / Balayage — Long Hair",
        minPrice: 300,
        priceLabel: "$300",
      },
      {
        id: "henna-for-hair",
        name: "Henna for Hair",
        minPrice: 50,
        priceLabel: "$50 and up",
        startingFrom: true,
        note: "Price depends on hair length.",
      },
      {
        id: "global-hair-color",
        name: "Global Hair Color",
        minPrice: 100,
        priceLabel: "$100 and up",
        startingFrom: true,
      },
      {
        id: "root-touch-up",
        name: "Root Touch-Up",
        minPrice: 75,
        priceLabel: "$75 and up",
        startingFrom: true,
      },
      {
        id: "hair-color-regrowth",
        name: "Hair Color (Up to 1 Inch Regrowth)",
        minPrice: 100,
        priceLabel: "$100 and up",
        startingFrom: true,
        note: "Wash and dry included.",
      },
      {
        id: "color-application-only",
        name: "Color Application Only",
        minPrice: 50,
        priceLabel: "$50",
        note: "No wash or blow-dry included.",
      },
      { id: "mens-hair-color", name: "Men's Hair Color", minPrice: 30, priceLabel: "$30" },
    ],
  },
  {
    id: "hair-treatments",
    name: "Hair Treatments",
    shortName: "Treatments",
    description:
      "Restorative oil massages, herbal packs, keratin and smoothing treatments.",
    items: [
      { id: "hair-oil-massage", name: "Hair Oil Massage", minPrice: 50, priceLabel: "$50" },
      { id: "herbal-hair-pack", name: "Herbal Hair Pack", minPrice: 55, priceLabel: "$55" },
      {
        id: "keratin-treatment",
        name: "Keratin Treatment",
        minPrice: 300,
        priceLabel: "$300 and up",
        startingFrom: true,
      },
      {
        id: "hair-straightening",
        name: "Hair Straightening",
        minPrice: 300,
        priceLabel: "$300 and up",
        startingFrom: true,
      },
      {
        id: "permanent-straightening",
        name: "Permanent Straightening",
        minPrice: null,
        priceLabel: "Contact for pricing",
        note: "Permanent straightening is available. Please contact Shilpa for pricing.",
      },
    ],
  },
  {
    id: "hair-spa",
    name: "Hair Spa",
    shortName: "Hair Spa",
    description:
      "Deeply nourishing spa rituals that restore softness, shine and strength.",
    items: [
      { id: "spa-herbal", name: "Herbal Hair Spa", minPrice: 100, priceLabel: "$100" },
      { id: "spa-protein", name: "Protein Hair Spa", minPrice: 100, priceLabel: "$100" },
      { id: "spa-regular", name: "Regular Spa", minPrice: 100, priceLabel: "$100" },
      { id: "spa-deluxe", name: "Deluxe Spa", minPrice: 125, priceLabel: "$125" },
      { id: "spa-luxurious", name: "Luxurious Spa", minPrice: 150, priceLabel: "$150" },
      { id: "spa-kera-boost", name: "Kera Boost Spa", minPrice: 200, priceLabel: "$200" },
      { id: "spa-permanent", name: "Permanent Spa", minPrice: 250, priceLabel: "$250" },
    ],
  },
];

export const pricingDisclaimer =
  "Prices may vary based on hair length, thickness, and service requirements.";

/** Flat list of every bookable item across categories. */
export const allServiceItems: readonly ServiceItem[] = serviceCategories.flatMap(
  (category) => category.items,
);

export function findItem(id: string): ServiceItem | undefined {
  return allServiceItems.find((item) => item.id === id);
}

export function findCategory(id: string): ServiceCategory | undefined {
  return serviceCategories.find((category) => category.id === id);
}

/** Lowest numeric price in a category, ignoring quote-only services. */
export function categoryStartingPrice(category: ServiceCategory): number | null {
  const prices = category.items
    .map((item) => item.minPrice)
    .filter((price): price is number => typeof price === "number");
  if (prices.length === 0) return null;
  return Math.min(...prices);
}

export function categoryStartingLabel(category: ServiceCategory): string {
  const price = categoryStartingPrice(category);
  return price === null ? "Contact for pricing" : `From $${price}`;
}

export function estimateLabel(items: readonly ServiceItem[]): {
  total: number | null;
  hasStartingFrom: boolean;
  hasQuoteOnly: boolean;
} {
  const priced = items.filter(
    (item) => typeof item.minPrice === "number",
  ) as ServiceItem[];
  return {
    total: priced.length
      ? priced.reduce((sum, item) => sum + (item.minPrice ?? 0), 0)
      : null,
    hasStartingFrom: items.some((item) => item.startingFrom),
    hasQuoteOnly: items.some((item) => item.minPrice === null),
  };
}

export function searchServices(query: string): ServiceCategory[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [...serviceCategories];
  return serviceCategories
    .map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          item.name.toLowerCase().includes(needle) ||
          category.name.toLowerCase().includes(needle),
      ),
    }))
    .filter((category) => category.items.length > 0);
}

export type FeaturedService = {
  categoryId: string;
  /** Extra category ids folded into this card for featured display. */
  extraCategoryIds?: readonly string[];
  title: string;
  description: string;
};

export const featuredServices: readonly FeaturedService[] = [
  {
    categoryId: "haircuts-styling",
    title: "Haircuts & Styling",
    description:
      "Precision cuts, blowouts and finishing for short, medium and long hair.",
  },
  {
    categoryId: "hair-color-highlights",
    title: "Hair Color & Highlights",
    description:
      "Global color, root touch-ups, balayage and full highlights by hair length.",
  },
  {
    categoryId: "hair-treatments",
    title: "Hair Treatments",
    description:
      "Keratin, straightening, herbal packs and oil massages for healthier hair.",
  },
  {
    categoryId: "hair-spa",
    title: "Hair Spa",
    description:
      "Herbal, protein and luxurious spa rituals for softness and shine.",
  },
  {
    categoryId: "threading",
    extraCategoryIds: ["tinting"],
    title: "Threading & Tinting",
    description: "Brow shaping, full-face threading and rich eyebrow tinting.",
  },
  {
    categoryId: "waxing",
    title: "Waxing",
    description: "Face and body waxing with gentle, skin-friendly care.",
  },
  {
    categoryId: "facials",
    title: "Facials",
    description:
      "Cleanups, D-tan, hydra and Shahnaz herbal facials for a natural glow.",
  },
  {
    categoryId: "makeup-hair",
    title: "Makeup & Bridal",
    description:
      "Occasion makeup, hairstyling, saree draping and bridal packages.",
  },
];

export function featuredStartingLabel(featured: FeaturedService): string {
  const ids = [featured.categoryId, ...(featured.extraCategoryIds ?? [])];
  const categories = ids
    .map((id) => findCategory(id))
    .filter((category): category is ServiceCategory => Boolean(category));
  const prices = categories
    .map((category) => categoryStartingPrice(category))
    .filter((price): price is number => typeof price === "number");
  return prices.length ? `From $${Math.min(...prices)}` : "Contact for pricing";
}
