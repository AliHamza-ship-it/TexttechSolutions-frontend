import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Text Tech Ai innovations — Digital Business Solutions, AI & Automation",
  description:
    "Helping businesses grow, scale and digitize through websites, AI-powered automation, regional language technologies and custom software.",
};

export default function HomePage() {
  return <VerifiedPageView slug="home" />;
}
