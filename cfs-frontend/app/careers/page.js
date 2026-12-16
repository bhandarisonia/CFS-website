import CareerPage from '@/page/career/CareerPage';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import { buildBreadcrumbSchema, buildMetadata } from '@/utils/seo';
import { mergeJobListings } from '@/utils/careersCatalog';

export const metadata = buildMetadata({
  title: "Careers in Noida | Finance, IT & BPO Roles",
  description:
    "Explore job openings and internships in Noida at Crossover Fintech Support across French & English telecalling, BPO operations, financial coordination, web engineering & SEO.",
  path: "/careers",
  keywords: [
    "Careers at Crossover Fintech Support",
    "French Telecaller Jobs in Noida",
    "BPO Jobs in Noida",
    "IT & Web Developer Jobs Noida",
    "Finance Executive Openings Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Careers", path: "/careers" },
]);

async function getInitialJobs() {
  try {
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL ||
      "https://cfs-backend-4a33.onrender.com/api";
    const res = await fetch(`${apiBase}/jobs`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return mergeJobListings([]);
    const data = await res.json();
    return mergeJobListings(data?.success && Array.isArray(data.data) ? data.data : []);
  } catch {
    return mergeJobListings([]);
  }
}

async function page() {
  const initialJobs = await getInitialJobs();

  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <CareerPage initialJobs={initialJobs} />
    </div>
  );
}

export default page;