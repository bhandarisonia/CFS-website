import ContactBanner from '@/components/ContactUs/ContactUsBanner';
import ContactUs01 from '@/page/ContactUs/ContactUS';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import { buildBreadcrumbSchema, buildMetadata, COMPANY_CONTACT, SITE_NAME, toAbsoluteUrl } from '@/utils/seo';

export const metadata = buildMetadata({
  title: "Contact Us in Noida | Loan, IT & BPO Enquiry",
  description:
    "Contact D-22, Sector 3, Noida (201301): info@crossoverfintechsupport.com, contact@crossoverfintechsupport.com, or +91 99907 82525 for loans, IT & BPO.",
  path: "/contact-us",
  keywords: [
    "Contact Crossover Fintech Support",
    "Financial Services in Noida Contact",
    "IT Services Company in Noida",
    "BPO Services in Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact-us" },
]);

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Crossover Fintech Support Pvt. Ltd.",
  url: toAbsoluteUrl("/contact-us"),
  description:
    "Reach out to Crossover Fintech Support at D-22, Sector 3, Noida (201301) for financial advisory, website & software development, digital marketing, SEO, and BPO operations.",
  mainEntity: {
    "@type": "Organization",
    name: SITE_NAME,
    email: COMPANY_CONTACT.email,
    telephone: COMPANY_CONTACT.phone,
    contactPoint: COMPANY_CONTACT.emails.map((email, index) => ({
      "@type": "ContactPoint",
      telephone: COMPANY_CONTACT.phone,
      email,
      contactType: index === 0 ? "customer service" : "sales",
      areaServed: "IN",
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_CONTACT.streetAddress,
      addressLocality: COMPANY_CONTACT.locality,
      addressRegion: COMPANY_CONTACT.region,
      postalCode: COMPANY_CONTACT.postalCode,
      addressCountry: COMPANY_CONTACT.country,
    },
  },
};

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={contactPageSchema} />
      <ContactBanner />
      <ContactUs01 />
    </div>
  );
};

export default page;