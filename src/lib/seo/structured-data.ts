import { platforms } from "@/content/platforms";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { confirmed } from "@/content/types";
import { env } from "@/lib/env";
import { defaultDescription } from "./metadata";

/**
 * Organization + ProfessionalService for the whole site (docs/09-SEO.md).
 * Built from confirmed content only. No review or rating markup, by design.
 */
export function organizationJsonLd() {
  const url = `${env.siteUrl}/`;
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${url}#organization`,
    name: site.name,
    alternateName: site.companyName,
    url,
    logo: `${env.siteUrl}${site.logo.src}`,
    email: site.email,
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
