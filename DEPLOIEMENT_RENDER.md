# Guide d'hébergement gratuit 24/24 et 7/7 sur Render

Votre application est prête pour être hébergée en production sur **Render** avec une base de données externe **PostgreSQL** (gratuite et permanente, pour ne jamais perdre vos prix, stocks, commandes ni comptes).

---

## Étape 1 : Créer la base de données gratuite (Neon.tech)

> **Pourquoi Neon ?** Le plan gratuit de Render efface les fichiers locaux (`database.sqlite`) à chaque redémarrage, et sa base PostgreSQL gratuite expire après 30 jours. **Neon** offre une base PostgreSQL gratuite **sans expiration**.

1. Allez sur [https://neon.tech](https://neon.tech) et créez un compte gratuit.
2. Créez un nouveau projet (ex: `maquis-db`).
3. Copiez la **Connection String** (elle ressemble à : `postgresql://user:password@ep-xxxx.eu-central-1.aws.neon.tech/neondb?sslmode=require`).

---

## Étape 2 : Mettre le projet sur GitHub

1. Créez un dépôt sur [https://github.com](https://github.com) (ex: `maquis-app`, en privé ou public).
2. Envoyez tout le contenu du dossier `MAQUIS` sur ce dépôt GitHub (`backend/`, `maquis-app/`, `render.yaml`, `.gitignore`).
   *(Note : `node_modules/`, `dist/` et `database.sqlite` sont automatiquement ignorés grâce au `.gitignore`.)*

---

## Étape 3 : Déployer sur Render (Gratuit)

1. Connectez-vous sur [https://dashboard.render.com](https://dashboard.render.com).
2. Cliquez sur **New +** → **Web Service** (ou **Blueprint** si vous utilisez directement `render.yaml`).
3. Sélectionnez votre dépôt GitHub `maquis-app`.
4. Configurez les paramètres suivants (déjà pré-remplis si vous utilisez `render.yaml`) :
   - **Runtime** : `Node`
   - **Plan** : `Free`
   - **Build Command** :
     ```bash
     cd maquis-app && npm install --include=dev && npm run build && cd ../backend && npm install
     ```
   - **Start Command** :
     ```bash
     cd backend && npm start
     ```
   - **Health Check Path** : `/api/health`
5. Dans la section **Environment Variables**, ajoutez :
   - **Key** : `DATABASE_URL`
   - **Value** : collez l'URL PostgreSQL copiée depuis Neon.
6. Cliquez sur **Create Web Service** et attendez la fin du déploiement (~2 à 3 minutes).
7. Une fois déployé, votre application sera accessible 24/7 sur une URL du type :
   `https://maquis-app.onrender.com`

---

## Étape 4 : Garder le serveur éveillé 24/24 et 7/7 (sans mise en veille)

Sur le plan gratuit de Render, le serveur s'endort après 15 minutes sans visite (ce qui ajoute ~30s au premier chargement). Pour qu'il reste actif **en permanence 24/24 7/7** :

1. Créez un compte gratuit sur [https://uptimerobot.com](https://uptimerobot.com).
2. Cliquez sur **Add New Monitor** :
   - **Monitor Type** : `HTTP(s)`
   - **Friendly Name** : `Maquis 24/7`
   - **URL** : `https://votre-app.onrender.com/api/health`
   - **Monitoring Interval** : `5 minutes`
3. Validez : UptimeRobot appellera `/api/health` toutes les 5 minutes, empêchant Render de mettre votre application en veille.

---

## Comptes par défaut au premier démarrage

- **Admin** : `admin` / `admin`
- **Serveur** : `serveur` / `serveur`

*(Pensez à changer ou créer vos comptes dans **Comptes & Accès** une fois connecté en production.)*
