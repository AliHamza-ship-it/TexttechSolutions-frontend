import type { Metadata } from "next";
import { BlogIndexView } from "@/components/BlogViews";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Researched guides on AI automation, WhatsApp order bots, website costs in Pakistan, fuel station management and regional Language AI.",
};

export default function BlogPage() {
  return <BlogIndexView activeCategory="all" />;
}
