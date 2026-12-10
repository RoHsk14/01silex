"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  extraPagePrice,
  monthlyFollowUp,
  quoteBases,
  quoteOptions,
} from "@/lib/content";
import { sendLead } from "@/lib/sendLead";

const euro = new Intl.NumberFormat("fr-FR");

function money(value: number) {
  return `${euro.format(value)} € HT`;
}

export function QuoteSimulator() {
  const [baseId, setBaseId] = useState<string>(quoteBases[0].id);
  const [pages, setPages] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [monthly, setMonthly] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [leadState, setLeadState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [leadError, setLeadError] = useState("");

  const base = quoteBases.find((item) => item.id === baseId) ?? quoteBases[0];
  const pageEligible = baseId === "page" || baseId === "vitrine" || baseId === "reservation";
  const pageCount = pageEligible ? pages : 0;
  const visibleOptions = quoteOptions.filter(
    (item) => !("for" in item) || (item.for as readonly string[]).includes(baseId),
  );
  const chosen = visibleOptions.filter((item) => options.includes(item.id));
  const follow = monthlyFollowUp.find((item) =>
    (item.for as readonly string[]).includes(baseId),
  );

  const lines = useMemo(() => {
    const next: { label: string; amount: number }[] = [
      { label: base.title, amount: base.price },
    ];
    if (pageCount > 0) {
      next.push({
        label: `${pageCount} page${pageCount > 1 ? "s" : ""} en plus`,
        amount: pageCount * extraPagePrice,
      });
    }
    for (const item of chosen) next.push({ label: item.title, amount: item.price });
    return next;
  }, [base, pageCount, chosen]);

  const total = lines.reduce((sum, line) => sum + line.amount, 0);
  const monthlyAmount = monthly && follow ? follow.price : 0;

  function toggle(id: string) {
    setOptions((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  const detail = [
    "Estimation simulée, pas un devis :",
    ...lines.map((line) => `- ${line.label} : ${money(line.amount)}`),
    `Total indicatif : ${money(total)}`,
    monthlyAmount ? `Suivi : ${money(monthlyAmount)} / mois` : "",
    "",
    "Je souhaite en discuter pour commencer, ou revoir ce périmètre.",
  ]
    .filter(Boolean)
    .join("\n");

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const discuss = `/contact?besoin=${encodeURIComponent(base.title)}&total=${total}&email=${encodeURIComponent(email.trim())}&detail=${encodeURIComponent(detail)}`;

  useEffect(() => {
    if (!emailOk || !consent) return;
    const snapshot = detail;
    const address = email.trim();
    setLeadState("sending");
    const timer = window.setTimeout(() => {
      sendLead({
        _subject: `Simulation Silex — ${base.title} — ${money(total)}`,
        email: address,
        origine: "Simulateur de devis",
        offre: base.title,
        total: money(total),
        suivi: monthlyAmount ? `${money(monthlyAmount)} / mois` : "non",
        estimation: snapshot,
        consentement: "Oui, recontact possible si le client n’écrit pas",
      })
        .then(() => {
          setLeadState("sent");
          setLeadError("");
        })
        .catch((error: unknown) => {
          setLeadState("error");
          setLeadError(error instanceof Error ? error.message : "L’envoi n’a pas abouti.");
        });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [emailOk, consent, email, detail, base.title, total, monthlyAmount]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <div className="space-y-8">
        <fieldset>
          <legend className="font-display text-xl font-medium">Le point de départ</legend>
          <div className="mt-4 divide-y divide-ligne border-y border-ligne">
            {quoteBases.map((item) => (
              <label key={item.id} className="flex cursor-pointer gap-3 py-4">
                <input
                  type="radio"
                  name="base"
                  value={item.id}
                  className="mt-1 accent-cuivre-encre"
                  checked={baseId === item.id}
                  onChange={() => setBaseId(item.id)}
                />
                <span>
                  <span className="block font-display font-medium">
                    {item.title}
                    <span className="ml-2 font-mono text-sm text-cuivre-encre">
                      {money(item.price)}
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-encre-doux">{item.note}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {pageEligible ? (
          <div>
            <p className="font-display text-xl font-medium">Pages en plus</p>
            <p className="mt-1 text-sm text-encre-doux">
              {money(extraPagePrice)} la page, au-delà de ce que la base inclut.
            </p>
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                className="inline-flex size-11 cursor-pointer items-center justify-center border border-ligne font-display"
                onClick={() => setPages((value) => Math.max(0, value - 1))}
                aria-label="Retirer une page"
              >
                −
              </button>
              <span className="min-w-8 text-center font-display text-lg">{pages}</span>
              <button
                type="button"
                className="inline-flex size-11 cursor-pointer items-center justify-center border border-ligne font-display"
                onClick={() => setPages((value) => Math.min(10, value + 1))}
                aria-label="Ajouter une page"
              >
                +
              </button>
            </div>
          </div>
        ) : null}

        <fieldset>
          <legend className="font-display text-xl font-medium">À ajouter</legend>
          <div className="mt-4 space-y-3">
            {visibleOptions.map((item) => (
              <label key={item.id} className="flex cursor-pointer gap-3">
                <input
                  type="checkbox"
                  value={item.id}
                  className="mt-1 accent-cuivre-encre"
                  checked={options.includes(item.id)}
                  onChange={() => toggle(item.id)}
                />
                <span>
                  <span className="font-display font-medium">
                    {item.title}
                    <span className="ml-2 font-mono text-sm text-cuivre-encre">
                      + {money(item.price)}
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-encre-doux">{item.note}</span>
                </span>
              </label>
            ))}
            {follow ? (
              <label className="flex cursor-pointer gap-3">
                <input
                  type="checkbox"
                  className="mt-1 accent-cuivre-encre"
                  checked={monthly}
                  onChange={() => setMonthly((value) => !value)}
                />
                <span>
                  <span className="font-display font-medium">
                    {follow.title}
                    <span className="ml-2 font-mono text-sm text-cuivre-encre">
                      {money(follow.price)} / mois
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-encre-doux">
                    Mises à jour, sauvegarde, et un point si quelque chose cale. Ce montant
                    n’entre pas dans le total de réalisation.
                  </span>
                </span>
              </label>
            ) : null}
          </div>
        </fieldset>
      </div>

      <aside className="border border-ligne bg-papier p-6 lg:sticky lg:top-6">
        <h2 className="font-display text-xl font-medium">Estimation</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {lines.map((line) => (
            <li key={line.label} className="flex justify-between gap-4">
              <span>{line.label}</span>
              <span className="shrink-0 font-mono">{money(line.amount)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 flex items-baseline justify-between border-t border-ligne pt-4">
          <span className="font-display font-medium">Total indicatif</span>
          <span className="font-display text-2xl font-medium">{money(total)}</span>
        </p>
        {monthlyAmount ? (
          <p className="mt-2 text-sm text-encre-doux">
            Puis {money(monthlyAmount)} par mois, à part.
          </p>
        ) : null}
        <p className="mt-4 text-sm leading-relaxed text-encre-doux">
          Simulation. Ce n’est pas un devis. Le chiffre donne un ordre de grandeur
          pour en parler : commencer sur cette base, ou revoir le périmètre.
        </p>
        <div className="mt-5">
          <label htmlFor="lead-email" className="mb-2 block font-display text-sm">
            Votre e-mail
          </label>
          <input
            id="lead-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="pour qu’on puisse vous relancer"
            className="min-h-12 w-full border border-ligne bg-brume px-3 font-serif"
          />
          <label className="mt-3 flex items-start gap-3 text-sm leading-relaxed text-encre-doux">
            <input
              type="checkbox"
              className="mt-1 size-4 cursor-pointer accent-cuivre-encre"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
            />
            <span>
              J’accepte que Silex garde cet e-mail et cette estimation pour me
              recontacter si je n’écris pas.{" "}
              <a className="underline" href="/confidentialite">
                Confidentialité
              </a>
              .
            </span>
          </label>
          {leadState === "sending" ? (
            <p className="mt-3 text-sm text-encre-doux">Transmission de l’estimation…</p>
          ) : null}
          {leadState === "sent" ? (
            <p role="status" className="mt-3 text-sm">
              Estimation transmise. On pourra vous écrire si vous ne donnez pas suite.
            </p>
          ) : null}
          {leadState === "error" ? (
            <p role="alert" className="mt-3 text-sm text-cuivre-encre">
              {leadError}
            </p>
          ) : null}
        </div>
        <Link
          href={discuss}
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center bg-encre px-5 font-display text-papier hover:bg-cuivre-encre"
        >
          Discuter de cette estimation
        </Link>
      </aside>
    </div>
  );
}
