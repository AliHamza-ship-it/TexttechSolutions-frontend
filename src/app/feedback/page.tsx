import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Client Feedback",
  description: "Share your honest feedback about working with Text Tech Ai innovations.",
};

export default function FeedbackPage() {
  return <VerifiedPageView slug="feedback" />;
}
