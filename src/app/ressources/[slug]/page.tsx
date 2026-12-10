import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { articles, cta, getArticle } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Ressource" };
  return { title: article.title, description: article.description };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <main id="contenu">
      <Container className="py-14">
        <p className="font-mono text-xs tracking-[0.16em] text-cuivre-encre uppercase">
          <Link href="/ressources" className="hover:underline">
            Ressources
          </Link>
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-medium tracking-tight md:text-5xl">
          {article.title}
        </h1>
        <time className="mt-4 block font-mono text-xs text-encre-doux" dateTime={article.date}>
          {new Date(article.date).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>
        <article className="mt-10 max-w-2xl space-y-5 text-lg">
          {article.blocks.map((block, index) => {
            if (block.type === "h2") {
              return (
                <h2 key={index} className="pt-4 font-display text-2xl font-medium tracking-tight">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "ul") {
              return (
                <ul key={index} className="list-disc space-y-2 pl-5 text-encre-doux">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={index} className="text-encre">
                {block.text}
              </p>
            );
          })}
        </article>
        <Link
          href={cta.href}
          className="mt-12 inline-flex min-h-12 items-center bg-encre px-5 font-display text-papier hover:bg-cuivre-encre"
        >
          {cta.label}
        </Link>
      </Container>
    </main>
  );
}
