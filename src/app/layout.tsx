import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { DEFAULT_SITE_CONTENT, SITE_URL } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${DEFAULT_SITE_CONTENT.brand.companyName} | ${DEFAULT_SITE_CONTENT.brand.tagline}`,
    template: `%s | ${DEFAULT_SITE_CONTENT.brand.companyName}`,
  },
  description: DEFAULT_SITE_CONTENT.brand.metaDescription,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: DEFAULT_SITE_CONTENT.brand.companyName,
    title: `${DEFAULT_SITE_CONTENT.brand.companyName} | ${DEFAULT_SITE_CONTENT.brand.tagline}`,
    description: DEFAULT_SITE_CONTENT.brand.metaDescription,
    images: [
      {
        url: "/images/hero-corporate.jpg",
        width: 1200,
        height: 630,
        alt: DEFAULT_SITE_CONTENT.brand.companyName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_SITE_CONTENT.brand.companyName,
    description: DEFAULT_SITE_CONTENT.brand.metaDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-white text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
