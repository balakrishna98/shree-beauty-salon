export type ServiceItem = {
  id: string;
  name: string;
  /** Minimum numeric price in USD; null when a custom quote is required. */
  minPrice: number | null;
  /** Price exactly as worded on the salon's brochure. */
  priceLabel: string;
  /** Brochure marks this price as "and up". */
  startingFrom?: boolean;
  /** Optional clarifying note from the brochure. */
  note?: string;
  /** Optional list of what a package includes. */
  includes?: readonly string[];
};

export type ServiceCategory = {
  id: string;
  name: string;
  shortName: string;
  description: string;
  items: readonly ServiceItem[];
};

export type GalleryCategory =
  | "haircuts"
  | "hair-color"
  | "highlights"
  | "hairstyles"
  | "bridal-makeup"
  | "beauty-services";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
};

export type FaqEntry = {
  question: string;
  answer: string;
};

export type AppointmentDraft = {
  services: ServiceItem[];
  preferredDate: string;
  preferredTime: string;
  alternateDate?: string;
  instructions?: string;
  fullName: string;
  phone: string;
  email?: string;
  notes?: string;
};
