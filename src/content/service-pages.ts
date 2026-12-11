import { features } from "@/lib/features";
import { paths, servicePath } from "@/lib/seo/routes";
import { services, type Service } from "./services";
import { site } from "./site";
import type { Fact, Inline } from "./types";

// Dedicated service pages (/services/<slug>/, docs/03 "Future service pages", docs/09 page
// architecture). One entry per page; the service's title, slug and summary come from
// services.ts so the catalogue and the page never disagree.
//
// docs/09: every page must be genuinely useful, not the catalogue summary reworded. Copy
// describes the work only: no numbers, delivered projects, outcomes, pricing or timelines.
//
// Status works like every other fact, with one addition for review: an "unconfirmed" page is a
// DRAFT. Drafts render only on non-indexed builds (ALLOW_INDEXING=false: local and preview), with
// a draft banner and noindex. They never reach the live site, sitemap.xml or llms.txt. Set
// status to "confirmed" once the team has approved the copy.

export interface ServicePageItem {
  title: string;
  text: string;
}

export interface ServicePageFaq {
  id: string;
  question: string;
  answer: readonly Inline[];
}

export interface ServicePage extends Fact {
  /** The service in services.ts this page is about (it must have a slug). */
  serviceId: string;
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  /** Opening summary under the H1: what the service is, for whom. Search and AI tools weigh it most. */
  lede: string;
  whenToUse: { title: string; items: readonly ServicePageItem[] };
  scope: { title: string; description: string; items: readonly ServicePageItem[] };
  outcomes: { title: string; items: readonly string[] };
  audiences: { title: string; partner: string; business: string };
  /** Salesforce platform ids (platforms.ts) this service applies to, linked to /salesforce/. */
  platformIds: readonly string[];
  /** Other services (services.ts ids) to link to. */
  relatedServiceIds: readonly string[];
  faqs: readonly ServicePageFaq[];
}

