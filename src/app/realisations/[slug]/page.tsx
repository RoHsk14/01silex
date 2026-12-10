import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { cases, cta, getCase } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return { title: "Réalisation" };
  return { title: item.title, description: item.stake };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();

  const blocks = [
    ["Contexte", item.context],
    ["Enjeu", item.stake],
    ["Ce qui a été fait", item.solution],
    ["Résultat", item.result],
  ] as const;

  return (
    <main id="contenu">
      <Container className="py-14">
        <p className="font-mono text-xs tracking-[0.16em] text-cuivre-encre uppercase">
          <Link href="/realisations" className="hover:underline">
            Réalisations
          </Link>
          {" · "}
          {item.kicker}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-medium tracking-tight md:text-6xl">
          {item.title}
        </h1>
        <dl className="mt-12 max-w-3xl">
          {blocks.map(([label, text]) => (
            <div key={label} className="border-t border-ligne py-6">
              <dt className="font-mono text-xs tracking-[0.14em] text-cuivre-encre uppercase">{label}</dt>
              <dd className="mt-2 text-lg">{text}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-4 flex flex-wrap gap-2">
          {item.stack.map((tool) => (
            <li key={tool} className="border border-ligne px-2 py-1 font-mono text-xs">
              {tool}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          {item.link ? (
            <a
              href={item.link.href}
              className="inline-flex min-h-12 items-center justify-center border border-encre px-5 font-display hover:bg-encre hover:text-papier"
              rel="noreferrer"
              target="_blank"
            >
              {item.link.label}
            </a>
          ) : null}
          <Link
            href={cta.href}
            className="inline-flex min-h-12 items-center justify-center bg-encre px-5 font-display text-papier hover:bg-cuivre-encre"
          >
            {cta.label}
          </Link>
        </div>
      </Container>
    </main>
  );
}
