import InsightPage from "@/page/InsightPage/InsightPage";
import JsonLd from "@/components/Common/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Insights Hub — Fintech, IT & BPO Trends",
  description:
    "Explore insights on IT infrastructure, website engineering, loan facilitation, and BPO workforce trends from Crossover Fintech Support.",
  path: "/insight",
  keywords: [
    "Fintech Insights India",
    "IT & Digital Marketing Articles",
    "BPO Industry Trends Noida",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Insights Hub", path: "/insight" },
]);

async function getInitialBlogs() {
  try {
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL ||
      "https://cfs-backend-4a33.onrender.com/api";
    const res = await fetch(`${apiBase}/blogs?limit=4`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data?.success && Array.isArray(data.data)
      ? data.data.slice(0, 4)
      : [];
  } catch {
    return [];
  }
}

export default async function Insight() {
  const initialBlogs = await getInitialBlogs();
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <InsightPage initialBlogs={initialBlogs} />
    </>
  );
}
