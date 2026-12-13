"use client";
import { useEffect, useState } from "react";

type Statut = { id: string; nom: string; up: boolean; ms: number | null };
type Rapport = { services: Statut[]; verifieLe: string };

// Noms affichés avant la première réponse (le temps de vérifier)
const ATTENTE = ["ERP E-commerce", "Etohara-fils", "Stock Import", "ce portfolio"];

function ilYa(iso: string, maintenant: number) {
  const s = Math.max(0, Math.round((maintenant - new Date(iso).getTime()) / 1000));
  return s < 60 ? `il y a ${s} s` : `il y a ${Math.round(s / 60)} min`;
}

export default function LiveStatus() {
  const [rapport, setRapport] = useState<Rapport | null>(null);
  const [erreur, setErreur] = useState(false);
  const [maintenant, setMaintenant] = useState(() => Date.now());

  useEffect(() => {
    let actif = true;
    const charger = async () => {
      if (document.hidden) return;
      try {
        const r = await fetch("/api/statut", { cache: "no-store" });
        if (!r.ok) throw new Error();
        const json: Rapport = await r.json();
        if (actif) {
          setRapport(json);
          setErreur(false);
        }
      } catch {
        if (actif) setErreur(true);
      }
    };
    charger();
    const sonde = setInterval(charger, 60_000);
    const horloge = setInterval(() => setMaintenant(Date.now()), 1000);
    return () => {
      actif = false;
      clearInterval(sonde);
      clearInterval(horloge);
    };
  }, []);

  return (
    <div className="term-body" aria-live="polite">
      <span className="term-cmd">
        <b>$</b> status --live
      </span>
      {rapport
        ? rapport.services.map((s) => (
            <span key={s.id} className="term-row">
              <span>{s.nom}</span>
              <i>{s.ms !== null ? `${s.ms} ms` : "—"}</i>
              {s.up ? <b>● up</b> : <em className="is-down">● down</em>}
            </span>
          ))
        : ATTENTE.map((nom) => (
            <span key={nom} className="term-row">
              <span>{nom}</span>
              <i>…</i>
              <i>vérification</i>
            </span>
          ))}
      <span className="term-cmd term-foot">
        {erreur
          ? "statut indisponible pour le moment"
          : rapport
            ? `vérifié ${ilYa(rapport.verifieLe, maintenant)} · toutes les minutes`
            : "connexion…"}
      </span>
      <span className="term-cmd">
        <b>$</b> <span className="cur">▍</span>
      </span>
    </div>
  );
}
