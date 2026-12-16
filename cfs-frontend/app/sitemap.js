import { SITE_URL } from "@/utils/seo";
import { mergeJobListings, toJobSlug } from "@/utils/careersCatalog";

const STATIC_ROUTES = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact-us", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/financial-solutions", changeFrequency: "weekly", priority: 0.9 },
  { path: "/technical-services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/business-support", changeFrequency: "weekly", priority: 0.9 },
  { path: "/industries", changeFrequency: "monthly", priority: 0.8 },
  { path: "/insight", changeFrequency: "weekly", priority: 0.75 },
  { path: "/blog", changeFrequency: "daily", priority: 0.85 },
  { path: "/industry-update", changeFrequency: "weekly", priority: 0.75 },
  { path: "/careers", changeFrequency: "weekly", priority: 0.8 },
  { path: "/brochure", changeFrequency: "monthly", priority: 0.6 },
  { path: "/services/personal-loan", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/business-loan", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/home-loan", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/property-loan", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/vehicle-loan", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/used-car-loan", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/web-development", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/application-development", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/game-development", changeFrequency: "monthly", priority: 0.75 },
  { path: "/services/digital-marketing", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/seo", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/customer-support-outsourcing", changeFrequency: "weekly", priority: 0.85 },
  { path: "/services/Backend-and-Administrative-Support", changeFrequency: "weekly", priority: 0.8 },
  { path: "/services/CRM-Management-and-Reporting", changeFrequency: "weekly", priority: 0.8 },
  { path: "/services/Telecalling-and-Outreach-Support", changeFrequency: "weekly", priority: 0.8 },
  { path: "/services/bulk-hiring-services", changeFrequency: "weekly", priority: 0.8 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-conditions", changeFrequency: "yearly", priority: 0.3 },
  { path: "/cookies-policy", changeFrequency: "yearly", priority: 0.3 },
];

async function fetchJsonSafe(url) {
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function sitemap() {
  const apiBase =
    process.env.NEXT_PUBLIC_API_URL || "https://cfs-backend-4a33.onrender.com/api";
  const now = new Date();

  const entries = STATIC_ROUTES.map((route) => ({
    url: route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const [blogsData, updatesData, jobsData] = await Promise.all([
    fetchJsonSafe(`${apiBase}/blogs`),
    fetchJsonSafe(`${apiBase}/industry-updates`),
    fetchJsonSafe(`${apiBase}/jobs`),
  ]);

  if (blogsData?.success && Array.isArray(blogsData.data)) {
    for (const post of blogsData.data) {
      if (post?.slug) {
        entries.push({
          url: `${SITE_URL}/blog/${post.slug}`,
          lastModified: post.updatedAt ? new Date(post.updatedAt) : now,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }
  }

  if (updatesData?.success && Array.isArray(updatesData.data)) {
    for (const item of updatesData.data) {
      if (item?._id) {
        entries.push({
          url: `${SITE_URL}/industry-update/${item._id}`,
          lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
          changeFrequency: "weekly",
          priority: 0.65,
        });
      }
    }
  }

  const allJobs = mergeJobListings(
    jobsData?.success && Array.isArray(jobsData.data) ? jobsData.data : []
  );
  for (const job of allJobs) {
    if (job?.title) {
      const slug = toJobSlug(job.title);
      entries.push({
        url: `${SITE_URL}/careers/${slug}`,
        lastModified: job.updatedAt ? new Date(job.updatedAt) : now,
        changeFrequency: "weekly",
        priority: 0.65,
      });
    }
  }

  return entries;
}
