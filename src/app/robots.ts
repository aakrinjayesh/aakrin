import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

// Generated once at build time (static export)
export const dynamic = "force-static";

// Crawling is allowed unless ALLOW_INDEXING=false (set that locally and on preview/test
// deployments, which then disallow everything). See src/lib/env.ts.
export default function robots(): MetadataRoute.Robots {
  if (!env.allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
