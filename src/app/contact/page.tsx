import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Écrire à Silex à Villeurbanne. Réponse sous 24 h, sur place ou à distance.",
};

export default function ContactPage() {
  return (
    <main id="contenu">
      <Container className="grid gap-12 py-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-cuivre-encre uppercase">Contact</p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-medium tracking-tight md:text-5xl">
            Décrire le blocage suffit pour commencer.
          </h1>
          <p className="mt-5 text-encre-doux">
            Réponse {site.responseTime}. Le formulaire envoie le message à
            l’agence, avec l’estimation simulée quand vous en venez.
          </p>
          <dl className="mt-8 space-y-4">
            <div>
              <dt className="font-mono text-xs tracking-[0.14em] text-cuivre-encre uppercase">E-mail</dt>
              <dd>
                <a className="underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-[0.14em] text-cuivre-encre uppercase">Téléphone</dt>
              <dd>
                <a className="underline" href={site.phoneHref}>
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-[0.14em] text-cuivre-encre uppercase">Lieu</dt>
              <dd>
                {site.address}
                <span className="mt-1 block text-encre-doux">{site.hours}</span>
              </dd>
            </div>
          </dl>
        </div>
        <Suspense fallback={null}>
          <ContactForm />
        </Suspense>
      </Container>
    </main>
  );
}
