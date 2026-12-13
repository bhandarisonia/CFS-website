import React from "react";
import FinancialSolutionsClient from "./FinancialSolutionsClient";
import JsonLd from "@/components/Common/JsonLd";
import { buildBreadcrumbSchema, buildMetadata, buildServiceSchema } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Financial Solutions in Noida",
  description:
    "Explore financial solutions in Noida with Crossover Fintech Support: personal, business, home, car, used car loans & loan against property advisory.",
  path: "/financial-solutions",
  keywords: [
    "Financial Services in Noida",
    "Personal Loan in Noida",
    "Business Loan in Noida",
    "Home Loan in Noida",
    "Loan Against Property in Noida",
    "Car Loan in Noida",
    "Used Car Loan in Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Financial Solutions", path: "/financial-solutions" },
]);

const serviceSchema = buildServiceSchema({
  name: "Financial Solutions & Loan Facilitation in Noida",
  description:
    "Guided loan advisory and documentation support across personal, business, home, property, car, and used car loans with partner banks and NBFCs.",
  path: "/financial-solutions",
  serviceType: "Financial Advisory and Loan Facilitation",
});

const Page = () => {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <FinancialSolutionsClient />
    </>
  );
};

export default Page;
