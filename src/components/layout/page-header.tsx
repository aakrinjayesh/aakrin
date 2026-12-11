import Link from "next/link";
import type { ReactNode } from "react";
import { Cta } from "@/components/cta/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { MetaLabel } from "@/components/ui/meta-label";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo/structured-data";
import { Section } from "./section";

type PageHeaderProps = {
  /** Trail below Home; the last crumb is the current page */
  breadcrumbs: readonly Crumb[];
  eyebrow: string;
  title: string;
  lede: string;
  /** Show the primary/secondary CTAs (off for pages such as the privacy policy) */
  actions?: boolean;
  /** Extra line under the lede, e.g. an article's dates */
  children?: ReactNode;
};

/**
 * Top of a section page: breadcrumb trail (visible, plus BreadcrumbList JSON-LD), the page's
 * only H1, a lede and, by default, the primary/secondary CTAs.
 */
export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  lede,
  actions = true,
  children,
}: PageHeaderProps) {
  const trail = [{ name: "Home", path: "/" }, ...breadcrumbs];

  return (
    <Section
      tone="surface"
      aria-labelledby="page-title"
      className="border-t-0 py-[clamp(40px,6vw,88px)]"
      containerClassName="grid gap-6"
    >
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
          {trail.map((crumb, i) => {
            const current = i === trail.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                {current ? (
                  <span aria-current="page" className="text-ink">
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.path} className="text-muted no-underline hover:text-ink">
                      {crumb.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <div className="grid max-w-[52rem] gap-5">
        <MetaLabel as="p" tone="accent">
          {eyebrow}
        </MetaLabel>
        <h1 id="page-title" className="text-hero">
          {title}
        </h1>
        <p className="max-w-[40em] text-lg leading-[1.55]">{lede}</p>
        {children}
      </div>
      {actions && (
        <div className="flex flex-wrap gap-3">
          <Cta
            kind="book"
            placement="page_header"
            event="cta_book_hero"
            className="max-sm:w-full"
          />
          <Cta
            kind="enquire"
            placement="page_header"
            event="cta_enquire_hero"
            className="max-sm:w-full"
          />
        </div>
      )}
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
    </Section>
  );
}
