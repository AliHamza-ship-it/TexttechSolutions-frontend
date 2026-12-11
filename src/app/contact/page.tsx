import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Text Tech Ai innovations by WhatsApp (+92 305 3492108), email (admin@texttechsolutions.com), or enquiry form.",
};

export default function ContactPage() {
  return <VerifiedPageView slug="contact" />;
}
