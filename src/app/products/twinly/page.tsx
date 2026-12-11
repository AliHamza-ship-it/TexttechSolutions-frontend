import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Twinly — Application Writing Assistant",
  description: "Desktop Chrome extension drafting personalised answers from your own CV and profile directly inside supported forms.",
};

export default function TwinlyPage() {
  return <VerifiedPageView slug="products-twinly" />;
}
