import Services from "@/page/Services/Services";
import React from "react";
import JsonLd from "@/components/Common/JsonLd";
import { buildBreadcrumbSchema, buildMetadata, buildServiceSchema } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "IT, Financial & BPO Services in Noida",
  description:
    "Explore Crossover Fintech Support services in Noida: website & software development, digital marketing, SEO, business & personal loans, and BPO support.",
  path: "/services",
  keywords: [
    "IT Services Company in Noida",
    "Financial Services in Noida",
    "BPO Services in Noida",
    "Website Development Company in Noida",
    "Digital Marketing Agency in Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

const serviceSchema = buildServiceSchema({
  name: "IT, Financial Advisory & BPO Services in Noida",
  description:
    "Comprehensive digital engineering, SEO & marketing, loan facilitation, and customer support outsourcing services in Noida.",
  path: "/services",
  serviceType: "IT, Financial Advisory and BPO Services",
});

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <Services />
    </div>
  );
};

export default page;
