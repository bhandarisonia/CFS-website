import React from 'react';
import BlogPage from '../../page/Blogs/BlogPage';
import JsonLd from '@/components/Common/JsonLd';
import { buildBreadcrumbSchema, buildMetadata } from '@/utils/seo';

export const metadata = buildMetadata({
  title: "Blog | Finance, IT & BPO Insights",
  description:
    "Read practical articles on loans in Noida, website engineering, digital marketing, SEO, and BPO operations by Crossover Fintech Support.",
  path: "/blog",
  keywords: [
    "Crossover Fintech Blog",
    "Financial Advisory Blog India",
    "IT & SEO Articles Noida",
    "BPO Insights",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
]);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <BlogPage />
    </div>
  );
};

export default page;