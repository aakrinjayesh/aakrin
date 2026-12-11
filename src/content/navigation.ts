import { paths } from "@/lib/seo/routes";
import { publishedInsights } from "./insights";
import { caseStudies } from "./proof";
import { confirmed } from "./types";

// Top navigation from docs/05-INFORMATION-ARCHITECTURE.md (also used by the footer and 404 page).
// Services, Salesforce, Industries and Why Aakrin each have their own page (2026-12-07);
// Results is still a homepage section.
// Insights (/insights/, docs/13-CONTENT-PLAYBOOK.md) appears only when there is an article to
// show (added 2026-12-11): on the live site that means a published one, so the menu never links
// to an empty listing; on local/preview builds drafts count, so they can be reached from the menu.

export interface NavItem {
  label: string;
  href: string;
}

/** The Results section only renders once a case study is confirmed; so does its nav item. */
export const hasResults = confirmed(caseStudies).length > 0;

/** Articles built on this deployment (published ones; drafts too on non-indexed builds). */
export const hasInsights = publishedInsights().length > 0;

const allNav: readonly NavItem[] = [
  { label: "Services", href: paths.services },
  { label: "Salesforce", href: paths.salesforce },
  { label: "Industries", href: paths.industries },
  { label: "Results", href: "/#results" },
  { label: "Insights", href: paths.insights },
  { label: "Why Aakrin", href: paths.about },
];

export const primaryNav: readonly NavItem[] = allNav.filter(
  (item) =>
    (item.href !== "/#results" || hasResults) && (item.href !== paths.insights || hasInsights),
);
