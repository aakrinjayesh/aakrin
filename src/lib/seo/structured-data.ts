import { platforms } from "@/content/platforms";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { confirmed, inlineToText, type Inline } from "@/content/types";
import { env } from "@/lib/env";
import { defaultDescription, ogImage } from "./metadata";

/**
 * Site-wide graph: Organization + ProfessionalService, and the WebSite it publishes (the
 * WebSite node is what search engines use for the site name). docs/09-SEO.md.
 * Built from confirmed content only. No review or rating markup, by design.
 */
export function organizationJsonLd() {
  const url = `${env.siteUrl}/`;
  const organization = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${url}#organization`,
    name: site.name,
    alternateName: site.companyName,
    url,
    logo: {
      "@type": "ImageObject",
      url: `${env.siteUrl}${site.logoPng.src}`,
      width: site.logoPng.width,
      height: site.logoPng.height,
    },
    image: `${env.siteUrl}${site.logoPng.src}`,
    email: site.email,
    telephone: site.phone,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      telephone: site.phone,
      areaServed: "Worldwide",
      availableLanguage: "English",
    },
    description: defaultDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.locality,
      postalCode: site.address.postalCode,
      addressCountry: site.address.countryCode,
    },
    areaServed: "Worldwide",
    knowsAbout: [
      "Salesforce",
      ...confirmed(platforms).map((platform) => `Salesforce ${platform.name}`),
    ],
    sameAs: [site.linkedinUrl],
  };
  const website = {
    "@type": "WebSite",
    "@id": `${url}#website`,
    url,
    name: site.name,
    alternateName: site.companyName,
    inLanguage: "en",
    publisher: { "@id": organization["@id"] },
  };
  return { "@context": "https://schema.org", "@graph": [organization, website] };
}

const organizationRef = () => ({ "@id": `${env.siteUrl}/#organization` });

export type Crumb = { name: string; path: string };

/** BreadcrumbList for a page. `trail` starts below Home, which is always added first. */
export function breadcrumbJsonLd(trail: readonly Crumb[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${env.siteUrl}${item.path}`,
    })),
  };
}

/** The confirmed services, each provided by the organization (docs/09: Service schema). */
export function servicesJsonLd(pagePath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${env.siteUrl}${pagePath}#services`,
    itemListElement: confirmed(services).map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        serviceType: service.title,
        provider: organizationRef(),
        areaServed: "Worldwide",
      },
    })),
  };
}

/** One service on its own page (/services/<slug>/), provided by the organization. */
export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const url = `${env.siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: name,
    description,
    url,
    provider: organizationRef(),
    areaServed: "Worldwide",
  };
}

/**
 * BlogPosting for an article (docs/13-CONTENT-PLAYBOOK.md §11.3). Author and publisher are the
 * organization: no named author unless a real person has approved it.
 */
export function blogPostingJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  section,
  keywords,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  section: string;
  keywords: readonly string[];
}) {
  const url = `${env.siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline,
    description,
    url,
    mainEntityOfPage: url,
    datePublished,
    dateModified: dateModified ?? datePublished,
    articleSection: section,
    keywords: keywords.join(", "),
    inLanguage: "en",
    image: `${env.siteUrl}${ogImage.url}`,
    author: organizationRef(),
    publisher: organizationRef(),
  };
}

/**
 * FAQPage for questions shown on the page (the markup must match the visible text). Google only
 * shows FAQ rich results for a few site types, but the markup still describes the Q&A clearly.
 */
export function faqJsonLd(items: readonly { question: string; answer: readonly Inline[] }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: inlineToText(item.answer) },
    })),
  };
}

/** AboutPage pointing at the organization node from organizationJsonLd(). */
export function aboutPageJsonLd(pagePath: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${env.siteUrl}${pagePath}`,
    description,
    mainEntity: organizationRef(),
  };
}
