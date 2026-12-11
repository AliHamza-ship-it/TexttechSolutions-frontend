import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Manrope, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { GenieAssistant } from "@/components/GenieAssistant";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
const notoArabic = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic" });

export const metadata: Metadata = {
  title: {
    default: "Text Tech Ai innovations — Digital Business Solutions, AI & Automation",
    template: "%s | Text Tech Ai innovations",
  },
  description:
    "Text Tech Ai innovations helps businesses grow, scale and digitize through websites, AI-powered automation, language technologies for Sindhi, Urdu, Punjabi, Saraiki and Dhatki, and custom software.",
  icons: {
    icon: "/images/tts-site-icon-150x150.png",
    apple: "/images/tts-site-icon-300x300.png",
  },
  openGraph: {
    type: "website",
    title: "Text Tech Ai innovations — Digital Business Solutions, AI & Automation",
    description:
      "Helping businesses grow, scale and digitize with practical websites, AI automation, Language AI and software products.",
    images: ["/images/text-tech-ai-innovations-social-card.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${jetbrains.variable} ${notoArabic.variable}`}
    >
      <body className="elementor-kit-6">
        <Providers>
          <a className="tt-skip" href="#content">
            Skip to content
          </a>
          <Header />
          {children}
          <NewsletterSection />
          <Footer />
          <WhatsAppFloat />
          <GenieAssistant />
        </Providers>
      </body>
    </html>
  );
}
