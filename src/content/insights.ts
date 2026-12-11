import { features } from "@/lib/features";
import { paths } from "@/lib/seo/routes";
import type { Fact, Inline } from "./types";

// Insights (blog) articles, written to docs/13-CONTENT-PLAYBOOK.md. Each article is structured
// content: the page renders it, and the same data feeds metadata, BlogPosting structured data,
// the sitemap and llms.txt.
//
// Status works like service pages: "unconfirmed" = DRAFT, rendered only on non-indexed builds
// (ALLOW_INDEXING=false: local and preview) with a draft banner and noindex. Playbook: never
// publish an unreviewed AI draft. Set status "confirmed" after human review, and set
// publishedAt to the real publication date at the same time.
//
// Voice: plain, everyday words, the way a helpful colleague would explain it. Short sentences,
// "you", contractions. No buzzwords ("leverage", "seamless", "robust", "in today's landscape"),
// no hype, and no made-up first-hand experience ("we've seen…") unless it's real and approved.

export type Pillar = "engineering" | "agentforce-ai" | "data-cloud" | "delivery";
export type Intent = "informational" | "commercial" | "transactional";

export const pillarLabels: Record<Pillar, string> = {
  engineering: "Salesforce Engineering",
  "agentforce-ai": "Agentforce and AI",
  "data-cloud": "Salesforce Data Cloud",
  delivery: "Consulting and Delivery",
};

/** Article body. Headings get ids so the table of contents can link to them. */
export type Block =
  /** `toc` is a short label for "On this page"; the heading text is used when it's missing. */
  | { type: "h2"; id: string; text: string; toc?: string }
  | { type: "h3"; text: string }
  | { type: "p"; parts: readonly Inline[] }
  | { type: "ul" | "ol"; items: readonly (readonly Inline[])[] }
  | {
      type: "table";
      caption: string;
      head: readonly string[];
      rows: readonly (readonly (readonly Inline[])[])[];
    }
  /** A highlighted aside, e.g. a key fact or caveat. */
  | { type: "note"; parts: readonly Inline[] };

export interface Insight extends Fact {
  slug: string;
  /** The H1 */
  title: string;
  /** <title> tag, before the " | Aakrin" template */
  metaTitle: string;
  metaDescription: string;
  /** Opening answer under the H1 (also the listing excerpt) */
  excerpt: string;
  primaryKeyword: string;
  secondaryKeywords: readonly string[];
  pillar: Pillar;
  intent: Intent;
  /** Who the article is written for (editorial; not rendered) */
  audience: string;
  /** ISO date (YYYY-MM-DD). Set to the real date when the article is published. */
  publishedAt: string;
  /** ISO date of the last meaningful update, if any (playbook §13) */
  updatedAt?: string;
  content: readonly Block[];
  /** Sources cited in the article, listed at the end */
  sources: readonly { label: string; href: string }[];
  /** Items a human must verify before publishing (editorial; never rendered) */
  reviewItems?: readonly string[];
}

const SFO_RELEASE_NOTE =
  "https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_sfo_retiring.htm&language=en_US";
const SFO_PREPARE =
  "https://help.salesforce.com/s/articleView?language=en_US&id=sf.outlookcrm_sfo_move_retire_prepare.htm&type=5";
const SFO_MOVE =
  "https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_move_parent.htm&language=en_US&type=5";
const SFO_FAQ =
  "https://help.salesforce.com/s/articleView?id=sales.faq_sfo.htm&language=en_US&type=5";
const OUTLOOK_REQUIREMENTS_TRAILHEAD =
  "https://trailhead.salesforce.com/content/learn/modules/outlook_integration/outlook_integration_unit_3";
const EAC_SYNC_AS_ACTIVITY =
  "https://www.salesforceben.com/einstein-activity-capture-summer-25-sync-emails-leverage-flow-and-boost-reporting/";
const DATE_HISTORY = "https://forgex.ai/news/salesforce-moves-salesforce-for-outlook-retirement";

const integrationService = {
  label: "Salesforce integration",
  href: `${paths.services}#salesforce-integration`,
};
const supportService = {
  label: "Salesforce support and maintenance",
  href: `${paths.services}#salesforce-support`,
};

