import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import { constructMetadata } from "@/lib/seo";
import "./globals.css";
import AnnouncementBanner from "@/components/layout/AnnouncementBanner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ScrollToTop from "@/components/shared/ScrollToTop";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// Reuses the shared metadata helper (instead of a hand-rolled object) so the
// root layout also gets metadataBase, canonical URL, keywords, and OG/Twitter
// tags — this is what was missing and caused Next's metadataBase build
// warning + the OG image resolving to a relative/localhost URL.
export const metadata: Metadata = constructMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AnnouncementBanner />
        <Navbar />
        <Breadcrumbs />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
