"use client";
import { useState } from "react";
import { LIMITES, SUJETS, valider, type Erreurs } from "@/lib/contact";

type Etat = "pret" | "envoi" | "envoye" | "echec";

export default function ContactForm() {
  const [etat, setEtat] = useState<Etat>("pret");
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [message, setMessage] = useState("");
  const [sujet, setSujet] = useState<string>(SUJETS[0]);

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const donnees = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const v = valider(donnees);
    if (!v.ok) {
      setErreurs(v.erreurs);
      form.querySelector<HTMLElement>(`[name="${Object.keys(v.erreurs)[0]}"]`)?.focus();
      return;
    }
    setErreurs({});
    setEtat("envoi");

    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(donnees),
      });
      const json = await r.json().catch(() => ({}));
      if (r.ok) {
        setEtat("envoye");
        form.reset();
        return;
      }
      if (json.erreurs) setErreurs(json.erreurs);
      setMessage(json.erreur ?? "");
      setEtat("echec");
    } catch {
      setMessage("Connexion impossible. Vérifiez votre réseau et réessayez.");
      setEtat("echec");
    }
  }

  if (etat === "envoye") {
    return (
      <div className="form-done" role="status">
        <p className="form-done-big">
          <b>✓</b> déployé.
        </p>
        <p>Votre message m&apos;est bien arrivé. Je vous réponds par email.</p>
        <button type="button" className="form-again" onClick={() => setEtat("pret")}>
          $ envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={envoyer} noValidate>
      <div className="form-subjects" role="radiogroup" aria-label="Sujet">
        {SUJETS.map((s) => (
          <label key={s} className={`chip${sujet === s ? " is-on" : ""}`}>
            <input type="radio" name="sujet" value={s} checked={sujet === s} onChange={() => setSujet(s)} />
            {s}
          </label>
        ))}
      </div>

      <div className="form-row">
        <Champ nom="nom" label="nom" erreur={erreurs.nom}>
          <input id="f-nom" name="nom" autoComplete="name" maxLength={LIMITES.nom} aria-invalid={!!erreurs.nom} />
        </Champ>
        <Champ nom="email" label="email" erreur={erreurs.email}>
          <input id="f-email" name="email" type="email" autoComplete="email" maxLength={LIMITES.email} aria-invalid={!!erreurs.email} />
        </Champ>
      </div>

      <Champ nom="message" label="message" erreur={erreurs.message}>
        <textarea id="f-message" name="message" rows={6} maxLength={LIMITES.message} aria-invalid={!!erreurs.message} />
      </Champ>

      {/* Piège à robots : invisible et ignoré par les humains */}
      <div className="hp" aria-hidden="true">
        <label>
          Site web <input name="site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {etat === "echec" && message && (
        <p className="form-error" role="alert">
          ✗ {message}
        </p>
      )}

      <button type="submit" className="cta" disabled={etat === "envoi"}>
        {etat === "envoi" ? "Déploiement en cours…" : "Approuver le déploiement →"}
      </button>
    </form>
  );
}

function Champ({ nom, label, erreur, children }: { nom: string; label: string; erreur?: string; children: React.ReactNode }) {
  return (
    <div className={`field${erreur ? " has-error" : ""}`}>
      <label htmlFor={`f-${nom}`}>
        <b>$</b> {label}
      </label>
      {children}
      {erreur && <span className="field-error">{erreur}</span>}
    </div>
  );
}
