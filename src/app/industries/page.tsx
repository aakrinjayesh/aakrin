import { ExpertiseSection } from "@/components/home/expertise-section";
import { FinalCta } from "@/components/home/final-cta";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { MetaLabel, indexLabel } from "@/components/ui/meta-label";
import { industries } from "@/content/industries";
import { industriesPage as copy } from "@/content/pages";
import { confirmed } from "@/content/types";
import { pageMetadata } from "@/lib/seo/metadata";
import { paths } from "@/lib/seo/routes";

export const metadata = pageMetadata({ ...copy.meta, path: paths.industries });

export default function IndustriesPage() {
  const list = confirmed(industries);

  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: copy.label, path: paths.industries }]}
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
      />

      <Section aria-labelledby="industry-list-title">
        <SectionHeader
          id="industry-list-title"
          eyebrow={copy.list.eyebrow}
          title={copy.list.title}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((industry, i) => (
            <li
              key={industry.id}
              id={industry.slug ?? industry.id}
              className="grid scroll-mt-28 content-start gap-3 rounded-card border border-line bg-surface p-6"
            >
              <MetaLabel>{indexLabel(i)}</MetaLabel>
              <h3 className="text-xl">{industry.name}</h3>
              {industry.summary && <p className="text-sm">{industry.summary}</p>}
            </li>
          ))}
        </ul>
      </Section>

      <ExpertiseSection pageLink />
      <FinalCta />
    </>
  );
}
