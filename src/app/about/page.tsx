import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "About",
  description: "Founded by Aakash Kumar Missrani in Karachi, Pakistan — Text Tech Ai innovations builds websites, automation, language technology and software.",
};

export default function AboutPage() {
  return <VerifiedPageView slug="about" />;
}
