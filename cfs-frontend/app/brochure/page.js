import BrochurePage from '@/page/BrochurePage/BrochurePage';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import { buildBreadcrumbSchema, buildMetadata } from '@/utils/seo';

export const metadata = buildMetadata({
  title: "Corporate Brochure 2026 | Services Guide",
  description:
    "Download the Crossover Fintech Support corporate brochure covering our Noida loan advisory, IT software & web engineering, digital marketing, and BPO capabilities.",
  path: "/brochure",
  keywords: [
    "Crossover Fintech Brochure",
    "BPO Services PDF",
    "IT & Financial Services Guide",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Corporate Brochure", path: "/brochure" },
]);

const Page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <BrochurePage />
    </div>
  );
};

export default Page;
