import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Start a Project",
  description: "Start a new website, AI automation, language dataset or custom software project with Text Tech Ai innovations.",
};

export default function StartProjectPage() {
  return <VerifiedPageView slug="start-a-project" />;
}
