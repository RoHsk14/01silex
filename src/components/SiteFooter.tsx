import Link from "next/link";
import { nav, site } from "@/lib/content";
import { Container } from "./Container";
import { Mark } from "./Mark";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-ligne">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 font-display text-xl font-semibold">
            <Mark className="size-8 text-encre" />
            {site.name}
          </p>
          <p className="mt-3 max-w-sm text-encre-doux">
            Sites, logiciels métier et applications pour les commerces, les
            artisans et les petites équipes. {site.city}, et à distance.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs tracking-[0.14em] text-cuivre-encre uppercase">
            Pages
          </p>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs tracking-[0.14em] text-cuivre-encre uppercase">
            Écrire
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <a className="hover:underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="hover:underline" href={site.phoneHref}>
                {site.phone}
              </a>
            </li>
            <li>{site.city}</li>
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-3 border-t border-ligne py-5 text-sm text-encre-doux sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026 {site.name}. SIRET à compléter avant
          mise en ligne commerciale.
        </p>
        <p className="flex gap-4">
          <Link href="/mentions-legales" className="hover:underline">
            Mentions légales
          </Link>
          <Link href="/confidentialite" className="hover:underline">
            Confidentialité
          </Link>
        </p>
      </Container>
    </footer>
  );
}
