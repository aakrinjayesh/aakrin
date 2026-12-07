import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/cta/cta";
import { Section } from "@/components/layout/section";
import { MetaLabel } from "@/components/ui/meta-label";
import { primaryNav } from "@/content/navigation";
import { notFoundPage as copy } from "@/content/pages";
import { buttonClasses } from "@/components/ui/button-styles";

// Exported as out/404.html. The host must serve it with a 404 status for unknown URLs (no
// catch-all rewrite to index.html), so search engines don't index unknown URLs as the homepage.
// Next.js also adds its own <meta name="robots" content="noindex">.
export const metadata: Metadata = {
  title: copy.title,
  // Overrides the layout's "index, follow" so the page never carries both
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section
      tone="surface"
      aria-labelledby="not-found-title"
      className="border-t-0 py-[clamp(56px,9vw,128px)]"
      containerClassName="grid gap-6"
    >
      <MetaLabel as="p" tone="accent">
        {copy.eyebrow}
      </MetaLabel>
      <h1 id="not-found-title" className="text-hero">
        {copy.title}
      </h1>
      <p className="max-w-[40em] text-lg leading-[1.55]">{copy.lede}</p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {primaryNav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="font-semibold text-accent-strong underline underline-offset-4"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/"
          className={buttonClasses({ variant: "secondary", className: "max-sm:w-full" })}
        >
          {copy.home}
        </Link>
        <Cta kind="book" placement="final" event="cta_final_book" className="max-sm:w-full" />
      </div>
    </Section>
  );
}
