import type { MetadataRoute } from "next";

// Page paths. Pages are exported with a trailing slash (trailingSlash in next.config.ts), so
// every internal link uses it too: no redirect hop, and links match the canonical URLs.
export const paths = {
  home: "/",
  services: "/services/",
  salesforce: "/salesforce/",
  industries: "/industries/",
  about: "/about/",
  privacy: "/privacy/",
  start: "/start/",
  insights: "/insights/",
} as const;

/** A dedicated service page (src/app/services/[slug]). */
export const servicePath = (slug: string) => `${paths.services}${slug}/`;

/** An article (src/app/insights/[slug]). */
export const insightPath = (slug: string) => `${paths.insights}${slug}/`;

// Public, indexable routes. Add a page here when it ships; the sitemap is built from this list.
// Only publish pages with enough unique content (docs/09-SEO.md).

type SitemapEntry = {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
};

export const publicRoutes: readonly SitemapEntry[] = [
  { path: paths.home, changeFrequency: "monthly", priority: 1 },
  { path: paths.services, changeFrequency: "monthly", priority: 0.9 },
  { path: paths.salesforce, changeFrequency: "monthly", priority: 0.9 },
  { path: paths.industries, changeFrequency: "monthly", priority: 0.8 },
  { path: paths.about, changeFrequency: "monthly", priority: 0.7 },
  { path: paths.privacy, changeFrequency: "yearly", priority: 0.2 },
];
