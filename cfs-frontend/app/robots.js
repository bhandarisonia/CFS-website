import { SITE_URL } from "@/utils/seo";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/login/", "/career-search/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
