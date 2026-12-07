import { Cta } from "@/components/cta/cta";
import { FinalCta } from "@/components/home/final-cta";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { MetaLabel } from "@/components/ui/meta-label";
import { salesforcePage as copy } from "@/content/pages";
import { platformGroups, platforms, type PlatformGroup } from "@/content/platforms";
import { confirmed } from "@/content/types";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/seo/metadata";
import { paths } from "@/lib/seo/routes";

export const metadata = pageMetadata({ ...copy.meta, path: paths.salesforce });

export default function SalesforcePage() {
  const list = confirmed(platforms);
  const groups = (Object.keys(platformGroups) as PlatformGroup[])
    .map((group) => ({ group, items: list.filter((platform) => platform.group === group) }))
    .filter(({ items }) => items.length > 0);

  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: copy.label, path: paths.salesforce }]}
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
      />

      {groups.map(({ group, items }, i) => (
        <Section
          key={group}
          tone={i % 2 === 0 ? "canvas" : "surface"}
          aria-labelledby={`${group}-title`}
        >
          <SectionHeader id={`${group}-title`} title={platformGroups[group]} />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((platform) => (
              <li
                key={platform.id}
                id={platform.slug}
                className={cn(
                  "grid scroll-mt-28 content-start gap-3 rounded-card border p-6",
                  group === "data-ai"
                    ? "border-accent/35 bg-accent-tint/60"
                    : "border-line bg-surface",
                )}
              >
                <h3 className="text-xl">{platform.name}</h3>
                <p className="text-sm">{platform.summary}</p>
                <div className="grid gap-1.5 border-t border-line pt-3">
                  <MetaLabel as="p">{copy.typicalWorkLabel}</MetaLabel>
                  <p className="text-sm">{platform.typicalWork}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section tone={groups.length % 2 === 0 ? "canvas" : "surface"} aria-labelledby="apply-title">
        <SectionHeader
          id="apply-title"
          eyebrow={copy.servicesCta.eyebrow}
          title={copy.servicesCta.title}
          description={<p>{copy.servicesCta.description}</p>}
          className="mb-6"
        />
        <Cta kind="exploreServices" />
      </Section>

      <FinalCta />
    </>
  );
}
