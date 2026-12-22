import SectionHeading from "@/components/shared/SectionHeading";
import ServiceCard from "@/components/services/ServiceCard";
import {
  featuredServices,
  featuredStartingLabel,
  findCategory,
} from "@/data/services";
import { routes } from "@/lib/site";
import { categoryPhotos } from "@/data/photos";
import type { PhotoKey } from "@/data/photos";

const photoOverrides: Record<string, PhotoKey> = {
  "haircuts-styling": "haircut",
  "hair-color-highlights": "balayage",
  "hair-treatments": "oil",
  "hair-spa": "spa",
  threading: "threading",
  waxing: "waxing",
  facials: "facial",
  "makeup-hair": "bridal-makeup-service",
  "mens-haircuts": "mens",
  tinting: "tinting",
};

export default function FeaturedServices() {
  return (
    <section aria-labelledby="services-heading" className="bg-ivory py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Salon Menu"
          title={<span id="services-heading">Our Beauty Services</span>}
          subtitle="Discover the perfect service for your next look."
        />
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((featured) => {
            const category = findCategory(featured.categoryId);
            if (!category) return null;
            return (
              <li key={featured.categoryId} className="h-full">
                <ServiceCard
                  href={`${routes.services}#${featured.categoryId}`}
                  title={featured.title}
                  description={featured.description}
                  priceLabel={featuredStartingLabel(featured)}
                  categoryId={featured.categoryId}
                  photoOverride={
                    photoOverrides[featured.categoryId] ??
                    (categoryPhotos[featured.categoryId] as PhotoKey | undefined)
                  }
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
