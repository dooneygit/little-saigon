import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import CallBar from "./components/CallBar";
import StructuredData from "./components/StructuredData";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://littlesaigonnails.com"),
  title: "Little Saigon Nails & Spa | Hamilton’s Top Nail Salon",
  description:
    "Experience premium nail care and spa services in Hamilton at Little Saigon Nails & Spa. Clean, modern, family-friendly nail salon for manicures, pedicures, waxing, and nail art.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Little Saigon Nails & Spa | Hamilton’s Top Nail Salon",
    description:
      "Family-owned nail spa in Hamilton offering expert manicures, pedicures, nail art, waxing, and deluxe treatments.",
    url: "https://littlesaigonnails.com",
    siteName: "Little Saigon Nails & Spa",
    images: [
      {
        url: "https://littlesaigonnails.com/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Little Saigon Nails & Spa storefront",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Little Saigon Nails & Spa | Hamilton Nail Salon",
    description:
      "Relax and refresh at Hamilton’s top family-owned nail salon with premium spa services.",
    images: ["https://littlesaigonnails.com/og-home.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body
        className="overflow-x-hidden pb-[4.75rem] antialiased sm:pb-0"
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">
          {children}
        </main>
        <SiteFooter />
        <CallBar />
        <StructuredData />
        <Analytics />
      </body>
    </html>
  );
}
