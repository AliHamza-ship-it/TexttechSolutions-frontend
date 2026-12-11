import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "AN1 CRM — Customer and Sales Management",
  description: "Manage leads, sales opportunities, customer interactions and follow-ups in one organized workspace.",
};

export default function An1CrmPage() {
  return <VerifiedPageView slug="products-an1-crm" />;
}
