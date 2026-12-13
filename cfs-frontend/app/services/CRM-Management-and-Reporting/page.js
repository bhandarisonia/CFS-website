import CTA from "@/components/HomeSection/CTA";
import FaqSection from "@/components/Common/FaqSection";
import JsonLd from "@/components/Common/JsonLd";
import CRMBanner from "@/page/Services/ServicesDetails/CRM/CRMBanner";
import CRMIntegrations from "@/page/Services/ServicesDetails/CRM/CRMIntegrations";
import CRMReportingFlow from "@/page/Services/ServicesDetails/CRM/CRMReportingFlow";
import CRMServicesSection from "@/page/Services/ServicesDetails/CRM/CRMServicesSection";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from "@/utils/seo";
import React from "react";

export const crmFaqs = [
  {
    question: "Which CRM platforms does Crossover Fintech Support manage?",
    answer:
      "Our Noida BPO & IT specialists support data hygiene, pipeline automation, and MIS reporting across Salesforce, HubSpot, Zoho CRM, Pipedrive, Microsoft Dynamics, Freshsales, and custom internal CRMs.",
  },
  {
    question: "What does CRM data hygiene and deduplication involve?",
    answer:
      "We audit existing contact and lead tables, merge or remove duplicate entries, standardize field formatting (phone, city, lead status), and establish mandatory tagging rules so sales teams see accurate pipeline data.",
  },
  {
    question: "Can CRM management be paired with telecalling or digital lead generation?",
    answer:
      "Yes. Leads captured from Google Ads or social campaigns can be routed directly into your CRM while our Telecalling & Outreach team logs call dispositions and follow-up reminders inside the same pipeline.",
  },
];

export const metadata = buildMetadata({
  title: "CRM Management & Reporting Services Noida",
  description:
    "Optimize HubSpot, Salesforce & Zoho pipelines with CRM Management & MIS Reporting in Noida—data cleansing, automation & dashboards by Crossover.",
  path: "/services/CRM-Management-and-Reporting",
  keywords: [
    "CRM Management Services Noida",
    "MIS Reporting Services",
    "Business Process Outsourcing",
    "BPO Services in Noida",
    "Back Office Support Services",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "BPO Services", path: "/business-support" },
  { name: "CRM Management & Reporting", path: "/services/CRM-Management-and-Reporting" },
]);

const serviceSchema = buildServiceSchema({
  name: "CRM Management & MIS Reporting Services in Noida",
  description:
    "CRM data hygiene, deduplication, workflow automation, lead tagging, and visual MIS reporting for HubSpot, Salesforce, and Zoho in Noida.",
  path: "/services/CRM-Management-and-Reporting",
  serviceType: "CRM Management and Business Support",
});

const faqSchema = buildFaqSchema(crmFaqs);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <CRMBanner />
      <CRMServicesSection />
      <CRMIntegrations />
      <CRMReportingFlow />
      <FaqSection
        title="CRM Management &amp; Reporting — FAQs"
        subtitle="Answers on supported CRM systems, data cleansing workflows, and MIS reporting cadences."
        faqs={crmFaqs}
      />
      <CTA
        backgroundImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496522/cfs_assets/crm-cta.jpg"
        titlePart1="Clean Your CRM Pipeline &"
        highlightedText="Unlock Reliable MIS"
        titlePart2="In Noida"
        subtitle="Disorganized CRM records slow down follow-ups and skew revenue reporting. Our team cleans, structures, and automates your HubSpot, Salesforce, or Zoho pipeline."
        primaryBtnText="Request a CRM Audit"
        secondaryBtnText="Explore BPO Services"
        onPrimaryClick="/contact-us"
        onSecondaryClick="/business-support"
      />
    </div>
  );
};

export default page;
