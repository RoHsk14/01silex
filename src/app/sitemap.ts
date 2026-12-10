import type { MetadataRoute } from "next";
import { articles, cases, services, siteUrl } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    "/methode",
    "/realisations",
    "/a-propos",
    "/devis",
    "/contact",
    "/ressources",
    "/mentions-legales",
    "/confidentialite",
    ...services.map((item) => `/services/${item.slug}`),
    ...cases.map((item) => `/realisations/${item.slug}`),
    ...articles.map((item) => `/ressources/${item.slug}`),
  ];

  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date("2026-12-10"),
  }));
}
