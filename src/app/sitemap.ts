import type { MetadataRoute } from "next";
import { liveInsights } from "@/content/insights";
import { publishedServicePages } from "@/content/service-pages";
import { env } from "@/lib/env";
import { insightPath, paths, publicRoutes, servicePath } from "@/lib/seo/routes";

// Generated once at build time (static export)
export const dynamic = "force-static";

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePages = publishedServicePages()
    .filter((page) => !page.draft)
    .map((page) => ({
      path: servicePath(page.service.slug),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));
  // Live articles only (drafts never), plus the listing once it has at least one
  const articles = liveInsights();
  const insightPages = [
    ...(articles.length > 0
      ? [{ path: paths.insights, changeFrequency: "weekly" as const, priority: 0.6 }]
      : []),
    ...articles.map((article) => ({
      path: insightPath(article.slug),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      lastModified: article.updatedAt ?? article.publishedAt,
    })),
  ];
  const routes: { path: string; priority: number; lastModified?: string; changeFrequency: Freq }[] =
    [...publicRoutes, ...servicePages, ...insightPages];
  return routes.map((route) => ({
    url: `${env.siteUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.lastModified && { lastModified: route.lastModified }),
  }));
}
