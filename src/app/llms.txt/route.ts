import { faqsFor } from "@/content/faq";
import { industries } from "@/content/industries";
import { liveInsights } from "@/content/insights";
import { aboutPage, industriesPage, salesforcePage, servicesPage } from "@/content/pages";
import { platforms } from "@/content/platforms";
import { publishedServicePages } from "@/content/service-pages";
import { services } from "@/content/services";
import { positioning, site } from "@/content/site";
import { confirmed, type Inline } from "@/content/types";
import { env } from "@/lib/env";
import { features } from "@/lib/features";
import { defaultDescription } from "@/lib/seo/metadata";
import { insightPath, paths, servicePath } from "@/lib/seo/routes";

// /llms.txt: a plain Markdown summary of the site for AI tools, in the llmstxt.org format
// (H1 name, blockquote summary, free text, then H2 sections of "- [name](url): notes" links).
// Built from the same content files as the pages, and only from confirmed facts, so it can't
// drift from what the site says. Who may crawl is still decided by robots.txt, not this file.

// Generated once at build time (static export)
export const dynamic = "force-static";

const url = (path: string) => `${env.siteUrl}${path}`;
const link = (name: string, href: string, notes?: string) =>
  `- [${name}](${href})${notes ? `: ${notes}` : ""}`;

/** FAQ copy as Markdown, its links kept as links (site paths made absolute). */
const inlineToMarkdown = (parts: readonly Inline[]) =>
  parts
    .map((part) =>
      typeof part === "string"
        ? part
        : `[${part.label}](${part.href.startsWith("/") ? url(part.href) : part.href})`,
    )
    .join("")
    .trim();

export function GET() {
  // Dedicated service pages, live ones only: drafts never go in llms.txt
  const servicePages = new Map(
    publishedServicePages()
      .filter((page) => !page.draft)
      .map((page) => [page.serviceId, servicePath(page.service.slug)]),
  );

  const lines = [
    `# ${site.name}`,
    "",
    `> ${positioning.primary} ${positioning.secondary}`,
    "",
    `${site.name} (${site.companyName}) is based in ${site.address.locality}, ${site.address.countryName}, and works with clients worldwide.`,
    "",
    `Contact: ${site.email} · Book a consultation: ${site.calendlyUrl} · LinkedIn: ${site.linkedinUrl}`,
    "",
    "## Pages",
    "",
    link("Home", url(paths.home), defaultDescription),
    link(servicesPage.label, url(paths.services), servicesPage.meta.description),
    link(salesforcePage.label, url(paths.salesforce), salesforcePage.meta.description),
    link(industriesPage.label, url(paths.industries), industriesPage.meta.description),
    link(aboutPage.label, url(paths.about), aboutPage.meta.description),
    "",
    "## Services",
    "",
    ...confirmed(services).map((service) =>
      link(
        service.title,
        url(servicePages.get(service.id) ?? `${paths.services}#${service.slug ?? service.id}`),
        service.summary,
      ),
    ),
    "",
    "## Salesforce clouds and platforms",
    "",
    ...confirmed(platforms).map((platform) =>
      link(platform.name, url(`${paths.salesforce}#${platform.slug}`), platform.summary),
    ),
    "",
    "## Industries",
    "",
    ...confirmed(industries).map((industry) =>
      link(
        industry.name,
        url(`${paths.industries}#${industry.slug ?? industry.id}`),
        industry.summary,
      ),
    ),
    "",
    // Live articles only: drafts never go in llms.txt
    ...(liveInsights().length > 0
      ? [
          "## Insights",
          "",
          ...liveInsights().map((article) =>
            link(article.title, url(insightPath(article.slug)), article.metaDescription),
          ),
          "",
        ]
      : []),
    "## FAQ",
    "",
    ...faqsFor({ quiz: features.quiz }).map((faq) =>
      link(faq.question, url(`${paths.home}#faq`), inlineToMarkdown(faq.answer)),
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