export const servicePages: readonly ServicePage[] = [
  {
    serviceId: "consulting",
    status: "confirmed",
    note: "PUBLISHED 2026-12-11, approved by the team. Drafted 2026-12-08; copy rewritten 2026-12-09 in plain, conversational language (same voice as the Insights articles) and aimed at 'salesforce consulting partner / company in Bangalore, India'. Built from confirmed sources only: the service summary (services.ts), positioning (docs/01), audiences, How we work, the homepage FAQ, the address in site.ts, and partner status confirmed by the team on 2026-12-08 (no tier, not on AppExchange yet). Check: the review areas and what-you-get list match how Aakrin actually runs consulting work. SERP check (playbook §4.3) for the target phrases is still pending.",
    meta: {
      title: "Salesforce Consulting Partner in Bangalore, India",
      description:
        "Salesforce consulting from Aakrin, a Salesforce Consulting Partner in Bangalore. We review your org, find what slows your team down and plan what to fix first.",
    },
    eyebrow: "Salesforce Consulting",
    title: "Salesforce consulting that starts with how your team actually works",
    lede: "Aakrin is a Salesforce Consulting Partner based in Bangalore, India, working with teams around the world. We look at how your team really uses Salesforce, find what's slowing you down, and give you a clear plan for what to build, fix or change first. It works the same whether you run Salesforce for your own business or you're a consulting partner scoping a client project.",
    whenToUse: {
      title: "When to bring in a Salesforce consultant",
      items: [
        {
          title: "You're about to roll out Salesforce",
          text: "Decide which clouds, features and data setup fit your team before anyone starts building.",
        },
        {
          title: "Your org has got messy",
          text: "Years of extra fields, automation and workarounds slow everyone down. Find out what to keep, fix or remove.",
        },
        {
          title: "People work around Salesforce, not in it",
          text: "There's usually a reason: clunky layouts, bad data or missing automation. Find it before you add more features.",
        },
        {
          title: "You need to connect more systems",
          text: "Plan how Salesforce should share data with your ERP, finance and marketing tools before anything gets built.",
        },
        {
          title: "You're looking at Agentforce or Data Cloud",
          text: "Find out where AI agents would actually help, and what your data and org need first.",
        },
        {
          title: "A client project needs extra expertise",
          text: "For consulting partners: bring us in to review a client org or shape the approach for tricky customization, integration, development or Agentforce work.",
        },
      ],
    },
    scope: {
      title: "What we look at",
      description:
        "We start with how your team works today, then check the parts of Salesforce behind it.",
      items: [
        {
          title: "Processes and goals",
          text: "How your sales, service and operations teams really work, and what you need Salesforce to do.",
        },
        {
          title: "Data and data quality",
          text: "Your objects, fields and relationships, and whether you can trust the data in them.",
        },
        {
          title: "Security and access",
          text: "Profiles, permission sets, roles and sharing. Who can see and change what.",
        },
        {
          title: "Automation",
          text: "Flows, approvals and assignment rules. What runs today, and what people still do by hand.",
        },
        {
          title: "Integrations",
          text: "Which systems connect to Salesforce, how data moves between them, and where it breaks.",
        },
        {
          title: "Custom code",
          text: "Apex, Lightning Web Components and configuration built up over the years, plus the technical debt that comes with them.",
        },
        {
          title: "Ease of use",
          text: "Page layouts, navigation and the everyday clicks that decide whether people actually use Salesforce.",
        },
        {
          title: "AI and data readiness",
          text: "Whether your data and processes are ready for Agentforce and Data Cloud, and what to do first.",
        },
      ],
    },
    outcomes: {
      title: "What you get",
      items: [
        "A clear picture of your Salesforce org: what works, what doesn't, and why.",
        "A list of what to build, fix or change, in the order that matters most.",
        "An agreed scope and plan for the next stage of work.",
        "The choice to have us do the work, or to hand the plan to your own team.",
      ],
    },
    audiences: {
      title: "Working with partners and businesses",
      partner:
        "We fit into your team and the way you deliver. We review client orgs and shape the approach for complex work, so you can say yes to projects without hiring every specialist yourself.",
      business:
        "We start with how your team works, then suggest how Salesforce should support it. That's true whether this is your first Salesforce setup or an org you've had for years.",
    },
    platformIds: [
      "sales-cloud",
      "service-cloud",
      "experience-cloud",
      "marketing-cloud",
      "field-service",
      "data-cloud",
      "agentforce",
    ],
    relatedServiceIds: [
      "implementation",
      "optimization",
      "integration",
      "agentforce",
      "data-cloud",
    ],
    faqs: [
      {
        id: "consulting-what-is-involved",
        question: "What does Salesforce consulting with Aakrin involve?",
        answer: [
          "We start by learning how your team works, what you want from Salesforce and how your org is set up today. Then we review the org and agree a plan: what to build, fix or change, and in what order. It covers the first two steps of how we work: discover and plan.",
        ],
      },
      {
        id: "consulting-partner-status",
        question: "Is Aakrin a Salesforce partner?",
        answer: [
          "Yes. Aakrin is a Salesforce Consulting Partner. We also work with other Salesforce consulting partners as part of their delivery team. ",
          { label: "More about Aakrin", href: paths.about },
          ".",
        ],
      },
      {
        id: "consulting-existing-org",
        question: "Can you review a Salesforce org we already have?",
        answer: [
          "Yes, and it's a common place to start. A review shows what to clean up, what to automate and what to change before you add anything new. From there it leads naturally into ",
          { label: "Salesforce optimization", href: `${paths.services}#optimization` },
          ".",
        ],
      },
      {
        id: "consulting-delivery",
        question: "Do we have to use Aakrin to deliver the plan?",
        answer: [
          "No. The plan is yours to use with any team. If you'd like us to do the work, the same team can take it through ",
          { label: "implementation", href: `${paths.services}#salesforce-implementation` },
          ", ",
          { label: "integration", href: `${paths.services}#salesforce-integration` },
          " and ",
          { label: "development", href: `${paths.services}#salesforce-development` },
          ".",
        ],
      },
      {
        id: "consulting-location",
        question: "Do you work with clients outside India?",
        answer: [
          `Yes. We're based in ${site.address.locality}, ${site.address.countryName}, and work with Salesforce partners and businesses around the world.`,
        ],
      },
      {
        id: "consulting-get-started",
        question: "How do we get started?",
        answer: [
          "Book a Salesforce consultation to talk through your org and goals, or email us at ",
          { label: site.email, href: `mailto:${site.email}` },
          ".",
        ],
      },
    ],
  },
];

export type PublishedServicePage = ServicePage & {
  service: Service & { slug: string };
  draft: boolean;
};

/** Pages to build: confirmed ones everywhere, drafts only on non-indexed builds. */
export function publishedServicePages(): PublishedServicePage[] {
  return servicePages.flatMap((page) => {
    const service = services.find((s) => s.id === page.serviceId);
    const draft = page.status !== "confirmed";
    if (!service?.slug || service.status !== "confirmed" || (draft && !features.drafts)) return [];
    return [{ ...page, service: { ...service, slug: service.slug }, draft }];
  });
}

/** The service's dedicated page, if one is built on this deployment. */
export function servicePagePath(service: Service): string | undefined {
  const page = publishedServicePages().find((p) => p.serviceId === service.id);
  return page && servicePath(page.service.slug);
}

/** Link target for a service: its dedicated page when one is built, else its catalogue card. */
export function serviceHref(service: Service): string {
  return servicePagePath(service) ?? `${paths.services}#${service.slug ?? service.id}`;
}
