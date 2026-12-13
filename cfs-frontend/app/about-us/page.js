import AboutUsPage from '@/page/AboutUS.jsx/AboutUsPage';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import { buildBreadcrumbSchema, buildMetadata } from '@/utils/seo';

export const metadata = buildMetadata({
  title: "About Us | Noida Finance, IT & BPO Partner",
  description:
    "Learn about Crossover Fintech Support Pvt. Ltd. in Noida—delivering financial advisory, software & web engineering, digital marketing, and BPO services.",
  path: "/about-us",
  keywords: [
    "About Crossover Fintech Support",
    "IT Services Company in Noida",
    "Financial Services in Noida",
    "BPO Services in Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us" },
]);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <AboutUsPage />
    </div>
  );
};

export default page;