/**
 * Central photo registry — all 17 AI-generated style-inspiration images.
 *
 * Rules (from KIRO.md):
 *  - Every photo is AI-generated style inspiration; actual results vary.
 *  - Never label models as Shilpa or as actual customers.
 *  - Use next/image, lazy loading (except hero), stable aspect ratios.
 *  - Map by service category ID, not by display order.
 */

export const AI_DISCLAIMER =
  "AI-generated style inspiration. Actual results vary.";

export type PhotoKey =
  | "hero"
  | "haircut"
  | "curls"
  | "balayage"
  | "straight"
  | "spa"
  | "oil"
  | "henna"
  | "mens"
  | "threading"
  | "tinting"
  | "waxing"
  | "facial"
  | "massage"
  | "bridal"
  | "updo"
  | "saree"
  | "bridal-makeup-service";

export type PhotoEntry = {
  key: PhotoKey;
  src: string;
  alt: string;
  /** Display label used in gallery captions and modal titles. */
  caption: string;
  width: number;
  height: number;
};

export const photos: Record<PhotoKey, PhotoEntry> = {
  hero: {
    key: "hero",
    src: "/images/shree-ai/hero.webp",
    alt: "AI-generated style inspiration: Indian woman with long, flowing dark hair with caramel highlights in a luxury pink salon",
    caption: "Signature Wavy Hair Look",
    width: 800,
    height: 1000,
  },
  haircut: {
    key: "haircut",
    src: "/images/shree-ai/haircut.webp",
    alt: "AI-generated style inspiration: perfectly layered U-cut hairstyle with glossy straight ends in a salon setting",
    caption: "Layered Haircut & Styling",
    width: 800,
    height: 800,
  },
  curls: {
    key: "curls",
    src: "/images/shree-ai/curls.webp",
    alt: "AI-generated style inspiration: thick curly hair cut and styled with natural volume, model smiling in a salon",
    caption: "Thick & Curly Hair Styling",
    width: 800,
    height: 800,
  },
  balayage: {
    key: "balayage",
    src: "/images/shree-ai/balayage.webp",
    alt: "AI-generated style inspiration: dark hair with caramel balayage highlights flowing in waves over the shoulders",
    caption: "Balayage & Highlights",
    width: 800,
    height: 800,
  },
  straight: {
    key: "straight",
    src: "/images/shree-ai/straight.webp",
    alt: "AI-generated style inspiration: sleek, perfectly straight hair with a glossy shine treatment finish in salon",
    caption: "Straightening & Keratin Treatment",
    width: 800,
    height: 800,
  },
  spa: {
    key: "spa",
    src: "/images/shree-ai/spa.webp",
    alt: "AI-generated style inspiration: relaxing hair wash and scalp treatment in a luxury pink salon setting",
    caption: "Hair Spa & Wash Treatment",
    width: 800,
    height: 800,
  },
  oil: {
    key: "oil",
    src: "/images/shree-ai/oil.webp",
    alt: "AI-generated style inspiration: golden hair oil serum being applied to dark hair roots in a spa environment",
    caption: "Hair Oil Treatment",
    width: 800,
    height: 800,
  },
  henna: {
    key: "henna",
    src: "/images/shree-ai/henna.webp",
    alt: "AI-generated style inspiration: professional henna hair color application with brush and bowl in pink salon",
    caption: "Henna & Herbal Hair Color",
    width: 800,
    height: 800,
  },
  mens: {
    key: "mens",
    src: "/images/shree-ai/mens.webp",
    alt: "AI-generated style inspiration: modern men's haircut with textured top and clean fade sides in a stylish salon",
    caption: "Men's Haircut",
    width: 800,
    height: 800,
  },
  threading: {
    key: "threading",
    src: "/images/shree-ai/threading.webp",
    alt: "AI-generated style inspiration: precise eyebrow threading technique with thread held at forehead",
    caption: "Eyebrow Threading",
    width: 800,
    height: 800,
  },
  tinting: {
    key: "tinting",
    src: "/images/shree-ai/tinting.webp",
    alt: "AI-generated style inspiration: defined, well-shaped eyebrow close-up after tinting treatment",
    caption: "Eyebrow Tinting",
    width: 800,
    height: 800,
  },
  waxing: {
    key: "waxing",
    src: "/images/shree-ai/waxing.webp",
    alt: "AI-generated style inspiration: golden wax preparation in brass bowl with waxing strips on marble surface",
    caption: "Professional Waxing",
    width: 800,
    height: 800,
  },
  facial: {
    key: "facial",
    src: "/images/shree-ai/facial.webp",
    alt: "AI-generated style inspiration: relaxing luxury facial mask being applied with gold-handled brush in salon",
    caption: "Luxury Facial Treatment",
    width: 800,
    height: 800,
  },
  massage: {
    key: "massage",
    src: "/images/shree-ai/massage.webp",
    alt: "AI-generated style inspiration: soothing hand massage with rose petals and gold-toned spa accessories",
    caption: "Hand Massage",
    width: 800,
    height: 800,
  },
  bridal: {
    key: "bridal",
    src: "/images/shree-ai/bridal.webp",
    alt: "AI-generated style inspiration: Indian bride wearing traditional red silk saree with gold jewelry, maang tikka and jasmine flowers in a salon setting",
    caption: "Indian Bridal Makeup & Styling",
    width: 800,
    height: 800,
  },
  updo: {
    key: "updo",
    src: "/images/shree-ai/updo.webp",
    alt: "AI-generated style inspiration: elegant Indian bridal bun hairstyle with jasmine flowers and gold jewelled pins",
    caption: "Bridal Updo & Hair Setting",
    width: 800,
    height: 800,
  },
  saree: {
    key: "saree",
    src: "/images/shree-ai/saree.webp",
    alt: "AI-generated style inspiration: perfectly draped deep magenta silk saree with gold zari border and bangles",
    caption: "Saree Draping",
    width: 800,
    height: 800,
  },
  "bridal-makeup-service": {
    key: "bridal-makeup-service",
    src: "/images/shree-ai/bridal-makeup-service.webp",
    alt: "AI-generated style inspiration: Indian bride receiving professional makeup with brush near face, elegant traditional jewelry and soft pink surroundings",
    caption: "Bridal Makeup Service",
    width: 800,
    height: 800,
  },
};

