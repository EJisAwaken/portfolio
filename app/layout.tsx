import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { phares, profil, seo } from "@/lib/data";

// Polices embarquées dans le projet : le build ne dépend pas de Google Fonts.
const sans = localFont({
  src: "../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2",
  weight: "200 800",
  variable: "--f-sans",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--f-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(seo.url),
  title: seo.titre,
  description: seo.description,
  keywords: seo.motsCles,
  authors: [{ name: profil.nom, url: seo.url }],
  creator: profil.nom,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "fr_FR",
    url: "/",
    siteName: profil.nom,
    title: seo.titre,
    description: seo.description,
    firstName: "Josefa",
    lastName: "Esoalahy",
  },
  twitter: { card: "summary_large_image", title: seo.titre, description: seo.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  verification: {
    google: seo.verification.google || undefined,
    other: seo.verification.bing ? { "msvalidate.01": seo.verification.bing } : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#05070A", colorScheme: "dark" };

// Fiche d'identité structurée (schema.org) : dit à Google qui tu es et ce que tu fais.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${seo.url}/#personne`,
      name: profil.nom,
      givenName: "Josefa",
      familyName: "Esoalahy",
      url: seo.url,
      jobTitle: "Développeur full-stack & DevOps",
      description: seo.description,
      worksFor: { "@type": "Organization", name: "EJ Logiciel" },
      knowsAbout: ["DevOps", "Docker", "Kubernetes", "Traefik", "Spring Boot", "Next.js", "PostgreSQL", "Linux", "Rust", "Python", "CI/CD"],
      sameAs: seo.profils,
    },
    {
      "@type": "WebSite",
      "@id": `${seo.url}/#site`,
      url: seo.url,
      name: profil.nom,
      inLanguage: "fr",
      author: { "@id": `${seo.url}/#personne` },
    },
    {
      "@type": "ItemList",
      name: "Projets en production",
      itemListElement: phares.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "SoftwareApplication", name: p.titre, url: p.lien, description: p.probleme, applicationCategory: "BusinessApplication", author: { "@id": `${seo.url}/#personne` } },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Le contenu ne se cache pour l'animation que si JavaScript tourne. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
