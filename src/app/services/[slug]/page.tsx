import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientLogos } from "@/components/home/client-logos";
import { FaqSection } from "@/components/home/faq-section";
import { FinalCta } from "@/components/home/final-cta";
import { HowWeWork } from "@/components/home/how-we-work";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { JsonLd } from "@/components/seo/json-ld";
import { MetaLabel, indexLabel } from "@/components/ui/meta-label";
import { audiences } from "@/content/audiences";
import { servicesPage } from "@/content/pages";
import { platforms } from "@/content/platforms";
import { publishedServicePages, serviceHref } from "@/content/service-pages";
import { services } from "@/content/services";
import { confirmed } from "@/content/types";
import { pageMetadata } from "@/lib/seo/metadata";
import { paths, servicePath } from "@/lib/seo/routes";
import { serviceJsonLd } from "@/lib/seo/structured-data";

// Dedicated service pages: content in src/content/service-pages.ts. Built at export time;
// any slug not listed there is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = publishedServicePages().map((page) => ({ slug: page.service.slug }));
  // Static export refuses an empty list. While every page is still a draft, the live build gets
  // one placeholder that renders the 404 page (noindex, never linked, not in the sitemap). It
  // disappears as soon as one page is confirmed.
  return slugs.length > 0 ? slugs : [{ slug: "_none" }];
}

const findPage = (slug: string) => publishedServicePages().find((p) => p.service.slug === slug);

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const page = findPage((await params).slug);
  if (!page) return {};
  const metadata = pageMetadata({ ...page.meta, path: servicePath(page.service.slug) });
  // Drafts only exist on non-indexed builds, but keep them out of any index regardless
  return page.draft ? { ...metadata, robots: { index: false, follow: false } } : metadata;
}

const chip =
  "inline-flex rounded-md border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink no-underline transition-colors hover:border-accent hover:text-accent-strong";

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const page = findPage((await params).slug);
  if (!page) notFound();

  const path = servicePath(page.service.slug);
  const pagePlatforms = confirmed(platforms).filter((p) => page.platformIds.includes(p.id));
  const related = confirmed(services).filter((s) => page.relatedServiceIds.includes(s.id));
  const audienceCopy = [
    { audience: audiences.find((a) => a.id === "partner"), text: page.audiences.partner },
    { audience: audiences.find((a) => a.id === "business"), text: page.audiences.business },
  ];

  return (
    <>
      {page.draft && (
        <p
          role="note"
          className="bg-ink px-4 py-2 text-center font-mono text-xs tracking-[0.06em] text-on-dark uppercase"
        >
          Draft for review. Hidden on the live site until approved in content/service-pages.ts
        </p>
      )}

      <PageHeader
        breadcrumbs={[
          { name: servicesPage.label, path: paths.services },
          { name: page.service.title, path },
        ]}
        eyebrow={page.eyebrow}
        title={page.title}
        lede={page.lede}
      />

      <ClientLogos />

      <Section aria-labelledby="when-title">
        <SectionHeader id="when-title" title={page.whenToUse.title} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {page.whenToUse.items.map((item) => (
            <li
              key={item.title}
              className="grid content-start gap-3 rounded-card border border-line bg-surface p-6"
            >
              <h3 className="text-xl">{item.title}</h3>
              <p className="text-sm">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" aria-labelledby="scope-title">
        <SectionHeader
          id="scope-title"
          title={page.scope.title}
          description={<p>{page.scope.description}</p>}
        />
        <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {page.scope.items.map((item, i) => (
            <li key={item.title} className="grid content-start gap-2 border-t border-line pt-4">
              <MetaLabel tone="accent">{indexLabel(i)}</MetaLabel>
              <h3 className="text-lg">{item.title}</h3>
              <p className="text-sm">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section aria-labelledby="outcomes-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader id="outcomes-title" title={page.outcomes.title} className="mb-6" />
            <ul className="grid gap-3">
              {page.outcomes.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-0.5 font-semibold text-accent-strong">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader id="audiences-title" title={page.audiences.title} className="mb-6" />
            <ul className="grid gap-4">
              {audienceCopy.map(({ audience, text }) => (
                <li
                  key={audience?.id}
                  className="grid gap-2 rounded-card border border-line bg-surface p-6"
                >
                  <MetaLabel as="p" tone="accent">
                    {audience?.label}
                  </MetaLabel>
                  <p className="text-sm">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <HowWeWork />

      <Section aria-labelledby="related-title">
        <SectionHeader id="related-title" title="Related Salesforce clouds and services" />
        <div className="grid gap-8 lg:grid-cols-2">
          {pagePlatforms.length > 0 && (
            <div className="grid content-start gap-3">
              <MetaLabel as="p">Salesforce clouds</MetaLabel>
              <ul className="flex flex-wrap gap-2">
                {pagePlatforms.map((platform) => (
                  <li key={platform.id}>
                    <Link href={`${paths.salesforce}#${platform.slug}`} className={chip}>
                      {platform.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {related.length > 0 && (
            <div className="grid content-start gap-3">
              <MetaLabel as="p">Related services</MetaLabel>
              <ul className="flex flex-wrap gap-2">
                {related.map((service) => (
                  <li key={service.id}>
                    <Link href={serviceHref(service)} className={chip}>
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      <FaqSection
        items={page.faqs}
        copy={{ eyebrow: "FAQ", title: `${page.service.title}: common questions` }}
        structuredData={false}
      />
      <FinalCta />
      <JsonLd data={serviceJsonLd({ name: page.service.title, description: page.lede, path })} />
    </>
  );
}
