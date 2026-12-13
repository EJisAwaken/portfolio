import { createTransport, type Transporter } from "nodemailer";
import type { Contact } from "@/lib/contact";

// Canaux de notification : email (SMTP, principal) et Telegram (facultatif).
// Chacun ne s'active que si sa configuration est présente.

export function canauxConfigures() {
  const e = process.env;
  return {
    email: !!(e.SMTP_HOST && e.SMTP_USER && e.SMTP_PASS && e.CONTACT_FROM && e.CONTACT_TO),
    telegram: !!(e.TELEGRAM_BOT_TOKEN && e.TELEGRAM_CHAT_ID),
  };
}

let transport: Transporter | null = null;

function smtp() {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT || 587);
    transport = createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port === 587, // chiffrement obligatoire sur le port standard des relais
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });
  }
  return transport;
}

export async function envoyerEmail({ nom, email, sujet, message }: Contact) {
  await smtp().sendMail({
    from: { name: "Portfolio · esoalahyjosefa.pro", address: process.env.CONTACT_FROM! },
    to: process.env.CONTACT_TO,
    // « Répondre » écrit directement au visiteur
    replyTo: { name: nom, address: email },
    subject: `[Portfolio] ${sujet} — ${nom}`,
    text: `${sujet}\n\nDe : ${nom} <${email}>\n\n${message}\n\n—\nEnvoyé depuis le formulaire de https://esoalahyjosefa.pro`,
  });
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
