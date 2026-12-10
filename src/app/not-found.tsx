import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <main id="contenu">
      <Container className="py-20">
        <p className="font-mono text-xs tracking-[0.16em] text-cuivre-encre uppercase">404</p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight">
          Cette page n’est pas dans le plan.
        </h1>
        <p className="mt-4 max-w-xl text-encre-doux">
          L’adresse ne correspond à aucune offre, réalisation ou note.
        </p>
        <div className="mt-8 flex gap-6">
          <Link href="/" className="font-display underline underline-offset-4">
            Retour à l’accueil
          </Link>
          <Link href="/contact" className="font-display underline underline-offset-4">
            Demander un diagnostic
          </Link>
        </div>
      </Container>
    </main>
  );
}
