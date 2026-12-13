import { NextResponse } from "next/server";
import { valider } from "@/lib/contact";
import { canauxConfigures, envoyerEmail, envoyerTelegram } from "@/lib/envoi";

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
  const canaux = canauxConfigures();
  if (!canaux.email && !canaux.telegram) {
    console.error("[contact] aucun canal configuré (SENDEO_API_KEY + CONTACT_TO, ou TELEGRAM_*)");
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

  // Le message est accepté dès qu'au moins un canal l'a bien transmis.
  const envois = [
    ...(canaux.email ? [envoyerEmail(v.data)] : []),
    ...(canaux.telegram ? [envoyerTelegram(v.data)] : []),
  ];
  const resultats = await Promise.allSettled(envois);
  for (const r of resultats) {
    if (r.status === "rejected") console.error("[contact] canal en échec :", r.reason instanceof Error ? r.reason.message : r.reason);
  }
  if (!resultats.some((r) => r.status === "fulfilled")) {
    return NextResponse.json({ erreur: "L'envoi a échoué. Réessayez dans un instant." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
