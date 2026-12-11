import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/home/final-cta";
import { ArticleBody } from "@/components/insights/article-body";
import { ArticleDate } from "@/components/insights/article-date";
import { ArticleToc } from "@/components/insights/article-toc";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { JsonLd } from "@/components/seo/json-ld";
import { pillarLabels, publishedInsights, tableOfContents } from "@/content/insights";
import { insightsPage as copy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo/metadata";
import { insightPath, paths } from "@/lib/seo/routes";
import { blogPostingJsonLd } from "@/lib/seo/structured-data";

// Articles: content in src/content/insights.ts, written to docs/13-CONTENT-PLAYBOOK.md.
// Built at export time; any slug not listed there is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = publishedInsights().map((article) => ({ slug: article.slug }));
  // Static export refuses an empty list. While every article is still a draft, the live build
  // gets one placeholder that renders the 404 page (noindex, never linked, not in the sitemap).
  return slugs.length > 0 ? slugs : [{ slug: "_none" }];
}

const findArticle = (slug: string) => publishedInsights().find((a) => a.slug === slug);

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) return {};
  const metadata = pageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: insightPath(article.slug),
  });
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
    },
    // Drafts only exist on non-indexed builds, but keep them out of any index regardless
    ...(article.draft && { robots: { index: false, follow: false } }),
  };
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const article = findArticle((await params).slug);
  if (!article) notFound();

  const path = insightPath(article.slug);
  const toc = tableOfContents(article);

  return (
    <>
      {article.draft && (
        <p
          role="note"
          className="bg-ink px-4 py-2 text-center font-mono text-xs tracking-[0.06em] text-on-dark uppercase"
        >
          Draft for review. Hidden on the live site until approved in content/insights.ts
        </p>
      )}

      <PageHeader
        breadcrumbs={[
          { name: copy.label, path: paths.insights },
          { name: article.title, path },
        ]}
        eyebrow={pillarLabels[article.pillar]}
        title={article.title}
        lede={article.excerpt}
        actions={false}
      >
        <ArticleDate publishedAt={article.publishedAt} updatedAt={article.updatedAt} />
      </PageHeader>

      <Section tone="surface" aria-label={article.title}>
        <div className="grid gap-8 lg:grid-cols-[13rem_minmax(0,44rem)] lg:gap-16 xl:gap-20">
          {toc.length > 2 && <ArticleToc items={toc} title={copy.onThisPage} />}

          <article className="grid min-w-0 gap-12">
            <ArticleBody blocks={article.content} />

            {article.sources.length > 0 && (
              <section aria-labelledby="sources-title" className="border-t border-line pt-6">
                <h2 id="sources-title" className="mb-3 text-lg">
                  {copy.sources}
                </h2>
                <ul className="grid gap-1.5 text-sm">
                  {article.sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noopener" className="text-body">
                        {source.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        </div>
      </Section>

      <FinalCta />
      <JsonLd
        data={blogPostingJsonLd({
          headline: article.title,
          description: article.metaDescription,
          path,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          section: pillarLabels[article.pillar],
          keywords: [article.primaryKeyword, ...article.secondaryKeywords],
        })}
      />
    </>
  );
}
