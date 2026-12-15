import { absoluteUrl, mapsSearchUrl, site } from "./site";
import type { SiteEvent } from "./events";
import { cities, type Faq } from "./content";

/** Dados estruturados (schema.org) usados pelo Google para rich results e SEO local. */

const BUSINESS_ID = absoluteUrl("/#empresa");

export function localBusinessSchema() {
  const { address, openingHours } = site;
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "WholesaleStore"],
    "@id": BUSINESS_ID,
    name: site.name,
    alternateName: site.shortName,
    ...(site.legalName && { legalName: site.legalName }),
    ...(site.cnpj && { taxID: site.cnpj }),
    description: site.description,
    slogan: site.tagline,
    url: site.url,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image"),
    telephone: site.phone,
    ...(site.email && { email: site.email }),
    priceRange: "$$",
    currenciesAccepted: "BRL",
    sameAs: [site.instagram.url],
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.state,
      ...(address.postalCode && { postalCode: address.postalCode }),
      addressCountry: "BR",
    },
    ...(address.lat !== null &&
      address.lng !== null && {
        geo: { "@type": "GeoCoordinates", latitude: address.lat, longitude: address.lng },
      }),
    hasMap: mapsSearchUrl(),
    ...(openingHours && {
      openingHoursSpecification: openingHours.spec.map((s) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: s.days,
        opens: s.opens,
        closes: s.closes,
      })),
    }),
    areaServed: [
      { "@type": "AdministrativeArea", name: "Baixada Santista" },
      { "@type": "AdministrativeArea", name: "Litoral Sul de São Paulo" },
      ...cities.map((c) => ({ "@type": "City", name: `${c.name}, SP` })),
    ],
    brand: site.brands.map((b) => ({ "@type": "Brand", name: b })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone,
      contactType: "sales",
      areaServed: "BR",
      availableLanguage: "Portuguese",
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#site"),
    name: site.name,
    url: site.url,
    inLanguage: "pt-BR",
    publisher: { "@id": BUSINESS_ID },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  const all = [{ name: "Início", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; areaName?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    serviceType: "Distribuição de chopp",
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: opts.areaName ?? "Baixada Santista" },
  };
}

/** Evento com presença da Mais Chopp Express (rich result de eventos no Google). */
export function eventSchema(event: SiteEvent) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.summary,
    url: absoluteUrl(`/eventos/${event.slug}`),
    image: absoluteUrl("/opengraph-image"),
    startDate: event.start,
    endDate: event.end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: event.entry.free,
    location: {
      "@type": "Place",
      name: event.venue.name,
      address: {
        "@type": "PostalAddress",
        ...(event.venue.street && { streetAddress: event.venue.street }),
        addressLocality: event.venue.city,
        addressRegion: "SP",
        addressCountry: "BR",
      },
    },
    ...(event.organizer && { organizer: { "@type": "Organization", name: event.organizer } }),
    sponsor: { "@id": BUSINESS_ID },
  };
}
