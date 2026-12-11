import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Website Development Services & Portfolio",
  description:
    "Business websites, online stores, landing pages and custom web applications designed and built in Karachi by Text Tech Ai innovations.",
};

export default function WebDevelopmentPage() {
  return <VerifiedPageView slug="services-web-development" />;
}
