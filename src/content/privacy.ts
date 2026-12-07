// Privacy policy copy (/privacy/). Drafted 2026-12-07 from what the site's code actually does:
// the enquiry form and quiz (src/lib/leads), browser storage (attribution + onboarding flags),
// and the optional analytics providers (src/components/analytics). NEEDS REVIEW by the company
// (and ideally a lawyer) before it is relied on: retention, rights and contact commitments in
// particular are company decisions, not facts the code can confirm.
// Sections marked `when` render only when that provider is switched on, so the page always
// matches the deployment.

/** Text with optional links: plain strings, or { label, href } for a link. */
export type Inline = string | { label: string; href: string };
export type Block =
  { kind: "p"; text: readonly Inline[] } | { kind: "ul"; items: readonly (readonly Inline[])[] };

export interface PolicySection {
  id: string;
  title: string;
  blocks: readonly Block[];
  /** Only render when this analytics provider is configured */
  when?: "clarity" | "apollo";
}

const EMAIL = { label: "info@aakrin.com", href: "mailto:info@aakrin.com" };

export const privacyPage = {
  meta: {
    title: "Privacy Policy",
    description:
      "How Aakrin handles the information you share through aakrin.com: enquiries, analytics, browser storage and your choices.",
  },
  label: "Privacy policy",
  eyebrow: "Legal",
  title: "Privacy policy",
  lede: "This policy explains what information aakrin.com collects, why, who processes it on our behalf, and the choices you have.",
  updated: "7 December 2026",
  updatedLabel: "Last updated",
} as const;

export const privacySections: readonly PolicySection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    blocks: [
      {
        kind: "p",
        text: [
          'Aakrin Consulting Services ("Aakrin", "we", "us") runs aakrin.com. We are based in Bangalore, India; our full address is at the end of this page. For any question about this policy or your information, email ',
          EMAIL,
          ".",
        ],
      },
    ],
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    blocks: [
      {
        kind: "p",
        text: [
          'When you send an enquiry, through the form on this site or the "Tell us what you need" guide, we receive:',
        ],
      },
      {
        kind: "ul",
        items: [
          ["Your name, work email and phone number."],
          [
            "If you choose to give them: your company, country, state or province, industry, when you are looking to start, and your message.",
          ],
          ["Your answers to the guide's questions, if you used it."],
          [
            "How you found us: campaign tags in the link you followed (UTM parameters), the first page you landed on, and the name of the website that referred you.",
          ],
        ],
      },
      {
        kind: "p",
        text: [
          "When you browse the site, our hosting and content delivery providers process standard technical information, such as your IP address, browser type and the pages requested, to deliver the site and keep it secure.",
        ],
      },
      {
        kind: "p",
        text: [
          "We don't ask for sensitive personal information. Please don't include any in your message.",
        ],
      },
    ],
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    blocks: [
      {
        kind: "ul",
        items: [
          ["To reply to your enquiry and discuss the Salesforce work you need."],
          [
            "To record the enquiry in our CRM so our team can follow up and manage the conversation.",
          ],
          ["To understand how the site is used, so we can improve it."],
          ["To keep the site secure and working."],
        ],
      },
      { kind: "p", text: ["We don't sell your personal information."] },
    ],
  },
  {
    id: "who-processes-it",
    title: "Who processes it for us",
    blocks: [
      {
        kind: "p",
        text: [
          "We use these service providers. Each handles information under its own privacy policy:",
        ],
      },
      {
        kind: "ul",
        items: [
          [
            "Salesforce: the enquiry form is sent from your browser directly to our Salesforce account, where it is stored as a lead. ",
            { label: "Salesforce privacy", href: "https://www.salesforce.com/company/privacy/" },
          ],
          [
            "Render and Cloudflare: host the site and deliver it to your browser. ",
            { label: "Render privacy", href: "https://render.com/privacy" },
            ", ",
            { label: "Cloudflare privacy", href: "https://www.cloudflare.com/privacypolicy/" },
          ],
          [
            "Calendly: booking a consultation opens Calendly, which handles the details you enter there. ",
            { label: "Calendly privacy", href: "https://calendly.com/privacy" },
          ],
        ],
      },
      {
        kind: "p",
        text: [
          "Links to LinkedIn and WhatsApp take you to those services, which have their own policies. Our providers may process information outside your country, including outside India.",
        ],
      },
    ],
  },
  {
    id: "cookies-and-storage",
    title: "Cookies and browser storage",
    blocks: [
      {
        kind: "p",
        text: [
          "The site itself doesn't set cookies. It keeps a few small items in your browser so it works as expected:",
        ],
      },
      {
        kind: "ul",
        items: [
          [
            "How you arrived (the campaign tags, landing page and referring site described above), kept for the current browser session only and sent to us only if you send an enquiry.",
          ],
          [
            "Whether you've seen the Aakrin guide and whether you turned its sound on. These stay in your browser and are never sent to us.",
          ],
        ],
      },
      {
        kind: "p",
        text: [
          "The guide's voice is produced by your own browser. The site never uses your microphone and doesn't record audio.",
        ],
      },
    ],
  },
  {
    id: "microsoft-clarity",
    title: "Microsoft Clarity",
    when: "clarity",
    blocks: [
      {
        kind: "p",
        text: [
          "We use Microsoft Clarity to understand how visitors use the site, through usage data such as clicks, scrolling and mouse movement, including session replays and heatmaps. Clarity sets cookies. Microsoft processes this data as described in the ",
          {
            label: "Microsoft privacy statement",
            href: "https://privacy.microsoft.com/privacystatement",
          },
          ".",
        ],
      },
    ],
  },
  {
    id: "apollo",
    title: "Apollo.io website tracker",
    when: "apollo",
    blocks: [
      {
        kind: "p",
        text: [
          "We use Apollo.io's website tracker, which uses your IP address to work out which company a visit may come from, and sets cookies. Apollo processes this data as described in the ",
          { label: "Apollo.io privacy policy", href: "https://www.apollo.io/privacy-policy" },
          ".",
        ],
      },
    ],
  },
  {
    id: "your-choices",
    title: "Your choices and rights",
    blocks: [
      {
        kind: "p",
        text: [
          "You can ask us what information we hold about you, and ask us to correct or delete it. You can also ask us to stop contacting you at any time. Email ",
          EMAIL,
          ". Depending on where you live, local data protection law may give you further rights.",
        ],
      },
      {
        kind: "p",
        text: [
          "You can block or delete cookies and site data in your browser settings; the site still works without them.",
        ],
      },
    ],
  },
  {
    id: "retention",
    title: "How long we keep it",
    blocks: [
      {
        kind: "p",
        text: [
          "We keep enquiry details for as long as we need them to respond to you and manage our relationship with you, and delete them when they are no longer needed or when you ask us to, unless we must keep them for legal reasons.",
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Security",
    blocks: [
      {
        kind: "p",
        text: [
          "The site is served only over HTTPS, and enquiries go directly to Salesforce. No method of sending or storing information is completely secure, but we work with established providers to protect it.",
        ],
      },
    ],
  },
  {
    id: "children",
    title: "Children",
    blocks: [
      {
        kind: "p",
        text: [
          "This site is for businesses and is not directed at children. We don't knowingly collect information from children.",
        ],
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    blocks: [
      {
        kind: "p",
        text: [
          'When this policy changes, we will update this page and the "Last updated" date at the top.',
        ],
      },
    ],
  },
];
