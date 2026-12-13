import { randomUUID } from "node:crypto";
import type { Contact } from "@/lib/contact";

// Canaux de notification : email via l'API Sendeo (principal) et Telegram (facultatif).
// Chacun ne s'active que si sa configuration est présente.

const EXPEDITEUR = "Esoalahy Josefa <mail@esoalahyjosefa.pro>";

export function canauxConfigures() {
  const e = process.env;
  return {
    email: !!(e.SENDEO_API_KEY && e.CONTACT_TO),
    telegram: !!(e.TELEGRAM_BOT_TOKEN && e.TELEGRAM_CHAT_ID),
  };
}

// https://api.sendeo.io/v1/docs — POST /v1/send, réponse 202 = message mis en file d'envoi.
export async function envoyerEmail({ nom, email, sujet, message }: Contact) {
  const api = process.env.SENDEO_API_BASE || "https://api.sendeo.io";
  const r = await fetch(`${api}/v1/send`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.SENDEO_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": randomUUID(),
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || EXPEDITEUR,
      to: [process.env.CONTACT_TO],
      // « Répondre » écrit directement au visiteur
      reply_to: email,
      subject: `[Portfolio] ${sujet} — ${nom}`,
      text: `${sujet}\n\nDe : ${nom} <${email}>\n\n${message}\n\n—\nEnvoyé depuis le formulaire de https://esoalahyjosefa.pro`,
      tags: ["portfolio-contact"],
      tracking: false,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (r.status !== 202) {
    const detail = await r.text().catch(() => "");
    throw new Error(`Sendeo HTTP ${r.status} ${detail.slice(0, 300)}`);
  }
}

export async function envoyerTelegram({ nom, email, sujet, message }: Contact) {
  const api = process.env.TELEGRAM_API_BASE || "https://api.telegram.org";
  // Texte brut (sans parse_mode) : aucun risque d'injection de mise en forme.
  const r = await fetch(`${api}/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: `📬 Portfolio · ${sujet}\n\n👤 ${nom}\n✉️ ${email}\n\n${message}`,
      disable_web_page_preview: true,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`Telegram HTTP ${r.status}`);
}
