import { paths } from "@/lib/seo/routes";
import { clients } from "./clients";
import { platforms } from "./platforms";
import { services } from "./services";
import { site } from "./site";
import { confirmed, type Inline } from "./types";

// Homepage FAQ (also published as FAQPage structured data). Drafted 2026-12-07; needs product
// review. Every answer is built from confirmed sources only: positioning (docs/01), audiences
// (docs/02, CLAUDE.md), services/platforms/clients content, site.ts and approved homepage copy.
// Deliberately NOT answered until the facts are confirmed: pricing, start times, team size,
// certifications, partner tier, delivered Agentforce/Data Cloud projects. Partner status itself
// was confirmed on 2026-12-08 (content/proof.ts salesforcePartner) but isn't added here yet.

export interface Faq {
  id: string;
  question: string;
  answer: readonly Inline[];
  /** Used instead of `answer` when the quiz ("Tell us what you need") is switched on */
  answerWithQuiz?: readonly Inline[];
}

export const faqSection = {
  eyebrow: "FAQ",
  title: "Questions about working with Aakrin",
  description: "Straight answers to what partners and businesses usually ask first.",
} as const;

const list = (items: readonly string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : (items[0] ?? "");

const platformNames = confirmed(platforms).map((platform) => platform.name);
const clientNames = confirmed(clients)
  .slice(0, 4)
  .map((client) => client.name);

export const faqs: readonly Faq[] = [
  {
    id: "what-is-aakrin",
    question: "What does Aakrin do?",
    answer: [
      "Aakrin is a Salesforce engineering company. We work with Salesforce consulting partners as an extension of their delivery team, and help businesses implement, integrate, customize and optimize Salesforce. ",
      { label: "More about Aakrin", href: paths.about },
      ".",
    ],
  },
  {
    id: "who-we-work-with",
    question: "Who does Aakrin work with?",
    answer: [
      "Two groups: Salesforce consulting partners who need more delivery capacity or specialist skills, and businesses, from startups and SMBs to mid-market companies, that run or plan to run Salesforce. ",
      `Clients we've worked with include ${list(clientNames)}.`,
    ],
  },
  {
    id: "partners",
    question: "How does Aakrin work with Salesforce consulting partners?",
    answer: [
      "We act as an extension of the partner's delivery team. Partners bring us in to add Salesforce engineering capacity, to handle complex customization, integration and development, or to add Agentforce and data expertise, without building every specialist skill in-house. We work within the partner's existing team and delivery process.",
    ],
  },
  {
    id: "services",
    question: "What Salesforce services does Aakrin offer?",
    answer: [
      `The full lifecycle: ${list(confirmed(services).map((service) => service.title))}. `,
      { label: "See what each service covers", href: paths.services },
      ".",
    ],
  },
  {
    id: "clouds",
    question: "Which Salesforce clouds does Aakrin work with?",
    answer: [
      `${list(platformNames)}. `,
      { label: "Explore our Salesforce expertise", href: paths.salesforce },
      ".",
    ],
  },
  {
    id: "agentforce",
    question: "Does Aakrin work with Agentforce and Data Cloud?",
    answer: [
      "Yes. Agentforce and Data Cloud are part of the same engineering team's work: finding where AI agents fit, building agents and their actions, and getting customer data unified and ready for AI. ",
      { label: "Agentforce", href: `${paths.salesforce}#agentforce` },
      " and ",
      { label: "Data Cloud", href: `${paths.salesforce}#data-cloud` },
      " on our Salesforce page.",
    ],
  },
  {
    id: "existing-org",
    question: "Can Aakrin help with a Salesforce org we already have?",
    answer: [
      "Yes. Our services cover existing orgs as well as new ones: optimizing performance and usability, cleaning up data, adding automation and features, moving from Salesforce Classic to Lightning, and ongoing support and maintenance.",
    ],
  },
  {
    id: "one-stage",
    question: "Do we have to hire Aakrin for a whole project?",
    answer: [
      "No. You can bring us in for one stage, such as consulting, an integration or a data migration, or for the whole journey from planning to ongoing support.",
    ],
  },
  {
    id: "location",
    question: "Where is Aakrin based?",
    answer: [
      `Aakrin is based in ${site.address.locality}, ${site.address.countryName}, and works with Salesforce partners and businesses globally.`,
    ],
  },
  {
    id: "get-started",
    question: "How do we get started?",
    answer: [
      "Book a Salesforce consultation, or send us an enquiry with a few details. Engagements then follow five steps, scaled to the size of the work: discover, plan, build, launch and optimize. You can also email ",
      { label: site.email, href: `mailto:${site.email}` },
      ".",
    ],
    answerWithQuiz: [
      'Book a Salesforce consultation, or use "Tell us what you need" to share your situation in three short steps. Engagements then follow five steps, scaled to the size of the work: discover, plan, build, launch and optimize. You can also email ',
      { label: site.email, href: `mailto:${site.email}` },
      ".",
    ],
  },
];

/** The FAQ as shown on this deployment (answers that mention the quiz only when it is on). */
export function faqsFor({
  quiz,
}: {
  quiz: boolean;
}): { id: string; question: string; answer: readonly Inline[] }[] {
  return faqs.map(({ id, question, answer, answerWithQuiz }) => ({
    id,
    question,
    answer: quiz && answerWithQuiz ? answerWithQuiz : answer,
  }));
}
