// Validation du formulaire de contact : partagée entre le navigateur et le serveur.

export const LIMITES = { nom: 80, email: 120, sujet: 40, message: 3000 } as const;

export const SUJETS = ["Recrutement", "Projet client", "Autre"] as const;

export type Contact = { nom: string; email: string; sujet: string; message: string };
export type Erreurs = Partial<Record<keyof Contact, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function valider(brut: unknown): { ok: true; data: Contact } | { ok: false; erreurs: Erreurs } {
  const o = (typeof brut === "object" && brut !== null ? brut : {}) as Record<string, unknown>;
  const lire = (k: keyof Contact) => (typeof o[k] === "string" ? (o[k] as string).trim() : "");
  const data: Contact = { nom: lire("nom"), email: lire("email"), sujet: lire("sujet"), message: lire("message") };
  const erreurs: Erreurs = {};

  if (data.nom.length < 2) erreurs.nom = "Indiquez votre nom.";
  else if (/[\r\n<>]/.test(data.nom)) erreurs.nom = "Caractères non autorisés dans le nom.";
  else if (data.nom.length > LIMITES.nom) erreurs.nom = "Nom trop long.";

  if (!EMAIL.test(data.email) || data.email.length > LIMITES.email) erreurs.email = "Adresse email invalide.";

  if (!(SUJETS as readonly string[]).includes(data.sujet)) erreurs.sujet = "Choisissez un sujet.";

  if (data.message.length < 10) erreurs.message = "Votre message est un peu court (10 caractères minimum).";
  else if (data.message.length > LIMITES.message) erreurs.message = `${LIMITES.message} caractères maximum.`;

  return Object.keys(erreurs).length ? { ok: false, erreurs } : { ok: true, data };
}
