"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cta, nav, site } from "@/lib/content";
import { Container } from "./Container";
import { Mark } from "./Mark";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="border-b border-ligne bg-brume/95 backdrop-blur-sm">
      <Container className="flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <Mark className="size-9 shrink-0 text-encre" />
          <span>
            <span className="block font-display text-xl leading-none font-semibold tracking-tight">
              {site.name}
            </span>
            <span className="mt-1 block text-sm leading-none text-encre-doux">
              {site.city}
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Pages">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="font-display text-sm text-encre underline-offset-4 hover:underline aria-[current=page]:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={cta.href}
            className="inline-flex min-h-11 items-center bg-encre px-3 py-2 font-display text-sm text-papier transition-colors duration-200 hover:bg-cuivre-encre sm:px-4"
          >
            <span className="sm:hidden">Estimer</span>
            <span className="hidden sm:inline">{cta.label}</span>
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border border-ligne lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
            <span aria-hidden className="font-mono text-sm">
              {open ? "Fermer" : "Menu"}
            </span>
          </button>
        </div>
      </Container>
      <nav
        id="menu-mobile"
        aria-label="Pages"
        hidden={!open}
        className="border-t border-ligne lg:hidden"
      >
        <Container className="flex flex-col py-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="border-b border-ligne py-3 font-display text-lg aria-[current=page]:text-cuivre-encre"
            >
              {item.label}
            </Link>
          ))}
        </Container>
      </nav>
    </header>
  );
}
