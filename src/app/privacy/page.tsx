import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { RichText } from "@/components/ui/rich-text";
import { privacyPage as copy, privacySections } from "@/content/privacy";
import { site } from "@/content/site";
import { env } from "@/lib/env";
import { pageMetadata } from "@/lib/seo/metadata";
import { paths } from "@/lib/seo/routes";

export const metadata = pageMetadata({ ...copy.meta, path: paths.privacy });

const linkClass = "font-semibold text-accent-strong underline underline-offset-4";

export default function PrivacyPage() {
  // Provider sections only appear when that provider is actually loaded on this deployment
  const enabled = { clarity: Boolean(env.clarityProjectId), apollo: Boolean(env.apolloAppId) };
  const sections = privacySections.filter((section) => !section.when || enabled[section.when]);
  const { address } = site;

  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: copy.label, path: paths.privacy }]}
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
        actions={false}
      />

      <Section aria-label={copy.title}>
        <article className="grid max-w-[46rem] gap-10">
          <p className="text-sm text-muted">
            {copy.updatedLabel}: {copy.updated}
          </p>

          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="grid scroll-mt-28 gap-3"
            >
              <h2 id={`${section.id}-title`} className="text-xl">
                {section.title}
              </h2>
              {section.blocks.map((block, i) =>
                block.kind === "p" ? (
                  <p key={i}>
                    <RichText parts={block.text} />
                  </p>
                ) : (
                  <ul key={i} className="grid list-disc gap-2 pl-5 marker:text-accent">
                    {block.items.map((item, j) => (
                      <li key={j}>
                        <RichText parts={item} />
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}

          <section aria-labelledby="contact-title" className="grid gap-3">
            <h2 id="contact-title" className="text-xl">
              Contact us
            </h2>
            <address className="not-italic">
              {site.companyName}
              <br />
              {address.streetAddress}, {address.locality} {address.postalCode},{" "}
              {address.countryName}
              <br />
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </address>
          </section>
        </article>
      </Section>
    </>
  );
}
