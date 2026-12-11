import type { Metadata } from "next";
import verifiedBlog from "@/data/verified-blog.json";
import { BlogDetailView } from "@/components/BlogViews";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = verifiedBlog.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.title,
    description: post.meta_description || post.excerpt,
    openGraph: post.cover_image ? { images: [post.cover_image] } : undefined,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BlogDetailView slug={slug} />;
}
