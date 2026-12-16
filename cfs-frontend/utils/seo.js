export const SITE_URL = "https://www.crossoverfintechsupport.com";
export const SITE_NAME = "Crossover Fintech Support";
export const DEFAULT_OG_IMAGE = "/images/hero-ecosystem.jpg";
export const OFFICIAL_LOGO_URL =
  "https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496900/cfs_assets/logo.png";

export const COMPANY_CONTACT = {
  phone: "+91-99907-82525",
  phoneDisplay: "+91 99907 82525",
  email: "info@crossoverfintechsupport.com",
  contactEmail: "contact@crossoverfintechsupport.com",
  emails: [
    "info@crossoverfintechsupport.com",
    "contact@crossoverfintechsupport.com",
  ],
  streetAddress: "D-22, Sector 3",
  locality: "Noida",
  region: "Uttar Pradesh",
  postalCode: "201301",
  country: "IN",
  fullAddress: "D-22, Sector 3, Noida, Uttar Pradesh 201301",
};

export function toAbsoluteUrl(path = "/") {
  if (!path) return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

export function buildMetadata({
  title,
  absoluteTitle = false,
  description,
  path = "/",
  keywords = [],
  image = DEFAULT_OG_IMAGE,
  noindex = false,
  ogType = "website",
}) {
  const canonicalUrl = toAbsoluteUrl(path);
  const fullTitle =
    absoluteTitle || !title
      ? title || SITE_NAME
      : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noindex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
          index: true,
          follow: true,
          nocache: false,
          googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: ogType,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function buildBreadcrumbSchema(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  serviceType,
  areaServed = "Noida, India",
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: serviceType || name,
    url: toAbsoluteUrl(path),
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: OFFICIAL_LOGO_URL,
      email: COMPANY_CONTACT.email,
      telephone: COMPANY_CONTACT.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY_CONTACT.streetAddress,
        addressLocality: COMPANY_CONTACT.locality,
        addressRegion: COMPANY_CONTACT.region,
        postalCode: COMPANY_CONTACT.postalCode,
        addressCountry: COMPANY_CONTACT.country,
      },
    },
    areaServed: {
      "@type": "Place",
      name: areaServed,
    },
  };
}

export function buildFaqSchema(faqs = []) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}
