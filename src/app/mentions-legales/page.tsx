import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, contact et hébergement du site Silex.",
};

export default function MentionsPage() {
  return (
    <main id="contenu">
      <Container className="max-w-3xl py-14">
        <h1 className="font-display text-4xl font-medium tracking-tight">Mentions légales</h1>
        <div className="mt-8 space-y-6 text-lg">
          <section>
            <h2 className="font-display text-2xl font-medium">Éditeur</h2>
            <p className="mt-2">
              {site.legalName}, {site.address}. Activité d’accompagnement en cours
              de structuration. Le numéro SIRET sera ajouté ici dès son
              attribution.
            </p>
            <p className="mt-2">
              Contact : <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>
              {" · "}
              <a className="underline" href={site.phoneHref}>{site.phone}</a>
            </p>
            <p className="mt-2">Directeur de la publication : {site.legalName}.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-medium">Hébergement</h2>
            <p className="mt-2">
              L’hébergeur sera indiqué ici au moment du déploiement (nom,
              adresse, téléphone). Le site est prévu pour un hébergement du
              type Vercel, Netlify ou un hébergeur français.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-medium">Prestations</h2>
            <p className="mt-2">
              Les missions font l’objet d’un devis écrit. Ce site ne vend pas
              de forfait en ligne et n’encaisse aucun paiement.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-medium">Propriété</h2>
            <p className="mt-2">
              Les textes de ce site sont rédigés pour {site.legalName}. Les
              réalisations citées renvoient vers leurs dépôts ou pages
              publiques lorsque ceux-ci existent.
            </p>
          </section>
        </div>
      </Container>
    </main>
  );
}
