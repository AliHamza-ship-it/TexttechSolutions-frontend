import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "MartBook Ledger Terms of Service",
  description: "Terms of Service governing MartBook Ledger grocery POS and accounting software.",
};

export default function MartbookTermsPage() {
  return <VerifiedPageView slug="terms-martbook" />;
}
