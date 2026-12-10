import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Container } from "@/components/Container";
import { faq, steps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Méthode",
  description:
    "Découverte, proposition écrite, réalisation par jalons, puis reprise avec l’équipe. Devis avant démarrage.",
};

export default function MethodePage() {
  return (
    <main id="contenu">
      <Container className="py-14">
        <p className="font-mono text-xs tracking-[0.16em] text-cuivre-encre uppercase">Méthode</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-medium tracking-tight md:text-6xl">
          D’abord le flux, ensuite l’outil.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-encre-doux">
          On collabore par e-mail, visio et documents partagés. Vous gardez les
          accès. Le prix, l’acompte et les échéances sont dans le devis, et
          aucun paiement ne passe par ce site.
        </p>
        <ol className="mt-14 border-l-2 border-cuivre">
          {steps.map((step, index) => (
            <li key={step.title} className="relative pb-12 pl-8 last:pb-0">
              <span className="absolute top-1 -left-[7px] size-3 bg-cuivre" aria-hidden />
              <p className="font-mono text-xs tracking-[0.14em] text-cuivre-encre uppercase">
                Étape {index + 1} · {step.duration}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium">{step.title}</h2>
              <p className="mt-3 max-w-2xl text-encre-doux">{step.text}</p>
            </li>
          ))}
        </ol>

        <section className="mt-16" aria-labelledby="questions">
          <h2 id="questions" className="font-display text-3xl font-medium tracking-tight">
            Questions fréquentes
          </h2>
          <div className="mt-6 border-b border-ligne">
            {faq.map((item) => (
              <details key={item.q} className="border-t border-ligne py-4">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-display text-xl">
                  {item.q}
                  <span aria-hidden className="font-mono text-cuivre-encre">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-3 text-encre-doux">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </Container>
      <CtaBand />
    </main>
  );
}
