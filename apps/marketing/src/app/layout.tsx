import type { Metadata, Viewport } from "next";

import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ALT, META } from "@/content/additions";
import { SITE_URL } from "@/lib/config";

import { fallback } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: META.home.title, template: "%s · Idea District" },
  description: META.home.description,
  openGraph: { siteName: "Idea District", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#191919",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={fallback.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main" className="sr-only z-[60] rounded-full bg-persimmon px-5 py-3 font-bold text-matte focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {ALT.skip}
        </a>
        <Nav />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
