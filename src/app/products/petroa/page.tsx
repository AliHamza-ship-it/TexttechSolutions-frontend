import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "PetroA — Petrol Station Management Software",
  description: "Fuel station operations software for sales, stock, shift meter readings, customer credit and expenses — with a live browser demo.",
};

export default function PetroaPage() {
  return <VerifiedPageView slug="products-petroa" />;
}
