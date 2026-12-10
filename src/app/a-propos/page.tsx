import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { engagements, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "L’agence",
  description:
    "Silex, ingénierie numérique à Villeurbanne : sites, logiciels métier et applications. Estimation en ligne, devis revu ensuite.",
};

export default function AboutPage() {
  return (
    <main id="contenu">
      <Container className="py-14">
        <p className="font-display text-sm text-cuivre-encre">L’agence</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-medium tracking-tight md:text-6xl">
          Silex coupe le superflu et livre l’outil.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-encre-doux">
          Une agence à {site.city}. On conçoit le site, le logiciel ou
          l’application, on le met en ligne, et on forme les personnes qui
          s’en servent. Le périmètre est écrit avant le premier jour de
          travail.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 text-lg">
            <p>
              Trois métiers : un site avec réservation, un logiciel qui
              remplace le carnet et les tableurs, une plateforme ou une
              application quand plusieurs personnes travaillent sur le même
              dossier.
            </p>
            <p>
              La méthode tient en cinq temps visibles : l’échange, le devis,
              la maquette, la construction, la mise en ligne et la formation.
              Deux séries de modifications sont comprises dans le prix de la
              maquette. Ensuite, chaque changement est chiffré.
            </p>
            <p>
              Zone : {site.city}, et à distance dès qu’un interlocuteur et les
              accès sont là. Le statut et le SIRET figureront aux mentions
              légales dès qu’ils sont prêts.
            </p>
          </div>
          <ul className="border border-ligne bg-papier">
            {engagements.map((item) => (
              <li key={item.title} className="border-b border-ligne p-5 last:border-b-0">
                <p className="font-display text-lg font-medium">{item.title}</p>
                <p className="mt-1 text-sm text-encre-doux">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-12 flex flex-col gap-3 border-t border-ligne pt-6 sm:flex-row sm:gap-8">
          <li>
            <a className="underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          <li>
            <a className="underline" href={site.phoneHref}>
              {site.phone}
            </a>
          </li>
          <li>{site.city}</li>
          <li>
            <Link className="underline" href="/contact">
              Demander un devis
            </Link>
          </li>
        </ul>
      </Container>
    </main>
  );
}
