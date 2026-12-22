import type { MetadataRoute } from "next";
import { routes, siteOrigin } from "@/lib/site";
import { serviceCategories } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  // Deterministic timestamp keeps prerendering stable under Cache Components.
  const lastModified = new Date("2025-01-01T00:00:00.000Z");
  const pages: MetadataRoute.Sitemap = [
    ...Object.values(routes)
      .filter((path) => path !== routes.priceList)
      .map((path) => ({
        url: `${siteOrigin}${path === "/" ? "" : path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: path === routes.home ? 1 : 0.8,
      })),
    ...serviceCategories.map((category) => ({
      url: `${siteOrigin}${routes.services}#${category.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
  return pages;
}
