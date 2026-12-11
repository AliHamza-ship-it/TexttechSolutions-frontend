import type { MetadataRoute } from "next";
import verifiedBlog from "@/data/verified-blog.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://texttechsolutions.com").replace(/\/+$/, "");
  const staticPaths = [
    "/",
    "/services/",
    "/services/web-development/",
    "/language-ai/",
    "/industries/",
    "/products/",
    "/products/petroa/",
    "/products/martbook-ledger/",
    "/products/twinly/",
    "/products/extracto/",
    "/products/an1-crm/",
    "/about/",
    "/blog/",
    "/blog/category/ai-automation/",
    "/blog/category/business-optimization/",
    "/blog/category/language-ai-nlp/",
    "/blog/category/websites-software/",
    "/blog/category/case-studies-updates/",
    "/blog/category/sustainability/",
    "/contact/",
    "/start-a-project/",
    "/feedback/",
    "/privacy-policy/",
    "/terms/",
    "/terms/petroa/",
    "/terms/martbook/",
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === "/" || p === "/blog/" ? "weekly" : "monthly",
    priority: p === "/" ? 1 : 0.8,
  }));

  for (const post of verifiedBlog) {
    entries.push({
      url: `${base}/blog/${post.slug}/`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
