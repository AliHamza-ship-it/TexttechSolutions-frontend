import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Extracto — The Leads Expert",
  description: "Chrome extension for extracting business information from Google Maps listings and exporting it to CSV files.",
};

export default function ExtractoPage() {
  return <VerifiedPageView slug="products-extracto" />;
}
