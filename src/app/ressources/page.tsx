import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { articles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ressources",
  description:
    "Notes pour reconnaître un empilement d’outils, et pour savoir ce qu’un diagnostic regarde.",
};

export default function RessourcesPage() {
  return (
    <main id="contenu">
      <Container className="py-14">
        <p className="font-mono text-xs tracking-[0.16em] text-cuivre-encre uppercase">Ressources</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-medium tracking-tight md:text-6xl">
          Deux notes pour préparer l’échange.
        </h1>
        <ul className="mt-12 border-b border-ligne">
          {articles.map((article) => (
            <li key={article.slug} className="border-t border-ligne py-8">
              <time className="font-mono text-xs tracking-[0.14em] text-cuivre-encre" dateTime={article.date}>
                {new Date(article.date).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight">
                <Link href={`/ressources/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl text-encre-doux">{article.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
