import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Container } from "@/components/Container";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Diagnostic, outils métier, automatisation, site, applications de terrain et bases de sécurité pour les petites structures.",
};

export default function ServicesPage() {
  return (
    <main id="contenu">
      <Container className="py-14">
        <p className="font-mono text-xs tracking-[0.16em] text-cuivre-encre uppercase">Offres</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-medium tracking-tight md:text-6xl">
          Six façons d’entrer, un seul point de départ.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-encre-doux">
          Le diagnostic vient en premier quand le périmètre n’est pas encore
          clair. Les autres offres s’enchaînent une fois l’ordre des travaux écrit.
        </p>
        <ul className="mt-12 border-b border-ligne">
          {services.map((service) => (
            <li key={service.slug} className="border-t border-ligne py-8">
              <div className="grid gap-4 md:grid-cols-[1fr_11rem] md:gap-10">
                <div>
                  <h2 className="font-display text-3xl font-medium tracking-tight">
                    <Link href={`/services/${service.slug}`} className="hover:underline">
                      {service.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-2xl text-encre-doux">{service.audience}</p>
                </div>
                <p className="font-mono text-sm text-cuivre-encre">
                  {service.price}
                  <span className="mt-1 block text-encre-doux">{service.duration}</span>
                </p>
              </div>
              <Link
                href={`/services/${service.slug}`}
                className="mt-4 inline-flex font-display text-sm underline underline-offset-4"
              >
                Livrables et prérequis
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <CtaBand title="Dites ce qui bloque. On verra si un diagnostic est le bon premier pas." />
    </main>
  );
}
