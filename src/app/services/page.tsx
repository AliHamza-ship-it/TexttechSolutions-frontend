import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Digital Business Solutions, AI & Business Automation, Language AI & NLP, and Custom Software by Text Tech Ai innovations.",
};

export default function ServicesPage() {
  return <VerifiedPageView slug="services" />;
}
