import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Practical websites, automation and operational software across professional services, retail, real estate, healthcare, education, fuel stations, hospitality and AI teams.",
};

export default function IndustriesPage() {
  return <VerifiedPageView slug="industries" />;
}
