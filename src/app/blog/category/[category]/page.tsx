import type { Metadata } from "next";
import { BlogIndexView } from "@/components/BlogViews";

export const metadata: Metadata = {
  title: "Blog Category",
  description: "Filtered articles from Text Tech Ai innovations.",
};

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return <BlogIndexView activeCategory={category} />;
}
