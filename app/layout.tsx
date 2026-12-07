import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import IntroReveal from "@/components/IntroReveal";
import { FloatingWhatsApp } from "@/components/WhatsAppButton";
import { site } from "@/lib/site";
import "./globals.css";

// Geometric sans, close to the thin lettering around the lion seal.
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
// Only for the word "Poise" in the logo lockup.
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: "600" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Sneakers, loafers & sandals in Kenya`,
    template: `%s | ${site.name}`,
  },
  description: `Shop sneakers, loafers and sandals online at ${site.name}. Order in minutes, pay with M-Pesa, delivery across Kenya.`,
  openGraph: { siteName: site.name, type: "website", locale: "en_KE" },
  // The github.io demo must not get indexed and compete with the real domain later.
  ...(process.env.GITHUB_PAGES === "true" && { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${jost.variable} ${cormorant.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col font-sans">
        {/* Runs before first paint: the intro plays once per browser session. */}
        <script dangerouslySetInnerHTML={{ __html: `try{sessionStorage.getItem("poise-intro")?document.documentElement.classList.add("no-intro"):sessionStorage.setItem("poise-intro","1")}catch(e){}` }} />
        <IntroReveal />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
