import Link from "next/link";
import type { ReactNode } from "react";
import { AudiencePaths } from "@/components/home/audience-paths";
import { ClientLogos } from "@/components/home/client-logos";
import { FinalCta } from "@/components/home/final-cta";
import { HowWeWork } from "@/components/home/how-we-work";
import { WhyAakrin } from "@/components/home/why-aakrin";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { JsonLd } from "@/components/seo/json-ld";
import { aboutPage as copy } from "@/content/pages";
import { platforms } from "@/content/platforms";
import { site } from "@/content/site";
import { confirmed } from "@/content/types";
import { pageMetadata } from "@/lib/seo/metadata";
import { paths } from "@/lib/seo/routes";
import { aboutPageJsonLd } from "@/lib/seo/structured-data";

export const metadata = pageMetadata({
  absoluteTitle: `${copy.meta.title} | Salesforce Engineering Company`,
  description: copy.meta.description,
  path: paths.about,
});

const inlineLink = "font-semibold text-accent-strong underline underline-offset-4";

export default function AboutPage() {
  const { address } = site;
  const { facts } = copy;

  const rows: { term: string; detail: ReactNode }[] = [
    { term: facts.company, detail: site.companyName },
    {
      term: facts.based,
      detail: (
        <address className="not-italic">
          {address.streetAddress}, {address.locality} {address.postalCode}, {address.countryName}
        </address>
      ),
    },
    { term: facts.worksWith, detail: facts.worksWithValue },
    {
      term: facts.platforms,
      detail: (
        <ul className="flex flex-wrap gap-x-3 gap-y-1">
          {confirmed(platforms).map((platform) => (
            <li key={platform.id}>
              <Link href={`${paths.salesforce}#${platform.slug}`} className={inlineLink}>
                {platform.name}
              </Link>
            </li>
          ))}
        </ul>
      ),
    },
    {
      term: facts.contact,
      detail: (
        <span className="flex flex-wrap gap-x-4 gap-y-1">
          <a href={`mailto:${site.email}`} className={inlineLink}>
            {site.email}
          </a>
          <a href={site.linkedinUrl} target="_blank" rel="noopener" className={inlineLink}>
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </span>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: copy.label, path: paths.about }]}
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
      />

      <Section aria-labelledby="facts-title">
        <SectionHeader id="facts-title" eyebrow={facts.eyebrow} title={facts.title} />
        <dl className="grid max-w-[56rem] rounded-card border border-line bg-surface">
          {rows.map((row) => (
            <div
              key={row.term}
              className="grid gap-1 border-t border-line px-5 py-4 first:border-t-0 sm:grid-cols-[12rem_1fr] sm:gap-6 sm:px-6"
            >
              <dt className="text-xs font-semibold tracking-[0.1em] text-ink uppercase sm:pt-1">
                {row.term}
              </dt>
              <dd className="text-body">{row.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <WhyAakrin />
      <ClientLogos />
      <AudiencePaths />
      <HowWeWork />
      <FinalCta />
      <JsonLd data={aboutPageJsonLd(paths.about, copy.meta.description)} />
    </>
  );
}
