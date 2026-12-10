import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site, siteUrl } from "@/lib/content";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["500", "600", "700"],
});

const serif = Atkinson_Hyperlegible({
  subsets: ["latin"],
  variable: "--font-atkinson",
  weight: ["400", "700"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Silex — Ingénierie numérique à Villeurbanne",
    template: "%s — Silex",
  },
  description:
    "Silex conçoit des sites, des logiciels métier et des applications pour les commerces, les artisans et les petites équipes, à Villeurbanne et à distance.",
  openGraph: {
    locale: "fr_FR",
    siteName: site.name,
    title: "Silex — Ingénierie numérique à Villeurbanne",
    description:
      "Sites, logiciels et applications. Devis écrit avant de commencer.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a className="skip font-display" href="#contenu">
          Aller au contenu
        </a>
        <JsonLd />
        <Suspense fallback={null}>
          <SiteHeader />
        </Suspense>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
