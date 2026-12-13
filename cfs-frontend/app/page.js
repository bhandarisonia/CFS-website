import HomePage from "@/page/HomePage/HomePage";
import JsonLd from "@/components/Common/JsonLd";
import { buildMetadata, buildWebSiteSchema } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Crossover Fintech Support | Finance, IT & Business Services",
  absoluteTitle: true,
  description:
    "Explore financial solutions, IT services, website development and business support from Crossover Fintech Support in Noida. Contact our team today.",
  path: "/",
  keywords: [
    "Financial Services in Noida",
    "IT Services Company in Noida",
    "Business Support Services",
    "Digital Solutions in Noida",
    "Crossover Fintech Support",
  ],
});

async function getInitialBlogs() {
  const apiBase =
    process.env.NEXT_PUBLIC_API_URL || "https://cfs-backend-4a33.onrender.com/api";
  try {
    const res = await fetch(`${apiBase}/blogs?limit=4`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data?.success && Array.isArray(data.data) ? data.data.slice(0, 4) : [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const initialBlogs = await getInitialBlogs();

  return (
    <main suppressHydrationWarning={true}>
      <JsonLd data={buildWebSiteSchema()} />
      <HomePage initialBlogs={initialBlogs} />
    </main>
  );
}
