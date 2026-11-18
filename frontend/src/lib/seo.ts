// Shared SEO helpers (Step 2, 18 Nov 2026).
// Canonical domain is https://byteuprise.org. One trailing-slash convention:
// no trailing slash anywhere (Next.js default). No query-parameter variants
// are ever listed in the sitemap or indexed.

export const SITE_URL = "https://byteuprise.org";
export const SITE_NAME = "ByteUprise";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;

/** JSON-LD: Organization — only verified facts (Pune address as published
 *  on the live site, published emails/phones, Instagram handle). */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ByteUprise",
    url: SITE_URL,
    logo: `${SITE_URL}/images/BYTE-1.png`,
    description:
      "ByteUprise is a Pune-based startup offering AI solutions, website and software development, and a free AI Full Stack Internship for Indian students.",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "403, Malhar Heights, Gama Building, Shivnagar, Chirke Colony, Lohegaon",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-73879-43653",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: "English",
    },
    sameAs: ["https://www.instagram.com/byteuprise/"],
  };
}

/** JSON-LD: WebSite (homepage only). */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ByteUprise",
    url: SITE_URL,
    inLanguage: "en",
  };
}

/** JSON-LD: EducationalOccupationalProgram for the free internship.
 *  Deliberately minimal: no cohort dates, no qualifications, no
 *  accreditation claims — none are confirmed. Price is 0 (free). */
export function internshipProgramJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalProgram",
    name: "Free AI Full Stack Internship",
    description:
      "A free, 100% online AI Full Stack Internship in 1 Month, 45 Days, 3 Months and 6 Months durations: frontend, backend, databases, APIs and AI integration, learned by building real projects, with a certificate on successful completion.",
    provider: {
      "@type": "Organization",
      name: "ByteUprise",
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    educationalProgramMode: "online",
    inLanguage: "en",
  };
}

/** JSON-LD: Service page with an offer catalogue of packages.
 *  `packages` is [{ name, description }]. */
export function serviceJsonLd(
  name: string,
  description: string,
  packages: { name: string; description: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: "ByteUprise",
      url: SITE_URL,
    },
    areaServed: "IN",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name,
      itemListElement: packages.map((pkg) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: pkg.name,
          description: pkg.description,
        },
      })),
    },
  };
}
