import { AGENCY, OG_IMAGE, SERVICES_SCHEMA, SITE_URL } from "./site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: AGENCY.name,
    legalName: AGENCY.legalName,
    url: AGENCY.url,
    logo: AGENCY.logo,
    image: AGENCY.image,
    email: AGENCY.email,
    telephone: AGENCY.telephone,
    description: AGENCY.description,
    sameAs: AGENCY.sameAs,
    address: {
      "@type": "PostalAddress",
      streetAddress: AGENCY.address.streetAddress,
      addressLocality: AGENCY.address.addressLocality,
      addressRegion: AGENCY.address.addressRegion,
      postalCode: AGENCY.address.postalCode,
      addressCountry: AGENCY.address.addressCountry,
    },
  };
}

export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: AGENCY.legalName,
    image: OG_IMAGE,
    url: SITE_URL,
    telephone: AGENCY.telephone,
    email: AGENCY.email,
    description: AGENCY.description,
    priceRange: AGENCY.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: AGENCY.address.streetAddress,
      addressLocality: AGENCY.address.addressLocality,
      addressRegion: AGENCY.address.addressRegion,
      postalCode: AGENCY.address.postalCode,
      addressCountry: AGENCY.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: AGENCY.geo.latitude,
      longitude: AGENCY.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "Turkey",
    },
    sameAs: AGENCY.sameAs,
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
  };
}

export function servicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/#services`,
    name: "Abyssal Hizmetleri",
    itemListElement: SERVICES_SCHEMA.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: AGENCY.areaServed,
        url: `${SITE_URL}/#hizmetler`,
      },
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: AGENCY.name,
    description: AGENCY.description,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "tr-TR",
  };
}

/** Müşteri yorumu yok — AggregateRating eklenmedi. */
export function homeJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      professionalServiceJsonLd(),
      websiteJsonLd(),
      servicesJsonLd(),
    ],
  };
}
