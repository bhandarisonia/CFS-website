import CareerSearchPage from "@/page/SearchResult/CareerSearch/CareerSearchPage";
import { buildMetadata } from "@/utils/seo";
import React from "react";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug || "").trim();
  return buildMetadata({
    title: decoded ? `Career Search: ${decoded}` : "Career Search",
    description:
      "Search open jobs and internship opportunities at Crossover Fintech Support in Noida.",
    path: decoded ? `/career-search/${encodeURIComponent(decoded)}` : "/careers",
    noindex: true,
  });
}

const page = async ({ params }) => {
  const { slug } = await params;
  return (
    <div>
      <CareerSearchPage slug={slug} />
    </div>
  );
};
export default page;
