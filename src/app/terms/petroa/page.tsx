import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "PetroA Terms of Service",
  description: "Terms of Service and operational guidelines for PetroA petrol station software.",
};

export default function PetroaTermsPage() {
  return <VerifiedPageView slug="terms-petroa" />;
}
