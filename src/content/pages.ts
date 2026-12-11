// Copy for the section pages (/services/, /salesforce/, /industries/, /about/) and the 404 page.
// Same rules as content/home.ts: no numbers, certifications, partnerships or outcomes.
// Drafted 2026-12-07 from docs/01, 03, 04 and 07 and the existing approved homepage copy;
// needs product review.

export interface PageCopy {
  /** <title> (gets the " | Aakrin" suffix) and meta description */
  meta: { title: string; description: string };
  /** Breadcrumb and nav label */
  label: string;
  eyebrow: string;
  title: string;
  lede: string;
}

export const servicesPage = {
  meta: {
    title: "Salesforce Consulting & Engineering Services",
    description:
      "Salesforce consulting, implementation, development, integration, data migration, Agentforce and support from Aakrin, for consulting partners and businesses.",
  },
  label: "Services",
  eyebrow: "Services",
  title: "Salesforce services, from first plan to ongoing support",
  lede: "Aakrin covers the full Salesforce service lifecycle, from consulting and implementation to integration, development and ongoing support. Bring us in for one stage or the whole journey, as an extension of a partner's delivery team or directly for your business.",
  lifecycle: {
    eyebrow: "Lifecycle",
    title: "Services by lifecycle stage",
    description: "Each stage lists the services that deliver it.",
  },
  catalogue: {
    eyebrow: "Service catalogue",
    title: "What each service covers",
  },
} as const satisfies PageCopy & Record<string, unknown>;

export const salesforcePage = {
  meta: {
    title: "Salesforce Cloud & Agentforce Expertise",
    description:
      "Aakrin works across Sales Cloud, Service Cloud, Experience Cloud, Marketing Cloud, Field Service, Data Cloud and Agentforce, for consulting partners and businesses.",
  },
  label: "Salesforce",
  eyebrow: "Salesforce expertise",
  title: "The Salesforce clouds and platforms we work across",
  lede: "Our services apply across Salesforce's major clouds, from core CRM to Data Cloud and Agentforce. Services are what we do; these platforms are where we do it.",
  typicalWorkLabel: "Typical work",
  servicesCta: {
    eyebrow: "Services",
    title: "The services we apply on every cloud",
    description:
      "Consulting, implementation, customization, development, integration, data migration, automation, optimization and support.",
  },
} as const satisfies PageCopy & Record<string, unknown>;

export const industriesPage = {
  meta: {
    title: "Salesforce Engineering by Industry",
    description:
      "Salesforce engineering for manufacturing, hi-tech, real estate, financial services, healthcare and more, shaped around the way each industry operates.",
  },
  label: "Industries",
  eyebrow: "Industries",
  title: "Salesforce engineering shaped around your industry",
  lede: "Every industry runs on its own processes, data and systems. We start from yours, then shape Salesforce around the way your business operates.",
  list: {
    eyebrow: "Industries",
    title: "Industries we work with",
  },
} as const satisfies PageCopy & Record<string, unknown>;

export const aboutPage = {
  meta: {
    title: "About Aakrin",
    description:
      "Aakrin is a Salesforce engineering company based in Bangalore, India, extending delivery for Salesforce consulting partners and helping businesses get more from Salesforce.",
  },
  label: "Why Aakrin",
  eyebrow: "Why Aakrin",
  title: "About Aakrin",
  lede: "Aakrin is a Salesforce engineering company. We work with Salesforce consulting partners as an extension of their delivery team, and help businesses implement, integrate, customize and optimize Salesforce.",
  facts: {
    eyebrow: "At a glance",
    title: "Aakrin in brief",
    company: "Company",
    based: "Based in",
    worksWith: "Works with",
    platforms: "Salesforce clouds",
    contact: "Contact",
    worksWithValue: "Salesforce consulting partners, and businesses from startups to mid-market",
  },
} as const satisfies PageCopy & Record<string, unknown>;

/** /insights/ (docs/13-CONTENT-PLAYBOOK.md). Drafted 2026-12-09; needs product review. */
export const insightsPage = {
  meta: {
    title: "Salesforce Insights and Guides",
    description:
      "Practical guides from Aakrin on Salesforce engineering, Agentforce and AI, Data Cloud, and Salesforce consulting and delivery.",
  },
  label: "Insights",
  eyebrow: "Insights",
  title: "Salesforce insights and guides",
  lede: "Practical guides on Salesforce engineering, Agentforce and AI, Data Cloud, and delivery, for Salesforce consulting partners and the businesses that run Salesforce.",
  empty: "New guides are on the way.",
  readMore: "Read the guide",
  published: "Published",
  updated: "Updated",
  onThisPage: "On this page",
  sources: "Sources",
} as const satisfies PageCopy & Record<string, unknown>;

export const notFoundPage = {
  title: "Page not found",
  eyebrow: "404",
  lede: "The page you were looking for doesn't exist or has moved. These pages are a good place to continue:",
  home: "Back to the homepage",
} as const;
