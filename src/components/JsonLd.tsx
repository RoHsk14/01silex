import { site, siteUrl } from "@/lib/content";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${site.name} — ${site.descriptor}`,
    email: site.email,
    telephone: "+33622137233",
    url: siteUrl,
    areaServed: [
      { "@type": "City", name: "Villeurbanne" },
      { "@type": "Country", name: "France" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "429 cours Émile Zola",
      postalCode: "69100",
      addressLocality: "Villeurbanne",
      addressCountry: "FR",
    },
    description:
      "Sites, logiciels métier et applications pour les commerces, les artisans et les petites équipes.",
    knowsLanguage: ["fr", "en"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
