import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { JsonLd } from "@/components/seo/json-ld";
import { RichText } from "@/components/ui/rich-text";
import { faqSection, faqsFor } from "@/content/faq";
import { features } from "@/lib/features";
import { faqJsonLd } from "@/lib/seo/structured-data";

/**
 * Homepage FAQ. Native <details> disclosures: every answer is in the HTML (readable by search
 * engines and AI crawlers), keyboard accessible, and works without JavaScript.
 * Publishes FAQPage structured data for exactly the questions shown.
 */
export function FaqSection() {
  const items = faqsFor({ quiz: features.quiz });

  return (
    <Section id="faq" tone="surface" aria-labelledby="faq-title">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeader
          id="faq-title"
          eyebrow={faqSection.eyebrow}
          title={faqSection.title}
          description={<p>{faqSection.description}</p>}
          className="mb-0 content-start lg:sticky lg:top-28 lg:self-start"
        />
        <div className="border-t border-line">
          {items.map((item) => (
            <details key={item.id} id={item.id} className="group scroll-mt-28 border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg">{item.question}</h3>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-accent-strong transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-body">
                <RichText parts={item.answer} />
              </p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqJsonLd(items)} />
    </Section>
  );
}
