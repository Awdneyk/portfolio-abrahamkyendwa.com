import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Nav } from "@/components/Nav";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Self-hosted Google Fonts (latin subset, OFL). Fetching them from Google at
// build time broke Vercel builds when Google served extensionless font URLs.

const archivo = localFont({
  src: "../fonts/archivo-latin-var.woff2",
  weight: "400 700",
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-latin-400.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-mono-latin-500.woff2", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

const anton = localFont({
  src: "../fonts/anton-latin-400.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const danfo = localFont({
  src: "../fonts/danfo-latin-400.woff2",
  weight: "400",
  variable: "--font-danfo",
  display: "swap",
});

const description =
  "Electrical & Electronic Engineering student at the University of Nairobi. I build circuits, embedded systems & algorithms.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abraham Kyendwa — Work",
    template: "Abraham Kyendwa — %s",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Abraham Kyendwa",
    title: "Abraham Kyendwa",
    description,
    url: "/",
    locale: "en_KE",
  },
  twitter: {
    card: "summary",
    title: "Abraham Kyendwa",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0E0E0C",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${plexMono.variable} ${anton.variable} ${danfo.variable}`}
    >
      <body className="min-h-dvh">
        <Nav />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
