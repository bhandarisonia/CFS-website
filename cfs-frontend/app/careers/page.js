import CareerPage from '@/page/career/CareerPage';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import { buildBreadcrumbSchema, buildMetadata } from '@/utils/seo';

export const metadata = buildMetadata({
  title: "Careers in Noida | Finance, IT & BPO Roles",
  description:
    "Explore job openings and internships in Noida at Crossover Fintech Support across BPO operations, telecalling, financial coordination, web engineering & SEO.",
  path: "/careers",
  keywords: [
    "Careers at Crossover Fintech Support",
    "BPO Jobs in Noida",
    "IT & Web Developer Jobs Noida",
    "Finance Executive Openings Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Careers", path: "/careers" },
]);

function page() {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <CareerPage />
    </div>
  );
}

export default page;