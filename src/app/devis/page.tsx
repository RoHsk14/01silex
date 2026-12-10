import type { Metadata } from "next";
import { QuoteSimulator } from "@/components/QuoteSimulator";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Estimer un devis",
  description:
    "Simulation de prix Silex : page, site, identité, logiciel ou application. Le montant est indicatif, le devis se revoit ensuite.",
};

export default function QuotePage() {
  return (
    <main id="contenu">
      <Container className="py-14">
        <p className="font-display text-sm text-cuivre-encre">Simulation</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-medium tracking-tight md:text-6xl">
          Un ordre de grandeur, avant d’en parler.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-encre-doux">
          Cochez ce que vous voulez. Le total est une estimation, légèrement
          sous les prix de départ publiés par les petits studios. Ensuite on
          en discute, pour commencer ou pour revoir le devis réellement.
        </p>
        <div className="mt-12">
          <QuoteSimulator />
        </div>
      </Container>
    </main>
  );
}
