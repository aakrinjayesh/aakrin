import type { Fact } from "./types";

// Salesforce clouds/platforms: where Aakrin applies its services (docs/04-SALESFORCE-EXPERTISE.md).
// Summaries describe what each Salesforce product covers; they make no claims about Aakrin's projects.

export type PlatformGroup = "customer" | "data-ai";

export interface Platform extends Fact {
  id: string;
  name: string;
  /** Future /salesforce/<slug> page (docs/09-SEO.md). Pages are not built yet. */
  slug: string;
  group: PlatformGroup;
  summary: string;
  /**
   * What engineering work on this cloud typically covers (shown on /salesforce/). Describes the
   * product area, never Aakrin's past projects. Drafted 2026-12-07: needs product review.
   */
  typicalWork: string;
}

export const platformGroups: Record<PlatformGroup, string> = {
  customer: "Customer clouds",
  "data-ai": "Data & AI",
};

export const platforms: readonly Platform[] = [
  {
    id: "sales-cloud",
    name: "Sales Cloud",
    slug: "sales-cloud",
    group: "customer",
    summary: "Leads, opportunities, forecasting and the sales process.",
    typicalWork:
      "The lead-to-opportunity process, sales automation, forecasting and reporting, and connections to quoting, ERP and marketing systems.",
    status: "confirmed",
  },
  {
    id: "service-cloud",
    name: "Service Cloud",
    slug: "service-cloud",
    group: "customer",
    summary: "Case management, service channels and support operations.",
    typicalWork:
      "Case routing and queues, the service console, knowledge, and connecting support channels such as email, chat and phone.",
    status: "confirmed",
  },
  {
    id: "experience-cloud",
    name: "Experience Cloud",
    slug: "experience-cloud",
    group: "customer",
    summary: "Portals and sites for customers, partners and communities.",
    typicalWork:
      "Customer and partner portals, self-service sites, and secure access to Salesforce data for people outside your company.",
    status: "confirmed",
  },
  {
    id: "marketing-cloud",
    name: "Marketing Cloud",
    slug: "marketing-cloud",
    group: "customer",
    summary: "Customer journeys, campaigns and marketing engagement.",
    typicalWork:
      "Customer journeys, audience segmentation, campaign data, and the connection between marketing and sales data.",
    status: "confirmed",
  },
  {
    id: "field-service",
    name: "Field Service",
    slug: "field-service",
    group: "customer",
    summary: "Scheduling, dispatch and work carried out in the field.",
    typicalWork:
      "Work orders, scheduling and dispatch, the mobile experience for technicians, and asset and service history.",
    status: "confirmed",
  },
  {
    id: "data-cloud",
    name: "Data Cloud",
    slug: "data-cloud",
    group: "data-ai",
    summary: "Customer data unified across systems, ready for analytics and AI.",
    typicalWork:
      "Connecting data sources, unifying customer profiles, and making that data usable in segments, automation and AI.",
    status: "confirmed",
  },
  {
    id: "agentforce",
    name: "Agentforce",
    slug: "agentforce",
    group: "data-ai",
    summary: "AI agents that work with Salesforce data and business processes.",
    typicalWork:
      "Finding the right use cases, building agents and their actions, and grounding them in trusted Salesforce data.",
    status: "confirmed",
  },
];
