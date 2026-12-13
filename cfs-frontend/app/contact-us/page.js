import ContactBanner from '@/components/ContactUs/ContactUsBanner';
import ContactUs01 from '@/page/ContactUs/ContactUS';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import { buildBreadcrumbSchema, buildMetadata, toAbsoluteUrl } from '@/utils/seo';

export const metadata = buildMetadata({
  title: "Contact Us in Noida | Loan, IT & BPO Enquiry",
  description:
    "Contact Crossover Fintech Support in Noida (E-48, Sector-03) or call +91 99907 82525 for loan advisory, web & software development, SEO, and BPO enquiries.",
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
    "Reach out to Crossover Fintech Support for financial advisory, website & software development, digital marketing, SEO, and BPO operations in Noida.",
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