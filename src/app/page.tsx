import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Container } from "@/components/Container";
import { Schematic } from "@/components/Schematic";
import { audiences, benefits, cases, cta, engagements, services, steps } from "@/lib/content";

export default function HomePage() {
  return (
    <main id="contenu">
      <Container className="grid items-end gap-12 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div>
          <p className="font-display text-sm text-cuivre-encre">
            Sites, logiciels, applications
          </p>
          <h1 className="mt-4 max-w-xl font-display text-[2.7rem] leading-[1.02] font-medium tracking-[-0.03em] text-balance md:text-6xl">
            Les outils qui font tourner l’activité.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-encre-doux">
            Silex conçoit des sites, des logiciels métier et des applications
            pour les commerces, les artisans et les petites équipes. À Villeurbanne, et
            à distance. Le devis est écrit avant de commencer.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={cta.href}
              className="inline-flex min-h-12 items-center justify-center bg-encre px-5 font-display text-papier transition-colors duration-200 hover:bg-cuivre-encre"
            >
              {cta.label}
            </Link>
            <Link href="/services" className="inline-flex min-h-12 items-center font-display underline decoration-ligne underline-offset-4 hover:decoration-cuivre">
              Voir les offres
            </Link>
          </div>
          <p className="mt-4 text-sm text-encre-doux">
            Réponse sous 24 h. Devis écrit sous 48 h.
          </p>
        </div>
        <Schematic />
      </Container>

      <section aria-labelledby="benefices" className="border-y border-ligne">
        <Container className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <h2 id="benefices" className="sr-only">
            Ce que le travail change
          </h2>
          {benefits.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-lg font-medium">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-encre-doux">{item.text}</p>
            </div>
          ))}
        </Container>
      </section>

      <section aria-labelledby="offres" className="py-16">
        <Container>
          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 id="offres" className="font-display text-3xl font-medium tracking-tight md:text-4xl">
              Ce que l’agence prend en charge
            </h2>
            <Link href="/services" className="shrink-0 font-display text-sm underline underline-offset-4">
              Toutes les offres
            </Link>
          </div>
          <ul className="border-b border-ligne">
            {services.map((service) => (
              <li key={service.slug} className="border-t border-ligne">
                <Link
                  href={`/services/${service.slug}`}
                  className="grid gap-2 py-6 md:grid-cols-[1fr_auto] md:items-baseline md:gap-8"
                >
                  <span>
                    <span className="block font-display text-2xl font-medium tracking-tight">
                      {service.title}
                    </span>
                    <span className="mt-1 block text-encre-doux">{service.summary}</span>
                  </span>
                  <span className="font-mono text-sm text-cuivre-encre">{service.price}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="etapes" className="border-t border-ligne py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 id="etapes" className="font-display text-3xl font-medium tracking-tight">
              Quatre temps, dans cet ordre
            </h2>
            <p className="mt-4 text-encre-doux">
              Chaque étape a une sortie visible. Le détail des délais et de ce
              que vous fournissez est sur la page méthode.
            </p>
            <Link href="/methode" className="mt-6 inline-flex font-display underline underline-offset-4">
              Lire la méthode
            </Link>
          </div>
          <ol className="border-l-2 border-cuivre">
            {steps.map((step, index) => (
              <li key={step.title} className="relative pb-8 pl-8 last:pb-0">
                <span className="absolute top-1 -left-[7px] size-3 bg-cuivre" aria-hidden />
                <p className="font-mono text-xs tracking-[0.14em] text-cuivre-encre uppercase">
                  {index + 1} · {step.duration}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium">{step.title}</h3>
                <p className="mt-2 text-encre-doux">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="cas" className="border-t border-ligne py-16">
        <Container>
          <h2 id="cas" className="font-display text-3xl font-medium tracking-tight md:text-4xl">
            Trois livraisons
          </h2>
          <p className="mt-4 max-w-2xl text-encre-doux">
            Une caisse, un outil d’atelier, une plateforme de dossiers. Le
            résultat décrit est celui qu’on peut vérifier.
          </p>
          <ul className="mt-10 divide-y divide-ligne border-y border-ligne">
            {cases.map((item) => (
              <li key={item.slug}>
                <Link href={`/realisations/${item.slug}`} className="grid gap-3 py-7 md:grid-cols-[12rem_1fr]">
                  <span className="font-mono text-xs tracking-[0.14em] text-cuivre-encre uppercase">
                    {item.kicker}
                  </span>
                  <span>
                    <span className="block font-display text-2xl font-medium tracking-tight">
                      {item.title}
                    </span>
                    <span className="mt-2 block text-encre-doux">{item.stake}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="pour-qui" className="border-t border-ligne py-16">
        <Container>
          <h2 id="pour-qui" className="font-display text-3xl font-medium tracking-tight">
            Pour qui
          </h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2">
            {audiences.map((item) => (
              <li key={item.title} className="border-t border-ligne pt-4">
                <h3 className="font-display text-xl font-medium">{item.title}</h3>
                <p className="mt-2 text-encre-doux">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="engagements" className="border-t border-ligne">
        <Container className="grid gap-8 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <h2 id="engagements" className="sr-only">
            Ce que l’agence écrit
          </h2>
          {engagements.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-lg font-medium">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-encre-doux">{item.text}</p>
            </div>
          ))}
        </Container>
      </section>

      <CtaBand />
    </main>
  );
}