/**
 * Maps each service category ID (from services.ts) to its primary photo.
 * Also provides optional secondary photos for variety where available.
 */
export const categoryPhotos: Record<string, PhotoKey> = {
  threading: "threading",
  waxing: "waxing",
  "haircuts-styling": "haircut",
  "mens-haircuts": "mens",
  "makeup-hair": "bridal",
  facials: "facial",
  tinting: "tinting",
  "hair-color-highlights": "balayage",
  "hair-treatments": "oil",
  "hair-spa": "spa",
};

/**
 * Maps individual service item IDs to their most specific photo.
 * Falls back to the category photo when not listed here.
 */
export const serviceItemPhotos: Record<string, PhotoKey> = {
  // Haircuts
  "haircut-super-thick": "curls",
  "haircut-thick": "curls",
  "haircut-medium": "haircut",
  "haircut-straight-cut": "straight",
  "haircut-u-cut": "haircut",
  "haircut-girls": "curls",
  "hair-wash": "spa",
  "hair-setting": "updo",
  // Men's
  "mens-haircut": "mens",
  "boys-haircut": "mens",
  // Color
  "balayage-short": "balayage",
  "balayage-medium": "balayage",
  "balayage-long": "balayage",
  "henna-for-hair": "henna",
  "global-hair-color": "balayage",
  "root-touch-up": "balayage",
  "hair-color-regrowth": "balayage",
  "color-application-only": "balayage",
  "mens-hair-color": "mens",
  // Treatments
  "hair-oil-massage": "oil",
  "herbal-hair-pack": "henna",
  "keratin-treatment": "straight",
  "hair-straightening": "straight",
  "permanent-straightening": "straight",
  // Spa
  "spa-herbal": "spa",
  "spa-protein": "spa",
  "spa-regular": "spa",
  "spa-deluxe": "spa",
  "spa-luxurious": "spa",
  "spa-kera-boost": "spa",
  "spa-permanent": "spa",
  // Threading
  "threading-eyebrows": "threading",
  "threading-chin": "threading",
  "threading-upper-lip": "threading",
  "threading-sideburns": "threading",
  "threading-full-face": "threading",
  // Tinting
  "tinting-eyebrow": "tinting",
  // Waxing
  "waxing-arms": "waxing",
  "waxing-underarms": "waxing",
  "waxing-full-legs": "waxing",
  "waxing-half-legs": "waxing",
  "waxing-below-the-knee": "waxing",
  "waxing-full-face": "waxing",
  "waxing-stomach": "waxing",
  "waxing-back": "waxing",
  "waxing-bikini": "waxing",
  // Facials
  "facial-oxy-bleach": "facial",
  "facial-d-tan": "facial",
  "facial-natural-dtan": "facial",
  "facial-cleanup": "facial",
  "facial-shahnaz-herbal": "facial",
  "facial-fruit": "facial",
  "facial-shahnaz-pearl": "facial",
  "facial-shahnaz-oxy": "facial",
  "facial-shahnaz-gold": "facial",
  "facial-shahnaz-diamond": "facial",
  "facial-vitamin-c": "facial",
  "facial-hydra": "facial",
  "facial-hand-massage": "massage",
  // Makeup & Bridal
  makeup: "bridal",
  hairstyles: "updo",
  "saree-draping": "saree",
  "bridal-package": "bridal",
};

/** All 16 service photos in gallery display order (hero excluded). */
export const galleryPhotoKeys: PhotoKey[] = [
  "bridal",
  "updo",
  "saree",
  "haircut",
  "curls",
  "straight",
  "balayage",
  "henna",
  "spa",
  "oil",
  "facial",
  "massage",
  "threading",
  "tinting",
  "waxing",
  "mens",
];

export type GalleryPhotoCategory =
  | "all"
  | "bridal-makeup"
  | "haircuts"
  | "hair-color"
  | "beauty-services";

export const galleryPhotoCategoryMap: Record<
  Exclude<GalleryPhotoCategory, "all">,
  PhotoKey[]
> = {
  "bridal-makeup": ["bridal", "updo", "saree"],
  haircuts: ["haircut", "curls", "straight", "mens"],
  "hair-color": ["balayage", "henna", "spa", "oil"],
  "beauty-services": ["facial", "massage", "threading", "tinting", "waxing"],
};
