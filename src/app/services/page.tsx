import { AudiencePaths } from "@/components/home/audience-paths";
import { FinalCta } from "@/components/home/final-cta";
import { HowWeWork } from "@/components/home/how-we-work";
import { ServiceLifecycle } from "@/components/home/services-section";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { linkArrowClasses } from "@/components/ui/button-styles";
import { MetaLabel } from "@/components/ui/meta-label";
import { servicesPage as copy } from "@/content/pages";
import { servicePagePath } from "@/content/service-pages";
import { lifecycleStages, services } from "@/content/services";
import { confirmed } from "@/content/types";
import { pageMetadata } from "@/lib/seo/metadata";
import { paths } from "@/lib/seo/routes";
import { servicesJsonLd } from "@/lib/seo/structured-data";

export const metadata = pageMetadata({ ...copy.meta, path: paths.services });

export default function ServicesPage() {
  const stageOf = new Map(
    lifecycleStages.flatMap((stage) => stage.serviceIds.map((id) => [id, stage.label] as const)),
  );

  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: copy.label, path: paths.services }]}
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
      />

      <Section aria-labelledby="catalogue-title">
        <SectionHeader
          id="catalogue-title"
          eyebrow={copy.catalogue.eyebrow}
          title={copy.catalogue.title}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {confirmed(services).map((service) => (
            <li
              key={service.id}
              id={service.slug ?? service.id}
              className="grid scroll-mt-28 content-start gap-3 rounded-card border border-line bg-surface p-6"
            >
              {stageOf.has(service.id) && (
                <MetaLabel tone="accent">{stageOf.get(service.id)}</MetaLabel>
              )}
              <h3 className="text-xl">{service.title}</h3>
              <p className="text-sm">{service.summary}</p>
              {servicePagePath(service) && (
                <Link href={servicePagePath(service)!} className={linkArrowClasses}>
                  {service.title} in detail
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" aria-labelledby="lifecycle-title">
        <SectionHeader
          id="lifecycle-title"
          eyebrow={copy.lifecycle.eyebrow}
          title={copy.lifecycle.title}
          description={<p>{copy.lifecycle.description}</p>}
        />
        <ServiceLifecycle />
      </Section>

      <AudiencePaths />
      <HowWeWork />
      <FinalCta />
      <JsonLd data={servicesJsonLd(paths.services)} />
    </>
  );
}
