import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore PetroA, MartBook Ledger, AN1 CRM, Twinly, and Extracto — practical software products built by Text Tech Ai innovations.",
};

export default function ProductsPage() {
  return <VerifiedPageView slug="products" />;
}
