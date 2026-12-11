import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "MartBook Ledger — Retail & Grocery POS",
  description: "Grocery POS, inventory and customer khata with double-entry accounting underneath.",
};

export default function MartbookLedgerPage() {
  return <VerifiedPageView slug="products-martbook-ledger" />;
}
