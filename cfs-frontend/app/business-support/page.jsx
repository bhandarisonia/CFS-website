import React from "react";
import BusinessSupportClient from "./BusinessSupportClient";
import JsonLd from "@/components/Common/JsonLd";
import { buildBreadcrumbSchema, buildMetadata, buildServiceSchema } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "BPO Services in Noida | Business Support",
  description:
    "Scale operations with BPO Services in Noida from Crossover Fintech Support: customer support, telecalling, back-office admin, CRM reporting & bulk hiring.",
  path: "/business-support",
  keywords: [
    "BPO Services in Noida",
    "Business Process Outsourcing",
    "Customer Support Services",
    "Telecalling Services",
    "Back Office Support Services",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Business Support & BPO", path: "/business-support" },
]);

const serviceSchema = buildServiceSchema({
  name: "BPO & Business Process Outsourcing Services in Noida",
  description:
    "Managed BPO operations in Noida covering inbound/outbound customer support, telecalling outreach, back-office administrative processing, CRM management, and bulk hiring.",
  path: "/business-support",
  serviceType: "Business Process Outsourcing",
});

const Page = () => {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <BusinessSupportClient />
    </>
  );
};

export default Page;
