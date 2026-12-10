import { site } from "@/lib/content";

export type LeadFields = Record<string, string>;

export async function sendLead(fields: LeadFields) {
  const { _subject, ...rest } = fields;
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: site.formAccessKey,
      subject: _subject,
      from_name: "Silex",
      replyto: rest.email,
      ...rest,
    }),
  });
  const data = (await response.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
  } | null;
  if (!response.ok || data?.success !== true) {
    throw new Error(data?.message || "L’envoi n’a pas abouti.");
  }
}
