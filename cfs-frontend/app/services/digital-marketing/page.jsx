import DigitalMarketingPage from "@/page/Services/ServicesDetails/DigitalMarketing/DigitalMarketingPage";
import React from "react";
import JsonLd from "@/components/Common/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from "@/utils/seo";

export const digitalMarketingFaqs = [
  {
    question: "What services do you provide as a Digital Marketing Agency in Noida?",
    answer:
      "We manage technical and on-page SEO Services in Noida, Google Ads search/display campaigns, Social Media Marketing across Meta and LinkedIn, conversion-focused landing page optimization, email/CRM nurturing, and structured B2B/B2C lead generation campaigns.",
  },
  {
    question: "How do your Google Ads Services and Lead Generation Services work together?",
    answer:
      "We combine high-intent Google Search targeting, keyword negative-list pruning, ad copy split testing, and aligned landing pages built with our Web Development team so paid spend captures qualified enquiries rather than untargeted clicks.",
  },
  {
    question: "Can Crossover support follow-up for leads generated through digital campaigns?",
    answer:
      "Yes. Businesses can pair digital marketing and lead generation with our CRM Management and Telecalling & Outreach Support teams in Noida to track and qualify incoming enquiries.",
  },
];

export const metadata = buildMetadata({
  title: "Digital Marketing Agency in Noida | SEO & Ads",
  description:
    "Partner with a Digital Marketing Agency in Noida for SEO, Google Ads, Social Media Marketing, and lead generation services with Crossover Fintech Support.",
  path: "/services/digital-marketing",
  keywords: [
    "Digital Marketing Agency in Noida",
    "SEO Services in Noida",
    "Social Media Marketing Agency",
    "Google Ads Services",
    "Lead Generation Services",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Technical Services", path: "/technical-services" },
  { name: "Digital Marketing Agency in Noida", path: "/services/digital-marketing" },
]);

const serviceSchema = buildServiceSchema({
  name: "Digital Marketing Agency in Noida",
  description:
    "Full-funnel SEO, Google Ads, Social Media Marketing, content strategy, and lead generation services in Noida.",
  path: "/services/digital-marketing",
  serviceType: "Digital Marketing and Lead Generation",
});

const faqSchema = buildFaqSchema(digitalMarketingFaqs);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <DigitalMarketingPage faqs={digitalMarketingFaqs} />
    </div>
  );
};

export default page;