export const insights: readonly Insight[] = [
  {
    slug: "salesforce-for-outlook-retirement",
    status: "confirmed",
    note: "PUBLISHED 2026-12-11, approved by the team. Drafted 2026-12-09 (rewritten the same day in plainer, more conversational language at the user's request; facts and sources unchanged). Time-sensitive: after 30 January 2027, rewrite the opening, the date section and the plan in the past tense (and set updatedAt). Research: SERP for 'salesforce for outlook retirement' (google.co.in, 2026-12-09) and the top competing pages (SAASKOOL, Techila, Cirrus Insight, Affinity, ForgeX, Revenue Grid). help.salesforce.com renders client-side and could not be read directly, so official facts were confirmed through search-indexed Salesforce pages plus independent sources; see reviewItems. Date re-checked 2026-12-11 (still 30 January 2027; Salesforce Help article 000393445 reportedly updated 1 October 2026, so the article says 'late in 2026' rather than a month).",
    title: "Salesforce for Outlook retires on 30 January 2027. Here's what to do.",
    metaTitle: "Salesforce for Outlook Retirement: 30 Jan 2027 Checklist",
    metaDescription:
      "Salesforce for Outlook stops working on 30 January 2027. Here's what breaks, what to use instead, and a simple week-by-week plan to switch in time.",
    excerpt:
      "If your team still uses Salesforce for Outlook, you have until 30 January 2027. After that, it stops syncing and the Salesforce panel inside Outlook stops working. You won't lose anything it has already synced. Salesforce wants you to move to the Outlook integration and Einstein Activity Capture, and most teams will need both. Here's what changes, how to pick, and a simple plan to get it done before the deadline.",
    primaryKeyword: "salesforce for outlook retirement",
    secondaryKeywords: [
      "salesforce for outlook retirement date",
      "what is replacing salesforce for outlook",
      "salesforce outlook integration",
      "einstein activity capture",
      "migrate from salesforce for outlook",
    ],
    pillar: "engineering",
    intent: "commercial",
    audience:
      "Salesforce admins and IT/operations leads at orgs still on Salesforce for Outlook; consulting partners who look after several client orgs.",
    publishedAt: "2026-12-11",
    content: [
      {
        type: "h2",
        id: "retirement-date",
        toc: "When it retires",
        text: "When is it actually retiring?",
      },
      {
        type: "p",
        parts: [
          "On 30 January 2027. That's the date in ",
          { label: "Salesforce's retirement notice", href: SFO_RELEASE_NOTE },
          ".",
        ],
      },
      {
        type: "p",
        parts: [
          "If that's sooner than you expected, you're not alone. The original date was December 2027. Late in 2026, Salesforce moved it forward, first to 1 November 2026 and then to 30 January 2027 (",
          { label: "here's how the date changed", href: DATE_HISTORY },
          ").",
        ],
      },
      {
        type: "note",
        parts: [
          "A lot of articles online still say December 2027, and some older ones even say 2024. Go with 30 January 2027, and check Salesforce's own notice before you set dates for your team.",
        ],
      },

      {
        type: "h2",
        id: "what-changes",
        toc: "What stops working",
        text: "What stops working (and what doesn't)",
      },
      { type: "p", parts: ["From 30 January 2027:"] },
      {
        type: "ul",
        items: [
          ["Contacts, events and tasks stop syncing between Outlook and Salesforce."],
          [
            "The Salesforce side panel in Outlook stops working. Your team can't log emails, or add events and tasks to records, from it anymore.",
          ],
          [
            "Reports, dashboards and flows that rely on that synced data stop getting anything new from Outlook.",
          ],
        ],
      },
      { type: "p", parts: ["What stays the same:"] },
      {
        type: "ul",
        items: [
          ["Everything it has already synced stays in Salesforce. You don't lose old data."],
          ["Emails, calendars and contacts in Outlook aren't touched."],
        ],
      },
      {
        type: "p",
        parts: [
          "Keep an eye on your reports. People will notice the missing side panel on day one. A sales report that quietly stops counting meetings can go unnoticed for weeks.",
        ],
      },

      {
        type: "h2",
        id: "who-uses-it",
        toc: "Who still uses it",
        text: "First, find out who still uses it",
      },
      {
        type: "p",
        parts: [
          "Before you pick a replacement, check how much your team really depends on it. Four quick checks:",
        ],
      },
      {
        type: "ol",
        items: [
          [
            "Go to Setup, open Login History and filter by the Salesforce for Outlook application. That shows you who still signs in with it.",
          ],
          [
            "Look at your Outlook Configurations in Setup. You'll see which users and profiles have it, and what each one syncs.",
          ],
          [
            "List the reports, dashboards and automations that use synced events, tasks or logged emails.",
          ],
          [
            "Note which Outlook your people use (desktop, web or Mac) and which mail server you're on (Exchange Online, on-premises Exchange or a mix of the two). This decides what will work for you.",
          ],
        ],
      },

      { type: "h2", id: "replacements", toc: "What to use instead", text: "What to use instead" },
      {
        type: "p",
        parts: [
          "Salesforce wants everyone to ",
          { label: "move to its newer Microsoft integration tools", href: SFO_MOVE },
          ". There are two, and they do different jobs, so a lot of teams end up using both.",
        ],
      },
      { type: "h3", text: "Outlook integration" },
      {
        type: "p",
        parts: [
          "This is an add-in for Outlook (it used to be called Lightning for Outlook). When you open an email or a meeting, it shows the matching Salesforce records right next to it. From there you can log the email to the right record, create new records or look things up without switching windows.",
        ],
      },
      {
        type: "p",
        parts: [
          "It's the closest thing to the old side panel. The catch: your team logs things by hand. Nothing happens automatically.",
        ],
      },
      { type: "h3", text: "Einstein Activity Capture" },
      {
        type: "p",
        parts: [
          "This one works in the background. Once someone connects their Microsoft (or Google) account, it picks up their emails and meetings on its own and shows them on the activity timeline of the related Salesforce records. It can sync contacts and events too. Think of it as the replacement for the automatic sync, not for the side panel.",
        ],
      },
      {
        type: "p",
        parts: [
          "If you care about reports, check one setting. In Summer '25, Salesforce added ",
          { label: "Sync Email as Salesforce Activity", href: EAC_SYNC_AS_ACTIVITY },
          ". When it's on, captured emails are saved as normal Task and EmailMessage records, so they show up in reports, flows and the API. When it's off, you'll see the emails on the timeline but not in your standard reports. Find out which way your org is set up before you count on those numbers.",
        ],
      },
      { type: "h3", text: "Third-party apps" },
      {
        type: "p",
        parts: [
          "There are also paid Outlook-to-Salesforce connectors on Salesforce's marketplace. They're worth a look if you need something the built-in tools don't do, like stricter compliance controls, or syncing that Einstein Activity Capture doesn't cover. Judge them against the same list of needs as the built-in options. And keep in mind that a lot of what you'll read about this retirement is written by those same vendors.",
        ],
      },
      {
        type: "table",
        caption: "What each replacement covers",
        head: ["What you need", "Outlook integration", "Einstein Activity Capture"],
        rows: [
          [["See Salesforce records while reading an email"], ["Yes"], ["No"]],
          [["Log a specific email or meeting to a record"], ["Yes, by hand"], ["No"]],
          [["Capture emails and meetings automatically"], ["No"], ["Yes, for connected accounts"]],
          [["Sync contacts and events"], ["No"], ["Yes"]],
        ],
      },

      {
        type: "h2",
        id: "which-fits",
        toc: "Which one to pick",
        text: "So which one should you pick?",
      },
      {
        type: "p",
        parts: [
          "For most teams, the answer is both. The Outlook integration replaces the side panel, and Einstein Activity Capture replaces the automatic sync. A few situations need a closer look:",
        ],
      },
      {
        type: "ul",
        items: [
          [
            "You rely on activity reports. Make sure Sync Email as Salesforce Activity is turned on, and test your main reports with captured data before you switch off Salesforce for Outlook.",
          ],
          [
            "You're on on-premises Exchange. Salesforce supports Exchange 2013, 2016 and 2019. With a hybrid setup you only get the capture part (",
            { label: "see the requirements", href: OUTLOOK_REQUIREMENTS_TRAILHEAD },
            "). Anything older, like Exchange 2010, needs an upgrade first.",
          ],
          [
            "Some people still use Salesforce Classic. Einstein Activity Capture needs Lightning Experience, so either move those users to Lightning or give them just the Outlook integration for now.",
          ],
          [
            "You handle sensitive or regulated data. Read Salesforce's documentation on where Einstein Activity Capture stores captured data and for how long, before you connect any mailboxes.",
          ],
        ],
      },

      {
        type: "h2",
        id: "plan",
        toc: "Week-by-week plan",
        text: "A week-by-week plan to get it done",
      },
      {
        type: "p",
        parts: [
          "There are about seven weeks left, and the holidays fall right in the middle. Here's a plan you can start from. Move things around to fit your team.",
        ],
      },
      {
        type: "table",
        caption: "Suggested timeline",
        head: ["When", "What to do"],
        rows: [
          [
            ["Week of 14 December"],
            [
              "Take stock: who uses it, your Outlook Configurations, your Outlook and Exchange versions, and every report or flow that depends on synced data.",
            ],
          ],
          [
            ["By 23 December"],
            [
              "Pick your replacement, check requirements and licences, and decide who owns the switch.",
            ],
          ],
          [
            ["5–9 January"],
            [
              "Set it up in a sandbox or with a small pilot group. Test logging, capture, contact and event sync, and your key reports.",
            ],
          ],
          [
            ["12–16 January"],
            [
              "Roll it out to everyone. Your Microsoft 365 admin can push the add-in to all users at once. Send people a one-page guide on what's changed.",
            ],
          ],
          [
            ["19–23 January"],
            [
              "Check that reports, dashboards and flows are getting data again. Fix anything that isn't.",
            ],
          ],
          [
            ["Before 30 January"],
            [
              "Remove Salesforce for Outlook from everyone's computers and clean up the old Outlook Configurations.",
            ],
          ],
        ],
      },
      {
        type: "p",
        parts: [
          "Salesforce also has its own ",
          { label: "preparation guide", href: SFO_PREPARE },
          ". It walks you through checking requirements, listing the features you use and planning your tests. Use it alongside this plan.",
        ],
      },

      {
        type: "h2",
        id: "partners",
        toc: "For consulting partners",
        text: "If you manage Salesforce for several clients",
      },
      {
        type: "p",
        parts: [
          "Consulting partners have it harder: every client hits the same deadline at the same time.",
        ],
      },
      {
        type: "p",
        parts: [
          'Start by running the "who still uses it" checks across all your clients, then sort them by how many users still depend on Salesforce for Outlook. Build one rollout pack (requirements check, test script, user guide) and reuse it, instead of planning each org from scratch. And tell your clients about the new date now. Many of them still think they have until December 2027.',
        ],
      },

      {
        type: "h2",
        id: "lightning-sync",
        toc: "Lightning Sync",
        text: "Using Lightning Sync? Check that too",
      },
      {
        type: "p",
        parts: [
          "Lightning Sync is a separate product with its own timeline. Microsoft is retiring Exchange Web Services (EWS) in Exchange Online, and that affects Lightning Sync connections that use it. Salesforce is pointing Lightning Sync customers to Einstein Activity Capture as well. If your org uses Lightning Sync, it makes sense to sort it out as part of the same move.",
        ],
      },

      { type: "h2", id: "faq", toc: "Common questions", text: "Common questions" },
      { type: "h3", text: "When exactly does Salesforce for Outlook retire?" },
      {
        type: "p",
        parts: [
          "30 January 2027. It used to be December 2027, but Salesforce moved it forward late in 2026.",
        ],
      },
      { type: "h3", text: "Will we lose data that's already synced?" },
      {
        type: "p",
        parts: [
          "No. Anything already in Salesforce stays there. What stops is new syncing and the side panel.",
        ],
      },
      { type: "h3", text: "Is the Outlook integration the same thing as Salesforce for Outlook?" },
      {
        type: "p",
        parts: [
          "No. The Outlook integration (once called Lightning for Outlook) is a separate, newer add-in, and it isn't going away. If your team already uses it, this only affects you if some people still have Salesforce for Outlook installed too.",
        ],
      },
      { type: "h3", text: "What happens if we do nothing?" },
      {
        type: "p",
        parts: [
          "From 30 January 2027, emails, meetings and contact changes in Outlook won't reach Salesforce unless someone types them in by hand. And the side panel stops working.",
        ],
      },

      { type: "h2", id: "help", toc: "Need a hand?", text: "Need a hand with the switch?" },
      {
        type: "p",
        parts: [
          "Aakrin can plan and run the whole move for you: finding out who uses what, setting up the Outlook integration and Einstein Activity Capture, testing your reports and automations, and rolling it out to your team. If you're a consulting partner, we can take on the work across your client orgs as part of your team.",
        ],
      },
      {
        type: "p",
        parts: [
          "Have a look at our ",
          integrationService,
          " and ",
          supportService,
          " services, or book a call below.",
        ],
      },
    ],
    sources: [
      {
        label: "Salesforce: Salesforce for Outlook Is Being Retired in January 2027",
        href: SFO_RELEASE_NOTE,
      },
      { label: "Salesforce: Prepare for Salesforce for Outlook Retirement", href: SFO_PREPARE },
      {
        label: "Salesforce: Move from Salesforce for Outlook to the Next-Generation Products",
        href: SFO_MOVE,
      },
      { label: "Salesforce: Salesforce for Outlook (Retiring) FAQ", href: SFO_FAQ },
      {
        label: "Trailhead: Outlook integration requirements",
        href: OUTLOOK_REQUIREMENTS_TRAILHEAD,
      },
      {
        label: "Salesforce Ben: Einstein Activity Capture, Sync Email as Salesforce Activity",
        href: EAC_SYNC_AS_ACTIVITY,
      },
      { label: "ForgeX: Salesforce moves Salesforce for Outlook retirement", href: DATE_HISTORY },
    ],
    reviewItems: [
      "Confirm on Salesforce's release note that the date is still 30 January 2027 (help.salesforce.com could not be read by the research tools; confirmed via search-indexed Salesforce titles and three independent sources).",
      "Login History: confirm the application filter name shown for Salesforce for Outlook.",
      "Comparison table: confirm task sync is NOT covered by the replacements (sources disagree), and that Einstein Activity Capture syncs contacts and events in your editions.",
      "Exchange support (2013/2016/2019; hybrid = capture only) is from the Trailhead Outlook integration unit; re-check the current Outlook Integration System Requirements page.",
      "Einstein Activity Capture requires Lightning Experience: confirm.",
      "Sync Email as Salesforce Activity: confirm it is on by default for new setups and how existing orgs enable it.",
      "Lightning Sync / Microsoft EWS: dates deliberately omitted (sources disagree); confirm the wording is still accurate.",
      "The plan ('about seven weeks left', week of 14 December onwards) assumes publishing in mid-December 2026. If it goes out later, adjust those dates.",
      "Author: published as Aakrin (organization). Name a real person only if they approve.",
      "Set publishedAt to the real publication date.",
    ],
  },
];

export type PublishedInsight = Insight & { draft: boolean };

/** Articles to build: confirmed ones everywhere, drafts only on non-indexed builds. Newest first. */
export function publishedInsights(): PublishedInsight[] {
  return insights
    .filter((article) => article.status === "confirmed" || features.drafts)
    .map((article) => ({ ...article, draft: article.status !== "confirmed" }))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** Live (non-draft) articles: the ones that may appear in the sitemap and llms.txt. */
export function liveInsights(): PublishedInsight[] {
  return publishedInsights().filter((article) => !article.draft);
}

/** H2 headings, for the table of contents (short `toc` labels where given). */
export function tableOfContents(article: Insight) {
  return article.content.flatMap((block) =>
    block.type === "h2" ? [{ id: block.id, label: block.toc ?? block.text }] : [],
  );
}
