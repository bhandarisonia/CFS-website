import BulkHiringServicesPage from "@/page/Services/ServicesDetails/bulk-hiring-services/BulkHiringServicesPage";
import React from "react";
import JsonLd from "@/components/Common/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from "@/utils/seo";

export const bulkHiringFaqs = [
  {
    question: "How do your Bulk Hiring Services in Noida support expanding teams?",
    answer:
      "We coordinate candidate sourcing, primary resume and telephone screening, walk-in or campus drive logistics, and interview scheduling for sales, customer support, operations, and tech roles.",
  },
  {
    question: "Can Crossover handle seasonal or contractual hiring requirements?",
    answer:
      "Yes. Alongside full-time intake drives, we assist businesses managing seasonal surges or project-based hiring with structured screening checklists and SPOC coordination.",
  },
  {
    question: "How are candidates filtered before client interviews?",
    answer:
      "Candidates pass through role-specific eligibility verification, communication screening, and client-defined aptitude or skill checks before shortlisted profiles are shared.",
  },
];

export const metadata = buildMetadata({
  title: "Bulk Hiring Services in Noida | Staffing BPO",
  description:
    "Streamline high-volume hiring in Noida with candidate sourcing, structured pre-screening, walk-in drives & onboarding coordination from Crossover.",
  path: "/services/bulk-hiring-services",
  keywords: [
    "Bulk Hiring Services in Noida",
    "Volume Recruitment Services Noida",
    "BPO Services in Noida",
    "Business Process Outsourcing",
    "Staffing Support Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "BPO Services", path: "/business-support" },
  { name: "Bulk Hiring Services", path: "/services/bulk-hiring-services" },
]);

const serviceSchema = buildServiceSchema({
  name: "Bulk Hiring & Recruitment Support Services in Noida",
  description:
    "High-volume talent sourcing, pre-screening, campus and walk-in drive coordination, and onboarding support in Noida.",
  path: "/services/bulk-hiring-services",
  serviceType: "Recruitment and Staffing Support",
});

const faqSchema = buildFaqSchema(bulkHiringFaqs);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <BulkHiringServicesPage faqs={bulkHiringFaqs} />
    </div>
  );
};

export default page;
