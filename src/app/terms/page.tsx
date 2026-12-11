import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use governing Text Tech Ai innovations websites and digital services.",
};

export default function TermsPage() {
  return <VerifiedPageView slug="terms" />;
}
