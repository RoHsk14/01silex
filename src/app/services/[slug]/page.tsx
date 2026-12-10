import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { cta, getService, services } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return { title: service.title, description: service.summary };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main id="contenu">
      <Container className="py-14">
        <p className="font-mono text-xs tracking-[0.16em] text-cuivre-encre uppercase">
          <Link href="/services" className="hover:underline">
            Services
          </Link>
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-medium tracking-tight md:text-6xl">
          {service.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-encre-doux">{service.summary}</p>
        <p className="mt-4 font-mono text-sm text-cuivre-encre">
          {service.price} · {service.duration}
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <section>
            <h2 className="font-display text-2xl font-medium">Pour qui</h2>
            <p className="mt-3 text-encre-doux">{service.audience}</p>
            <h2 className="mt-10 font-display text-2xl font-medium">Problèmes traités</h2>
            <ul className="mt-3 space-y-3 text-encre-doux">
              {service.problems.map((item) => (
                <li key={item} className="border-t border-ligne pt-3">
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-2xl font-medium">Livrables</h2>
            <ul className="mt-3 space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="border-t border-ligne pt-3">
                  {item}
                </li>
              ))}
            </ul>
            <h2 className="mt-10 font-display text-2xl font-medium">De votre côté</h2>
            <ul className="mt-3 space-y-3 text-encre-doux">
              {service.prerequisites.map((item) => (
                <li key={item} className="border-t border-ligne pt-3">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <Link
          href={cta.href}
          className="mt-12 inline-flex min-h-12 items-center bg-encre px-5 font-display text-papier transition-colors duration-200 hover:bg-cuivre-encre"
        >
          {cta.label}
        </Link>
      </Container>
    </main>
  );
}
