"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { services } from "@/lib/content";
import { sendLead } from "@/lib/sendLead";

export function ContactForm() {
  const params = useSearchParams();
  const incoming = params.get("besoin") ?? "";
  const detail = params.get("detail") ?? "";
  const presetEmail = params.get("email") ?? "";
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [sending, setSending] = useState(false);
  const serviceForBase: Record<string, string> = {
    "Page unique": "Site et présence locale",
    "Site vitrine": "Site et présence locale",
    "Site et réservation": "Site et présence locale",
    "Identité visuelle": "Site et présence locale",
    "Logiciel métier": "Outils métier",
    "Plateforme ou application": "Applications de terrain",
    Automatisation: "Automatisation des flux",
    "Diagnostic écrit": "Diagnostic et feuille de route",
  };
  const presetBesoin = serviceForBase[incoming] ?? incoming;
  const knownBesoin = services.some((service) => service.title === presetBesoin);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nom = String(data.get("nom") || "").trim();
    const structure = String(data.get("structure") || "").trim();
    const email = String(data.get("email") || "").trim();
    const telephone = String(data.get("telephone") || "").trim();
    const besoin = String(data.get("besoin") || "").trim();
    const message = String(data.get("message") || "").trim();
    const consent = data.get("consent") === "on";

    if (!nom || !email || !besoin || !message) {
      setReady(false);
      setError("Nom, e-mail, besoin et message sont nécessaires pour envoyer.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setReady(false);
      setError("L’adresse e-mail ne semble pas valide.");
      return;
    }
    if (!consent) {
      setReady(false);
      setError("Cochez le consentement pour que l’agence puisse vous répondre.");
      return;
    }

    const body = [
      `Nom : ${nom}`,
      `Structure : ${structure || "—"}`,
      `E-mail : ${email}`,
      `Téléphone : ${telephone || "—"}`,
      `Besoin : ${besoin}`,
      "",
      message,
      "",
      "J’accepte d’être recontacté au sujet de cette demande.",
    ].join("\n");

    setError(null);
    setSending(true);
    try {
      await sendLead({
        _subject: `Contact Silex — ${structure || nom}`,
        nom,
        structure: structure || "—",
        email,
        telephone: telephone || "—",
        besoin,
        message: body,
        origine: "Formulaire de contact",
      });
      setReady(true);
    } catch (sendError) {
      setReady(false);
      setError(
        sendError instanceof Error
          ? sendError.message
          : "L’envoi n’a pas abouti. Réessayez, ou écrivez directement.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom" name="nom" autoComplete="name" required />
        <Field label="Structure" name="structure" autoComplete="organization" />
        <Field
          label="E-mail"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={presetEmail}
        />
        <Field label="Téléphone" name="telephone" type="tel" autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="besoin" className="mb-2 block font-display text-sm">
          Besoin
        </label>
        <select
          id="besoin"
          name="besoin"
          required
          defaultValue={knownBesoin ? presetBesoin : presetBesoin ? "Je ne sais pas encore" : ""}
          className="min-h-12 w-full cursor-pointer border border-ligne bg-papier px-3 font-serif"
        >
          <option value="" disabled>
            Choisir
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Je ne sais pas encore">Je ne sais pas encore</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block font-display text-sm">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="w-full border border-ligne bg-papier px-3 py-3 font-serif"
          defaultValue={detail}
          placeholder="Ce qui bloque aujourd’hui, et depuis quand."
        />
      </div>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-encre-doux">
        <input name="consent" type="checkbox" className="mt-1 size-4 cursor-pointer accent-cuivre-encre" />
        <span>
          J’accepte d’être recontacté au sujet de cette demande. Le message, et
          l’estimation simulée s’il y en a une, sont envoyés à l’agence.{" "}
          <a className="underline" href="/confidentialite">
            Politique de confidentialité
          </a>
          .
        </span>
      </label>
      {error ? (
        <p role="alert" className="border border-cuivre-encre bg-papier px-3 py-2 text-sm text-cuivre-encre">
          {error}
        </p>
      ) : null}
      {ready ? (
        <p role="status" className="border border-ligne bg-papier px-3 py-2 text-sm">
          Message reçu. L’agence a l’estimation et vos coordonnées, et vous
          répond sous 24 h.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={sending}
        className="inline-flex min-h-12 cursor-pointer items-center bg-encre px-5 font-display text-papier transition-colors duration-200 hover:bg-cuivre-encre disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? "Envoi…" : "Envoyer"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required = false,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-display text-sm">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        defaultValue={defaultValue}
        className="min-h-12 w-full border border-ligne bg-papier px-3 font-serif"
      />
    </div>
  );
}
