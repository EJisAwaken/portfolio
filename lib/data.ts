// Tout le contenu du portfolio est ici.
// « lien » : adresse publique d'un projet déployé (absent = pas de version en ligne).

export const profil = {
  nom: "Esoalahy Josefa",
  prompt: "josefa@ej-logiciel:~$",
  role: "Full-stack & DevOps",
  statut: "full-stack & DevOps · ouvert aux missions freelance",
  accroche: "Je code. Je conteneurise. Je déploie.",
  accrocheFin: "J'automatise.",
  description:
    "Développeur full-stack qui va vers le DevOps : Spring Boot, Next.js, Docker, Traefik, Kubernetes. Des logiciels en production pour de vraies entreprises à Madagascar.",
  liens: [
    { label: "GitHub", href: "https://github.com/EJisAwaken" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/esoalahy-josefa-793354305" },
  ],
};

// Référencement : adresse du site, mots-clés, comptes publics (pour Google).
export const seo = {
  url: "https://esoalahyjosefa.pro",
  titre: "Esoalahy Josefa — Développeur full-stack & DevOps",
  description:
    "Esoalahy Josefa, développeur full-stack & DevOps à Madagascar : Spring Boot, Next.js, Docker, Traefik, Kubernetes. ERP, trésorerie et gestion de stock en production pour de vraies entreprises.",
  motsCles: [
    "Esoalahy Josefa",
    "développeur full-stack",
    "DevOps",
    "Madagascar",
    "Spring Boot",
    "Next.js",
    "Docker",
    "Kubernetes",
    "Traefik",
    "EJ Logiciel",
    "ERP",
  ],
  // Liens vers tes profils publics : Google les relie à ton nom.
  profils: ["https://github.com/EJisAwaken", "https://www.linkedin.com/in/esoalahy-josefa-793354305"],
  // Codes de vérification Google Search Console / Bing Webmaster (balise meta), si tu choisis cette méthode.
  verification: { google: "", bing: "" },
};

export type Etat = "fait" | "en-cours" | "a-venir";

export const etapes: { id: string; court: string; etat: Etat }[] = [
  { id: "init", court: "Premier contact", etat: "fait" },
  { id: "build", court: "Formation", etat: "fait" },
  { id: "test", court: "Premiers terrains", etat: "fait" },
  { id: "deploy", court: "EJ Logiciel", etat: "fait" },
  { id: "monitor", court: "Cap DevOps", etat: "en-cours" },
  { id: "next", court: "Votre équipe ?", etat: "a-venir" },
];

export const parcours = {
  init: {
    meta: "01 · init · vers 2015",
    titre: ["Tout commence", "par un écran."],
    texte: "Avant d'écrire une ligne de code, j'ai ouvert une machine pour comprendre comment elle marchait.",
  },
  build: {
    meta: "02 · build · 2022 → 2027",
    titre: ["Les bases,", "compilées."],
    texte:
      "Baccalauréat série C en 2022, puis un Master informatique à l'ENI et GE-IT, en cours jusqu'en 2027. Le reste, appris sous Linux, projet après projet.",
    cartes: {
      bac: { annee: "2022 · série C", titre: "Baccalauréat" },
      diplome: { annee: "2022 → 2027 · en cours", titre: "Master informatique", ecole: "ENI · GE-IT" },
    },
  },
  test: {
    meta: "03 · test · 2023 → 2024",
    titre: ["Testé sur", "le terrain."],
    texte:
      "Réparer des PC, réinstaller des systèmes, puis livrer mes premiers programmes à de vrais utilisateurs.",
    tests: [
      { nom: "dépannage & réinstallation PC", outil: "" },
      { nom: "bot boutique Telegram", outil: "python · systemd" },
      { nom: "arbre généalogique", outil: "web" },
      { nom: "chinois par blocs", outil: "android" },
    ],
  },
  deploy: {
    meta: "04 · deploy · EJ Logiciel · 2025 →",
    titre: ["En production.", "Pour de vrai."],
    texte:
      "ERP, trésorerie, stock, écoles, hôtellerie. Je les écris, je les conteneurise, je les mets en ligne derrière Traefik.",
  },
  monitor: {
    meta: "05 · monitor · en cours",
    titre: ["Cap sur", "le DevOps."],
    texte: "Kubernetes avancé (Helm, GitOps), observabilité avec Prometheus et Grafana, Terraform et Ansible, cloud public. Kubernetes tourne déjà pour Stock Import.",
  },
  next: {
    meta: "06 · next · en attente",
  },
};

export const phares = [
  {
    titre: "ERP E-commerce",
    lien: "https://ejlogiciel.com",
    contexte: "EJ Logiciel · en production",
    probleme:
      "Une PME doit gérer tout son cycle de vente — devis, commandes, livraisons, factures — et vendre en ligne sur le même stock.",
    stack: "java 21 · spring boot · next.js · postgresql · docker · traefik v3",
    fait: [
      "API métier en Spring Boot, interface Next.js (React 19)",
      "Déploiement conteneurisé derrière Traefik v3, seul reverse proxy du serveur",
      "Environnements séparés : développement et production",
    ],
  },
  {
    titre: "Etohara-fils",
    lien: "https://tohara.nysekolinay.me",
    contexte: "Toliara et Ambondromamy, Madagascar",
    probleme:
      "Une entreprise gère plusieurs caisses et un réseau d'agents mobile money : chaque opération doit être rapprochée sans erreur.",
    stack: "java · postgresql · docker · boîtier gsm 32 ports",
    fait: [
      "Lecture continue des SMS de 32 lignes depuis un boîtier GSM",
      "Trésorerie multi-caisses, créances et dettes, négoce, stock et RH",
      "Déploiement Docker pour plusieurs sites",
    ],
  },
  {
    titre: "Stock Import",
    lien: "https://import.nysekolinay.me",
    contexte: "Gestion de stock · import Chine",
    probleme:
      "Un importateur doit suivre ses dépôts, ses mouvements et ses clients, de l'arrivée du conteneur jusqu'à l'étiquette.",
    stack: "spring boot 3.5 · java 21 · postgresql · flyway · kubernetes",
    fait: [
      "Rôles, catalogue, dépôts, inventaires, étiquettes",
      "Migrations de base versionnées avec Flyway",
      "Manifestes de déploiement Kubernetes",
    ],
  },
];

export const autres = [
  {
    titre: "eduk261",
    lien: "https://eduk261.com",
    contexte: "éducation · sur site",
    texte: "Gestion d'établissements scolaires, livrée en images Docker installables dans l'école.",
    stack: "docker · build on-premise",
  },
  {
    titre: "Hôtel-restaurant",
    contexte: "hôtellerie",
    texte: "Chambres, tables, réservations et encaissements dans une seule interface.",
    stack: "docker compose · dev / prod",
  },
  {
    titre: "EJ Récupération",
    contexte: "outil système",
    texte: "Récupération de données NTFS, FAT et exFAT, sous Windows et Linux.",
    stack: "rust · tauri",
  },
];

export const automatisations = [
  { declencheur: "sms", outil: "lecteur GSM", titre: "Mobile money", texte: "Les SMS de 32 lignes mettent chaque caisse d'Etohara-fils à jour." },
  { declencheur: "reboot", outil: "systemd", titre: "Auto-relance", texte: "Le bot boutique Telegram redémarre seul en cas d'arrêt." },
  { declencheur: "backup", outil: "backup.sh", titre: "Sauvegardes", texte: "La base du bot est sauvegardée par script." },
  { declencheur: "release", outil: "build-onprem-images.sh", titre: "Livraison sur site", texte: "eduk261 est emballé en images Docker prêtes à installer." },
  { declencheur: "deploy", outil: "flyway", titre: "Migrations", texte: "Stock Import fait évoluer sa base sans intervention." },
  { declencheur: "render", outil: "remotion", titre: "Vidéos en code", texte: "Les vidéos de présentation sortent dans tous les formats d'un coup." },
];

// Un mot sur deux est mis en avant (blanc), les autres restent en retrait.
export const outils = ["Docker", "Traefik", "Kubernetes", "Linux", "Spring Boot", "Next.js", "PostgreSQL", "Rust", "Python"];
