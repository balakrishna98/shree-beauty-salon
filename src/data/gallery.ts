import type { GalleryCategory, GalleryItem } from "@/types";

export const galleryCategories: readonly {
  id: GalleryCategory | "all";
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "haircuts", label: "Haircuts" },
  { id: "hair-color", label: "Hair Color" },
  { id: "highlights", label: "Highlights" },
  { id: "hairstyles", label: "Hairstyles" },
  { id: "bridal-makeup", label: "Bridal Makeup" },
  { id: "beauty-services", label: "Beauty Services" },
];

/**
 * Artwork shown in the gallery. Every piece is original salon-brand artwork
 * and is labeled "Style Inspiration". To show real client work, drop photos
 * into /public/images/gallery and update src/width/height here — nothing
 * else in the app needs to change.
 */
export const galleryItems: readonly GalleryItem[] = [
  {
    id: "inspo-long-layers",
    src: "/images/gallery/inspo-long-layers.svg",
    alt: "Style inspiration: long layered haircut with soft ends and gold florals",
    caption: "Style Inspiration — Long Layered Cut",
    category: "haircuts",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-u-cut",
    src: "/images/gallery/inspo-u-cut.svg",
    alt: "Style inspiration: U-cut hairstyle illustration with flowing hair and pink peonies",
    caption: "Style Inspiration — U-Cut Shape",
    category: "haircuts",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-global-color",
    src: "/images/gallery/inspo-global-color.svg",
    alt: "Style inspiration: global hair color with glossy finish and rose gold accents",
    caption: "Style Inspiration — Global Color",
    category: "hair-color",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-balayage",
    src: "/images/gallery/inspo-balayage.svg",
    alt: "Style inspiration: balayage highlights with caramel ribbons on dark hair",
    caption: "Style Inspiration — Caramel Balayage",
    category: "highlights",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-money-pieces",
    src: "/images/gallery/inspo-money-pieces.svg",
    alt: "Style inspiration: face-framing highlights with soft waves and gold leaves",
    caption: "Style Inspiration — Face-Framing Highlights",
    category: "highlights",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-braid-updo",
    src: "/images/gallery/inspo-braid-updo.svg",
    alt: "Style inspiration: braided occasion hairstyle with delicate gold pins",
    caption: "Style Inspiration — Braided Updo",
    category: "hairstyles",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-soft-waves",
    src: "/images/gallery/inspo-soft-waves.svg",
    alt: "Style inspiration: soft glam waves hairstyle with pink floral accents",
    caption: "Style Inspiration — Soft Glam Waves",
    category: "hairstyles",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-bridal-look",
    src: "/images/gallery/inspo-bridal-look.svg",
    alt: "Style inspiration: Indian bridal makeup look with saree drape and gold jewelry lines",
    caption: "Style Inspiration — Indian Bridal Look",
    category: "bridal-makeup",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-bridal-hair",
    src: "/images/gallery/inspo-bridal-hair.svg",
    alt: "Style inspiration: bridal hairstyle with bun, florals and maang tikka lines",
    caption: "Style Inspiration — Bridal Hairstyle",
    category: "bridal-makeup",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-saree-draping",
    src: "/images/gallery/inspo-saree-draping.svg",
    alt: "Style inspiration: saree draping with pleats and rose gold embellishment",
    caption: "Style Inspiration — Saree Draping",
    category: "hairstyles",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-threading",
    src: "/images/gallery/inspo-threading.svg",
    alt: "Style inspiration: eyebrow threading art with precise arch and gold linework",
    caption: "Style Inspiration — Brow Threading",
    category: "beauty-services",
    width: 800,
    height: 1000,
  },
  {
    id: "inspo-facial",
    src: "/images/gallery/inspo-facial.svg",
    alt: "Style inspiration: relaxing facial treatment art with soft petals and gold arcs",
    caption: "Style Inspiration — Radiance Facial",
    category: "beauty-services",
    width: 800,
    height: 1000,
  },
];
