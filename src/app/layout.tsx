import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://orynta.store"),
  title: {
    default: "Orynta | AI-Powered Websites, SaaS & Automation",
    template: "%s | Orynta",
  },
  description:
    "Orynta builds premium AI-powered websites, SaaS platforms, and automation systems that help ambitious businesses grow faster.",
  keywords: [
    "Orynta",
    "AI agency",
    "AI websites",
    "web development",
    "SaaS development",
    "business automation",
    "orynta.store",
  ],
  openGraph: {
    title: "Orynta | AI-Powered Websites That Grow Your Business",
    description:
      "Premium AI agency for websites, SaaS dashboards, automation, and conversion-focused digital experiences.",
    url: "https://orynta.store",
    siteName: "Orynta",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Orynta | AI-Powered Websites That Grow Your Business",
    description:
      "Launch premium AI products, websites, and automations with Orynta.",
  },
  alternates: {
    canonical: "https://orynta.store",
  },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
