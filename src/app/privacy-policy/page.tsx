import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Text Tech Ai innovations websites, products, and client enquiries.",
};

export default function PrivacyPolicyPage() {
  return <VerifiedPageView slug="privacy-policy" />;
}
