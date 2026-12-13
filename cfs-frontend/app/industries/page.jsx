import React from "react";
import JsonLd from "@/components/Common/JsonLd";
import IndustriesClient from "./IndustriesClient";
import { buildBreadcrumbSchema, buildFaqSchema, buildMetadata } from "@/utils/seo";

const industriesFaqs = [
  {
    q: "Which industries does Crossover Fintech Support serve in Noida and pan-India?",
    a: "We work across Banking & Financial Services, Startups & MSMEs, Real Estate, Automobile, E-Commerce & Retail, and Education/Service businesses.",
  },
  {
    q: "Can a business combine IT development, SEO, and BPO workflows together?",
    a: "Yes. Many clients pair website development, SEO/digital marketing, and telecalling or CRM support under a coordinated engagement.",
  },
  {
    q: "How do we start a consultation for our industry?",
    a: "Use our Contact Us page or reach out directly to our Noida office (+91 99907 82525) to share your project or loan facilitation requirements.",
  },
];

export const metadata = buildMetadata({
  title: "Industries We Serve in Noida | Finance, IT & BPO",
  description:
    "Discover how Crossover Fintech Support serves banking, startups, MSMEs, real estate, automobile & retail sectors in Noida with finance, IT & BPO solutions.",
  path: "/industries",
  keywords: [
    "Industries We Serve Noida",
    "Business Support Services",
    "IT Services Company in Noida",
    "Financial Services in Noida",
    "BPO Services in Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Industries", path: "/industries" },
]);

const faqSchema = buildFaqSchema(
  industriesFaqs.map((f) => ({ question: f.q, answer: f.a }))
);

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <IndustriesClient faqs={industriesFaqs} />
    </>
  );
}
