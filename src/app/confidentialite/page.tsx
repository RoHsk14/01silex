import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Données collectées par le site Silex, cookies et droits.",
};

export default function PrivacyPage() {
  return (
    <main id="contenu">
      <Container className="max-w-3xl py-14">
        <h1 className="font-display text-4xl font-medium tracking-tight">
          Politique de confidentialité
        </h1>
        <div className="mt-8 space-y-6 text-lg">
          <p>
            Responsable : {site.legalName}, {site.email}.
          </p>
          <section>
            <h2 className="font-display text-2xl font-medium">Contact et simulation</h2>
            <p className="mt-2">
              Le formulaire de contact envoie à l’agence le nom, la structure,
              l’e-mail, le téléphone, le besoin, le message, et l’estimation
              simulée quand elle est jointe.
            </p>
            <p className="mt-2">
              Dans le simulateur, l’e-mail et le détail de l’estimation sont
              transmis seulement si la case de recontact est cochée. Cela sert
              à répondre, ou à relancer la personne si elle ne donne pas suite.
            </p>
            <p className="mt-2">
              L’envoi passe par Web3Forms. Le message arrive à
              rodriguehessou14@gmail.com, la boîte qui suit les demandes.
              L’adresse publique du site reste {site.email}. Le message est
              conservé le temps de l’échange et d’un éventuel devis.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-medium">Cookies et mesure</h2>
            <p className="mt-2">
              Aucun traceur publicitaire et aucun outil de statistiques n’est
              installé. Un bandeau cookies sera ajouté seulement si une mesure
              d’audience non essentielle est branchée plus tard.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-medium">Vos droits</h2>
            <p className="mt-2">
              Vous pouvez demander l’accès, la rectification ou l’effacement
              des e-mails échangés, ainsi que la limitation du traitement, en
              écrivant à {site.email}. Vous pouvez aussi saisir la CNIL.
            </p>
          </section>
        </div>
      </Container>
    </main>
  );
}
