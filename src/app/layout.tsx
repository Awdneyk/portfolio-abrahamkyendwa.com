import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Danfo, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Nav } from "@/components/Nav";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const danfo = Danfo({
  subsets: ["latin"],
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
