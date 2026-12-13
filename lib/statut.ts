import "server-only";

// Services vérifiés en direct. Les adresses restent côté serveur : le visiteur ne voit que les noms.
const SERVICES = [
  { id: "erp-ecommerce", nom: "ERP E-commerce", url: "https://ejlogiciel.com" },
  { id: "etohara-fils", nom: "Etohara-fils", url: "https://tohara.nysekolinay.me" },
  { id: "stock-import", nom: "Stock Import", url: "https://import.nysekolinay.me" },
  { id: "portfolio", nom: "ce portfolio", url: `http://127.0.0.1:${process.env.PORT || 3000}/robots.txt` },
] as const;

export type Statut = { id: string; nom: string; up: boolean; ms: number | null };
export type Rapport = { services: Statut[]; verifieLe: string };

const CACHE_MS = 60_000;
let cache: { rapport: Rapport; t: number } | null = null;
let enCours: Promise<Rapport> | null = null;

async function sonder(url: string): Promise<{ up: boolean; ms: number | null }> {
  const debut = performance.now();
  try {
    // Une redirection ou un 403 prouvent que le service répond : seul un 5xx ou un silence compte comme panne.
    const r = await fetch(url, { method: "GET", redirect: "manual", cache: "no-store", signal: AbortSignal.timeout(5000) });
    await r.body?.cancel();
    return { up: r.status < 500, ms: Math.round(performance.now() - debut) };
  } catch {
    return { up: false, ms: null };
  }
}

export async function rapport(): Promise<Rapport> {
  if (cache && Date.now() - cache.t < CACHE_MS) return cache.rapport;
  // Plusieurs visiteurs en même temps → une seule série de vérifications
  enCours ??= (async () => {
    const services = await Promise.all(
      SERVICES.map(async (s) => ({ id: s.id, nom: s.nom, ...(await sonder(s.url)) })),
    );
    const r = { services, verifieLe: new Date().toISOString() };
    cache = { rapport: r, t: Date.now() };
    return r;
  })().finally(() => {
    enCours = null;
  });
  return enCours;
}
