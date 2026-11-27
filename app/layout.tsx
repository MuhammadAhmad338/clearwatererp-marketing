import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_URL } from "@/lib/site";

// Self-hosted (latin subset, variable weight), same file as the app.
const googleSansFlex = localFont({
  src: "./fonts/GoogleSansFlex-latin.woff2",
  weight: "100 1000",
  style: "normal",
  display: "swap",
  variable: "--font-google-sans-flex",
});

const description =
  "Inventory, sales, purchasing and finance in one simple online ERP for traders, distributors and manufacturers.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ClearwaterERP — Run your whole business from one place", template: "%s · ClearwaterERP" },
  description,
  openGraph: {
    type: "website",
    siteName: "ClearwaterERP",
    title: "ClearwaterERP",
    description,
    images: [{ url: "/logo.png", width: 256, height: 256, alt: "ClearwaterERP" }],
  },
  twitter: { card: "summary", title: "ClearwaterERP", description },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${googleSansFlex.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:shadow"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
