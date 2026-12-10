import Link from "next/link";
import { cta, site } from "@/lib/content";
import { Container } from "./Container";

export function CtaBand({
  title = "Un échange de 30 à 60 minutes pour voir si le sujet est le bon.",
}: {
  title?: string;
}) {
  return (
    <section className="border-t border-ligne bg-encre text-papier" aria-labelledby="bandeau-cta">
      <Container className="flex flex-col gap-6 py-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h2 id="bandeau-cta" className="font-display text-3xl leading-tight font-medium tracking-tight md:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-ligne">
            Réponse {site.responseTime}. Le premier échange sert à qualifier le sujet.
          </p>
        </div>
        <Link
          href={cta.href}
          className="inline-flex min-h-11 items-center justify-center bg-papier px-5 py-3 font-display text-encre transition-colors duration-200 hover:bg-cuivre-encre hover:text-papier"
        >
          {cta.label}
        </Link>
      </Container>
    </section>
  );
}
