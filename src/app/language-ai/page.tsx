import type { Metadata } from "next";
import { VerifiedPageView } from "@/components/VerifiedPageView";

export const metadata: Metadata = {
  title: "Language AI & NLP Research",
  description:
    "Corpora, data annotation, tokenizers, language models and benchmarking for Sindhi, Urdu, Punjabi, Saraiki and Dhatki.",
};

export default function LanguageAiPage() {
  return <VerifiedPageView slug="language-ai" />;
}
