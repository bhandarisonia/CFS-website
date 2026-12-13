import SEOPage from '@/page/Services/ServicesDetails/SEO/SEOPage';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from '@/utils/seo';

export const seoFaqs = [
  {
    question: "What do your SEO Services in Noida cover?",
    answer:
      "Our SEO Services in Noida include technical site audits (crawlability, canonicals, structured data, XML sitemaps), on-page keyword and content optimization, local SEO for Google Business Profile, and Search Console reporting.",
  },
  {
    question: "How does Technical SEO improve a Next.js or business website?",
    answer:
      "Clean heading hierarchy, self-referencing canonicals, mobile-first performance optimization, descriptive image alt text, and valid JSON-LD schema help search engines accurately index every service page.",
  },
  {
    question: "Do you combine organic SEO with Google Ads and website updates?",
    answer:
      "Yes. Because SEO overlaps directly with site architecture and paid acquisition, our SEO specialists work alongside our Web Development and Digital Marketing teams in Noida.",
  },
];

export const metadata = buildMetadata({
  title: "SEO Services in Noida | Technical & Local SEO",
  description:
    "Grow qualified organic traffic with SEO Services in Noida: technical audits, on-page optimization, local Google Business Profile setup & Search Console tracking.",
  path: "/services/seo",
  keywords: [
    "SEO Services in Noida",
    "Technical SEO Noida",
    "Local SEO Services Noida",
    "Digital Marketing Agency in Noida",
    "On-Page SEO Optimization",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Digital Marketing", path: "/services/digital-marketing" },
  { name: "SEO Services in Noida", path: "/services/seo" },
]);

const serviceSchema = buildServiceSchema({
  name: "SEO Services in Noida",
  description:
    "On-page, technical, and local Search Engine Optimization services delivered by Crossover Fintech Support in Noida.",
  path: "/services/seo",
  serviceType: "Search Engine Optimization",
});

const faqSchema = buildFaqSchema(seoFaqs);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <SEOPage faqs={seoFaqs} />
    </div>
  );
};

export default page;