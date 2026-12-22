/**
 * Site origin configuration.
 *
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment (for example
 * https://www.shreebeautyclt.com) so canonical URLs, the sitemap and
 * robots.txt always point at the live domain.
 */
export const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

export function absoluteUrl(path = "/"): string {
  return `${siteOrigin}${path.startsWith("/") ? path : `/${path}`}`;
}

export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  gallery: "/gallery",
  contact: "/contact",
  appointment: "/appointment",
  privacy: "/privacy",
  priceList: "/price-list",
} as const;
