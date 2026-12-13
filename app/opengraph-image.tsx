import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profil } from "@/lib/data";

// Image affichée quand le lien est partagé (LinkedIn, WhatsApp, Facebook, X…).
export const alt = `${profil.nom} — Développeur full-stack & DevOps`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const etapes = ["init", "build", "test", "deploy", "monitor", "next"];

const police = (poids: number) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-${poids}-normal.woff`));

export default async function Image() {
  const [regular, bold] = await Promise.all([police(400), police(800)]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: "64px 72px", background: "radial-gradient(circle at 0% 0%, #10281B 0%, #071009 30%, #05070A 60%)",
          color: "#F4F7FA", fontFamily: "Bricolage",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#8B98A5" }}>
          josefa<span style={{ color: "#4ADE80" }}>@</span>ej-logiciel<span style={{ color: "#4ADE80" }}>:~$</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 124, fontWeight: 800, letterSpacing: -6, lineHeight: 0.95 }}>
            Esoalahy Josefa<span style={{ color: "#4ADE80" }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 40, color: "#8B98A5" }}>
            Développeur full-stack &amp; DevOps ·&nbsp;<span style={{ color: "#4ADE80" }}>J&apos;automatise.</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
          {etapes.map((e, i) => (
            <div key={e} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10 }}>
                <div
                  style={{
                    width: 22, height: 22, borderRadius: 22,
                    background: i < 4 ? "#4ADE80" : i === 4 ? "#FBBF24" : "#05070A",
                    border: i === 5 ? "2px dashed #6B7280" : "none",
                  }}
                />
                <div style={{ fontSize: 22, color: i < 4 ? "#4ADE80" : i === 4 ? "#FBBF24" : "#6B7280" }}>{e}</div>
              </div>
              {i < 5 && <div style={{ width: 120, height: 2, margin: "0 12px 34px", background: i < 3 ? "#4ADE80" : i === 3 ? "#FBBF24" : "#232B35" }} />}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: regular, weight: 400, style: "normal" },
        { name: "Bricolage", data: bold, weight: 800, style: "normal" },
      ],
    },
  );
}
