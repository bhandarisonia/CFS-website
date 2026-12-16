import React from "react";
import TechnicalServicesClient from "./TechnicalServicesClient";
import JsonLd from "@/components/Common/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from "@/utils/seo";

const TECH_FAQS = [
  {
    question: "What should I check before choosing the best IT company in Noida?",
    answer:
      "Evaluate technical architecture quality (modern frameworks like React, Next.js, Node.js, and mobile stacks), transparent milestone scoping, mobile responsiveness, Core Web Vitals speed, built-in technical SEO readiness, and whether the team offers dedicated post-launch website and software maintenance from an accessible local office.",
  },
  {
    question: "What IT and web development services does Crossover Fintech Support offer in Noida?",
    answer:
      "From our office at D-22, Sector 3, Noida (201301), we deliver business website development, custom React/Next.js web applications, mobile apps, enterprise CRM and software integrations, website redesigns, website maintenance retainers, digital marketing, and SEO services.",
  },
  {
    question: "Do you handle website redesign and ongoing website maintenance services?",
    answer:
      "Yes. Alongside building new websites from scratch, we modernize legacy sites through structured redesigns (improving speed, mobile layout, and SEO structure) and offer continuous uptime, content updates, security patching, and maintenance support.",
  },
  {
    question: "Can Crossover integrate SEO and digital marketing with software projects?",
    answer:
      "Yes. Our web and software teams work directly alongside our SEO and digital marketing specialists in Noida so every platform launches with clean metadata, schema markup, fast page loads, and conversion tracking.",
  },
  {
    question: "Where is your Noida IT team located and how can we discuss a project?",
    answer:
      "Our Noida delivery hub is located at D-22, Sector 3, Noida, Uttar Pradesh 201301. You can schedule a technical scoping consultation by emailing info@crossoverfintechsupport.com or contact@crossoverfintechsupport.com, calling +91 99907 82525, or submitting the Contact Us form.",
  },
];

export const metadata = buildMetadata({
  title: "Best IT Company in Noida | Crossover Fintech Support",
  absoluteTitle: true,
  description:
    "Looking for the best IT company in Noida? Crossover Fintech Support (Sector 3, Noida) builds custom websites, mobile apps, enterprise software, maintenance & SEO.",
  path: "/technical-services",
  keywords: [
    "Best IT Company in Noida",
    "IT Company in Noida",
    "IT Services Company in Noida",
    "Top IT Company in Sector 3 Noida",
    "Website Development Company in Noida",
    "Software Development Company in Noida",
    "Web Development Services",
    "Website Maintenance Services",
    "SEO Services in Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Best IT Company in Noida — Technical Services", path: "/technical-services" },
]);

const serviceSchema = buildServiceSchema({
  name: "Best IT Company in Noida — Web, Software & Digital Engineering",
  description:
    "Full-stack IT services in Sector 3, Noida including custom website development, software engineering, mobile apps, CRM integration, redesign, maintenance, SEO, and digital marketing.",
  path: "/technical-services",
  serviceType: "IT Services and Software Development",
});

const faqSchema = buildFaqSchema(TECH_FAQS);

const Page = () => {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <TechnicalServicesClient faqs={TECH_FAQS} />
    </>
  );
};

export default Page;
