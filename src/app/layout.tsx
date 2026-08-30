import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://freeinvoice.fun";

export const viewport: Viewport = {
  themeColor: "#4f46e5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Free Invoice Generator — Create & Download PDF Invoices Online",
    template: "%s | Free Invoice Generator",
  },
  description:
    "Create professional invoices online for free. No signup required. Add items, calculate tax, choose from multiple templates, and download a high-quality PDF instantly. 100% free, no login needed.",

  keywords: [
    "free invoice generator",
    "invoice maker online",
    "create invoice PDF",
    "no signup invoice",
    "invoice template free",
    "online invoice creator",
    "PDF invoice download",
    "free billing software",
    "invoice generator no login",
    "professional invoice maker",
  ],

  alternates: {
    canonical: BASE_URL,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Free Invoice Generator",
    title: "Free Invoice Generator — Create & Download PDF Invoices Online",
    description:
      "Create professional invoices for free — no signup, no login. Choose a template, add items, calculate tax, and download a PDF instantly.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Free Invoice Generator — Create & Download PDF Invoices",
    description:
      "Create professional invoices for free — no signup, no login. Download high-quality PDFs instantly.",
  },

  applicationName: "Free Invoice Generator",
  category: "Business",
  creator: "Free Invoice",
  publisher: "Free Invoice",
  verification: {
    google: "17d9078b7b122918",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="google-adsense-account" content="ca-pub-5916787236868457" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5916787236868457"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="flex min-h-full flex-col bg-slate-50 font-sans text-slate-900">
        <JsonLd />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
