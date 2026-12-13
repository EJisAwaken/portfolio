# esoalahyjosefa.pro

[![CI/CD](https://github.com/EJisAwaken/portfolio/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/EJisAwaken/portfolio/actions/workflows/ci-cd.yml)
[![Site](https://img.shields.io/website?url=https%3A%2F%2Fesoalahyjosefa.pro&label=esoalahyjosefa.pro)](https://esoalahyjosefa.pro)

Portfolio d'**Esoalahy Josefa**, développeur full-stack & DevOps.
Le site raconte un parcours sous forme de pipeline CI/CD (`init → build → test → deploy → monitor → next`)…
et il est lui-même livré par un vrai pipeline : chaque `git push` est vérifié, scanné, déployé et surveillé sans intervention.

**→ [esoalahyjosefa.pro](https://esoalahyjosefa.pro)**

## Le pipeline

```mermaid
flowchart LR
    A[git push main] --> B[Vérifier<br/>types + build]
    B --> C[Construire l'image<br/>Docker multi-étapes]
    C --> D{Scan Trivy<br/>CVE HIGH / CRITICAL ?}
    D -- oui --> X[Bloqué]
    D -- non --> E[Publier<br/>GHCR, tag sha-xxxxxxx]
    E --> F[Déployer<br/>SSH + docker compose]
    F --> G{Health check}
    G -- KO --> R[Rollback<br/>version précédente]
    G -- OK --> H[Vérifier le site public]
    H --> I[IndexNow<br/>Bing, Yandex…]
```

Une pull request ne lance que **Vérifier** : seule `main` part en production.

| Étape | Ce qu'elle garantit |
|---|---|
| Vérifier | `tsc --noEmit` et `next build` passent avant toute image |
| Scan Trivy | aucune vulnérabilité haute ou critique corrigeable ne part en production (le scan a déjà bloqué Next.js 15.5.4, CVE-2025-55182) |
| Déployer | clé SSH dédiée, secrets transmis par l'entrée standard, fichier d'environnement en `600` sur le serveur |
| Health check | Docker attend `healthy` ; sinon le tag précédent est remis en ligne automatiquement |
| IndexNow | les moteurs de recherche sont prévenus à chaque nouvelle version |

## L'exécution

- **Image** : Node 22 Alpine, serveur Next.js `standalone`, utilisateur non-root, sans npm ni yarn, système de fichiers en **lecture seule**, `no-new-privileges`, 256 Mo de mémoire max.
- **Réseau** : derrière **Traefik v3** (HTTPS Let's Encrypt, redirection `www`, en-têtes de sécurité HSTS / nosniff / frame-deny).
- **Statut en direct** : `/api/statut` interroge les applications en production toutes les minutes (cache partagé, une seule série de sondes pour tous les visiteurs) ; le terminal `status --live` du site l'affiche.
- **Contact** : `/api/contact` valide, piège les robots (champ invisible), limite à 5 messages par heure et par IP, puis envoie un email via l'API **Sendeo** (« Répondre » écrit directement au visiteur).

## Le site

Next.js 15 (App Router) · React 19 · TypeScript · CSS pur, sans framework.
Un seul accent de couleur : vert pour ce qui est fait, ambre pour ce qui est en cours.
Référencement : métadonnées Open Graph, image de partage générée au build, données structurées `schema.org/Person`, `sitemap.xml`, `robots.txt`.

```
app/            pages, routes API (contact, statut), SEO (sitemap, robots, image OG)
components/     fil lumineux, terminal en direct, formulaire…
lib/data.ts     tout le contenu du site
deploy/         docker-compose de production (labels Traefik)
.github/        le pipeline
```

## En local

```bash
npm ci
npm run dev                          # http://localhost:3007

docker build -t portfolio .
docker run --rm --read-only --tmpfs /tmp -p 3017:3000 portfolio
```

Mise en place du déploiement et secrets : voir [DEPLOIEMENT.md](DEPLOIEMENT.md).

---

[LinkedIn](https://www.linkedin.com/in/esoalahy-josefa-793354305) · [esoalahyjosefa.pro](https://esoalahyjosefa.pro)
