import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Container } from "@/components/Container";
import { cases } from "@/lib/content";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "BoutiK, Miab Tela et la plateforme d’objets perdus : trois réalisations de parcours, décrites comme telles.",
};

export default function RealisationsPage() {
  return (
    <main id="contenu">
      <Container className="py-14">
        <p className="font-mono text-xs tracking-[0.16em] text-cuivre-encre uppercase">Réalisations</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-medium tracking-tight md:text-6xl">
          Ce qui a déjà été livré.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-encre-doux">
          Une caisse, un outil d’atelier, une plateforme de dossiers. Chaque
          fiche décrit le contexte, ce qui a été fait, et le résultat
          observable. Les prochaines missions s’ajoutent avec l’accord des
          structures.
        </p>
        <ul className="mt-12 space-y-6">
          {cases.map((item) => (
            <li key={item.slug} className="border border-ligne bg-papier p-6 md:p-8">
              <p className="font-mono text-xs tracking-[0.14em] text-cuivre-encre uppercase">
                {item.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight">
                <Link href={`/realisations/${item.slug}`} className="hover:underline">
                  {item.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-2xl text-encre-doux">{item.context}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.stack.map((tool) => (
                  <li key={tool} className="border border-ligne px-2 py-1 font-mono text-xs">
                    {tool}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
      <CtaBand title="Votre situation ressemble à l’un de ces flux ? On peut la regarder." />
    </main>
  );
}
