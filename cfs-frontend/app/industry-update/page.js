import IndustryUpdate from '@/page/IndustryUpdate/IndustryUpdate';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import { buildBreadcrumbSchema, buildMetadata } from '@/utils/seo';

export const metadata = buildMetadata({
  title: "Industry Updates | Finance, Tech & BPO News",
  description:
    "Stay informed on fintech lending guidelines, IT engineering shifts, SEO updates, and BPO workforce trends from Crossover Fintech Support.",
  path: "/industry-update",
  keywords: [
    "Industry Updates Noida",
    "Fintech Compliance News India",
    "Digital & BPO Sector Trends",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Industry Updates", path: "/industry-update" },
]);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <IndustryUpdate />
    </div>
  );
};

export default page;