# Déploiement du portfolio

```
git push main ──► Vérifier ──► Construire l'image ──► Déployer
                  types        Docker + scan Trivy    SSH → docker compose
                  build        publication GHCR       health check → rollback si KO
```

Une pull request ne lance que **Vérifier**. Seule la branche `main` part en production.

## Mise en place (une seule fois)

### 1. Sur le serveur

```bash
# Utilisateur dédié au déploiement, avec une clé SSH qui ne sert qu'à ça
ssh-keygen -t ed25519 -f ~/.ssh/portfolio_deploy -N "" -C "github-actions-portfolio"   # sur ta machine
ssh-copy-id -i ~/.ssh/portfolio_deploy.pub <utilisateur>@<serveur>
sudo mkdir -p /opt/portfolio && sudo chown <utilisateur> /opt/portfolio
```

Serveur France (OVH Gravelines) : le réseau `tohara_net` et Traefik (résolveur `le`, port 443 servi via xray → Traefik) existent déjà.

### 2. DNS

Chez Namecheap : `A @ → IP du serveur` et `CNAME www → esoalahyjosefa.pro.`

### 3. Dans GitHub → Settings → Secrets and variables → Actions

| Type | Nom | Valeur |
|---|---|---|
| Secret | `SSH_HOST` | adresse du serveur |
| Secret | `SSH_USER` | utilisateur de déploiement |
| Secret | `SSH_KEY` | contenu de `~/.ssh/portfolio_deploy` (clé **privée**) |
| Secret | `SSH_KNOWN_HOSTS` | sortie de `ssh-keyscan <serveur>` |
| Secret | `SSH_PORT` | facultatif, 22 par défaut |
| Secret | `SMTP_HOST` / `SMTP_PORT` | relais SMTP du service d'emails (port 587 par défaut) |
| Secret | `SMTP_USER` / `SMTP_PASS` | identifiant et clé SMTP du service |
| Secret | `CONTACT_FROM` | expéditeur, ex. `contact@esoalahyjosefa.pro` (domaine authentifié chez le service) |
| Secret | `CONTACT_TO` | ta boîte de réception |
| Secret | `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` | facultatif : notification Telegram en plus |
| Variable | `DOMAIN` | `esoalahyjosefa.pro` |
| Variable | `DEPLOY_PATH` | facultatif, `/opt/portfolio` par défaut |

Crée aussi l'environnement **production** (Settings → Environments) : tu peux y exiger ton approbation avant chaque mise en ligne.

## Tester l'image en local

```bash
docker build -t portfolio:test .
docker run --rm --read-only --tmpfs /tmp -p 3017:3000 portfolio:test
# → http://localhost:3017
```

## Revenir à une version précédente à la main

```bash
cd /opt/portfolio
sed -i 's/^TAG=.*/TAG=sha-xxxxxxx/' .env && sudo docker compose up -d
```
