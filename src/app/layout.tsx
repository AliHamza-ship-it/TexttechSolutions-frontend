import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Manrope, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { PageChrome } from "@/components/PageChrome";
import { LazyGenie } from "@/components/LazyGenie";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", preload: false });
const notoArabic = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap", preload: false });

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

// Runs before first paint: marks the page as JS-enabled and shows the logo veil immediately
// (except on a plain reload of the same page — the veil is only for moving between pages).
const BOOT = `(function(){var r=document.documentElement;r.classList.add('tt-js');try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('tt-rm');return}}catch(e){}var n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'){r.classList.add('tt-reload');return}r.classList.add('tt-first')})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${jetbrains.variable} ${notoArabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body className="elementor-kit-6">
        <Providers>
          <PageChrome />
          <a className="tt-skip" href="#content">
            Skip to content
          </a>
          <Header />
          {children}
          <NewsletterSection />
          <Footer />
          <WhatsAppFloat />
          <LazyGenie />
        </Providers>
      </body>
    </html>
  );
}
