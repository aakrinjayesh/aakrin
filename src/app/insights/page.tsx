import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/home/final-cta";
import { ArticleDate } from "@/components/insights/article-date";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { MetaLabel } from "@/components/ui/meta-label";
import { liveInsights, pillarLabels, publishedInsights } from "@/content/insights";
import { insightsPage as copy } from "@/content/pages";
import { linkArrowClasses } from "@/components/ui/button-styles";
import { pageMetadata } from "@/lib/seo/metadata";
import { insightPath, paths } from "@/lib/seo/routes";

// Article listing. Not in the main navigation yet (docs/05 lists "Insights"; add it once
// articles are live). Until the first article is live it is noindex and left out of the sitemap,
// so an empty listing never reaches search results.
export const metadata: Metadata = {
  ...pageMetadata({ ...copy.meta, path: paths.insights }),
  ...(liveInsights().length === 0 && { robots: { index: false, follow: true } }),
};

export default function InsightsPage() {
  const articles = publishedInsights();

  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: copy.label, path: paths.insights }]}
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
        actions={false}
      />

      <Section aria-label={copy.title}>
        {articles.length === 0 ? (
          <p>{copy.empty}</p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {articles.map((article) => (
              <li
                key={article.slug}
                className="grid content-start gap-3 rounded-card border border-line bg-surface p-6"
              >
                <MetaLabel as="p" tone="accent">
                  {pillarLabels[article.pillar]}
                  {article.draft && " · Draft"}
                </MetaLabel>
                <h2 className="text-xl">
                  <Link
                    href={insightPath(article.slug)}
                    className="text-ink no-underline hover:text-accent-strong"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="text-sm">{article.metaDescription}</p>
                <ArticleDate publishedAt={article.publishedAt} updatedAt={article.updatedAt} />
                <Link
                  href={insightPath(article.slug)}
                  className={linkArrowClasses}
                  aria-label={`${copy.readMore}: ${article.title}`}
                >
                  {copy.readMore}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <FinalCta />
    </>
  );
}
