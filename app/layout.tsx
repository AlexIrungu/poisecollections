import type { Metadata } from "next";
import { Jost } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { FloatingWhatsApp } from "@/components/WhatsAppButton";
import { site } from "@/lib/site";
import "./globals.css";

// Geometric sans, close to the thin lettering around the lion seal.
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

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
    <html lang="en" data-scroll-behavior="smooth" className={`${jost.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
