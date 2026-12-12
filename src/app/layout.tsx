import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bodoni-moda/wght.css";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { brand } from "@/config";
import { Smooth } from "@/components/site/Smooth";
import { Cursor } from "@/components/site/Cursor";
import { Curtain } from "@/components/site/Curtain";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: {
    default: brand.seo.title,
    template: `%s — ${brand.name}`,
  },
  description: brand.seo.description,
  applicationName: brand.name,
  authors: [{ name: brand.name }],
  creator: brand.name,
  keywords: [
    "SusAim",
    "digital experience design",
    "SellAuth theme designer",
    "storefront design",
    "website design",
    "interactive experience",
  ],
  openGraph: {
    title: brand.seo.title,
    description: brand.seo.description,
    siteName: brand.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: brand.seo.title,
    description: brand.seo.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#top">
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <Smooth />
        <Cursor />
        <Curtain />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
