import WebsiteDevelopment from '@/page/Services/ServicesDetails/web-development/WebsiteDevelopment';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from '@/utils/seo';

export const webDevFaqs = [
  {
    question: "What types of websites does your Website Development Company in Noida build?",
    answer:
      "We build corporate business websites, custom React and Next.js web platforms, landing pages, product portals, service showcase sites, and content-managed blogs tailored for responsive viewing across mobile, tablet, and desktop.",
  },
  {
    question: "Do you handle custom website development as well as website redesigns?",
    answer:
      "Yes. We engineer bespoke custom websites from wireframes up and also conduct full website redesigns to modernize outdated UI, improve Core Web Vitals speed, enforce HTTPS security, and rebuild SEO hierarchy.",
  },
  {
    question: "Are Website Maintenance Services included or available separately?",
    answer:
      "We offer structured Website Maintenance Services including dependency updates, security monitoring, performance checks, bug resolution, and ongoing content/feature enhancements after launch.",
  },
  {
    question: "Can you integrate custom software or SEO alongside website development?",
    answer:
      "Yes. Our web engineers collaborate directly with our Software Development and SEO teams in Noida to build API-integrated portals with clean canonicals, schema markup, and fast server-rendered architecture.",
  },
];

export const metadata = buildMetadata({
  title: "Website Development Company in Noida | Web Services",
  description:
    "Looking for a Website Development Company in Noida? We build business & custom responsive websites, handle website redesigns, and provide website maintenance.",
  path: "/services/web-development",
  keywords: [
    "Website Development Company in Noida",
    "Web Development Services",
    "Website Maintenance Services",
    "Custom Website Development Noida",
    "Responsive Website Design Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Technical Services", path: "/technical-services" },
  { name: "Website Development in Noida", path: "/services/web-development" },
]);

const serviceSchema = buildServiceSchema({
  name: "Website Development & Maintenance Services in Noida",
  description:
    "Business website development, custom Next.js/MERN builds, responsive website design, website redesign, and ongoing maintenance services in Noida.",
  path: "/services/web-development",
  serviceType: "Web Development and Maintenance",
});

const faqSchema = buildFaqSchema(webDevFaqs);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <WebsiteDevelopment faqs={webDevFaqs} />
    </div>
  );
};

export default page;