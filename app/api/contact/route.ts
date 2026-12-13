import { NextResponse } from "next/server";
import { valider } from "@/lib/contact";

export const dynamic = "force-dynamic";

// --- Limite : 5 messages par heure et par adresse IP (mémoire du conteneur) ---
const FENETRE = 60 * 60 * 1000;
const MAX = 5;
const vus = new Map<string, number[]>();

function tropDeMessages(ip: string): boolean {
  const maintenant = Date.now();
  const recents = (vus.get(ip) ?? []).filter((t) => maintenant - t < FENETRE);
  if (recents.length >= MAX) {
    vus.set(ip, recents);
    return true;
  }
  recents.push(maintenant);
  vus.set(ip, recents);
  if (vus.size > 5000) for (const [k, v] of vus) if (v.every((t) => maintenant - t >= FENETRE)) vus.delete(k);
  return false;
}

function ipDe(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "inconnue";
}

export async function POST(req: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  const api = process.env.TELEGRAM_API_BASE || "https://api.telegram.org";
  if (!token || !chat) {
    console.error("[contact] TELEGRAM_BOT_TOKEN ou TELEGRAM_CHAT_ID manquant");
    return NextResponse.json({ erreur: "Le formulaire est momentanément indisponible." }, { status: 503 });
  }

  let corps: Record<string, unknown>;
  try {
    corps = await req.json();
  } catch {
    return NextResponse.json({ erreur: "Requête invalide." }, { status: 400 });
  }

  // Piège à robots : champ invisible pour un humain. Rempli → on fait semblant d'accepter.
  if (typeof corps.site === "string" && corps.site.length > 0) return NextResponse.json({ ok: true });

  const v = valider(corps);
  if (!v.ok) return NextResponse.json({ erreurs: v.erreurs }, { status: 422 });

  if (tropDeMessages(ipDe(req))) {
    return NextResponse.json({ erreur: "Trop de messages envoyés. Réessayez dans une heure." }, { status: 429 });
  }

  const { nom, email, sujet, message } = v.data;
  // Texte brut (sans parse_mode) : aucun risque d'injection de mise en forme.
  const texte = `📬 Portfolio · ${sujet}\n\n👤 ${nom}\n✉️ ${email}\n\n${message}`;

  try {
    const r = await fetch(`${api}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text: texte, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`Telegram HTTP ${r.status}`);
  } catch (e) {
    console.error("[contact] envoi impossible :", e instanceof Error ? e.message : e);
    return NextResponse.json({ erreur: "L'envoi a échoué. Réessayez dans un instant." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
