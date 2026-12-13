import React from "react";
import TechnicalServicesClient from "./TechnicalServicesClient";
import JsonLd from "@/components/Common/JsonLd";
import { buildBreadcrumbSchema, buildMetadata, buildServiceSchema } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "IT Services Company in Noida | Web & Software",
  description:
    "Partner with an IT Services Company in Noida for business & custom website development, responsive design, software engineering, maintenance & SEO.",
  path: "/technical-services",
  keywords: [
    "IT Services Company in Noida",
    "Website Development Company in Noida",
    "Software Development Company in Noida",
    "Web Development Services",
    "Website Maintenance Services",
    "SEO Services in Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Technical Services", path: "/technical-services" },
]);

const serviceSchema = buildServiceSchema({
  name: "IT, Website & Software Development Services in Noida",
  description:
    "End-to-end IT services in Noida including business website development, custom websites, responsive design, software engineering, redesign, maintenance, SEO, and digital marketing.",
  path: "/technical-services",
  serviceType: "IT Services and Software Development",
});

const Page = () => {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <TechnicalServicesClient />
    </>
  );
};

export default Page;
