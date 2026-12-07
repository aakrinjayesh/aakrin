import { paths } from "@/lib/seo/routes";
import { caseStudies } from "./proof";
import { confirmed } from "./types";

// Top navigation from docs/05-INFORMATION-ARCHITECTURE.md.
// "Insights" is intentionally omitted: blog/insights are out of scope for v1.
// Services, Salesforce, Industries and Why Aakrin each have their own page (2026-12-07);
// Results is still a homepage section.

export interface NavItem {
  label: string;
  href: string;
}

/** The Results section only renders once a case study is confirmed; so does its nav item. */
export const hasResults = confirmed(caseStudies).length > 0;

const allNav: readonly NavItem[] = [
  { label: "Services", href: paths.services },
  { label: "Salesforce", href: paths.salesforce },
  { label: "Industries", href: paths.industries },
  { label: "Results", href: "/#results" },
  { label: "Why Aakrin", href: paths.about },
];

export const primaryNav: readonly NavItem[] = allNav.filter(
  (item) => item.href !== "/#results" || hasResults,
);
