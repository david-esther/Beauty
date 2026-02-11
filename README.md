# BeautyCenter Frontend (Next.js)

Frontend du projet BeautyCenter.

Ce projet depend du backend `beauty_api` qui doit etre lance en local.

## 1. Prerequis

- Node.js 20+ (recommande: Node 20 LTS)
- npm 10+
- Backend `beauty_api` clone et configure

## 2. Recuperer le projet

```bash
git clone <URL_DU_REPO_FRONTEND>
cd Beauty
```

## 3. Installer les dependances

```bash
npm install
```

## 4. Variables d environnement

Creer `Beauty/.env.local` (tu peux partir de `.env.local.example`):

```bash
cp .env.local.example .env.local
```

PowerShell:

```powershell
Copy-Item .env.local.example .env.local
```

Puis verifier la valeur:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000/api
```

Notes:
- Le frontend lit `NEXT_PUBLIC_BACKEND_URL` via `src/services/api.ts`.
- Si le backend tourne ailleurs, modifier cette URL.

## 5. Lancer le frontend

```bash
npm run dev
```

Par defaut:
- `http://localhost:3000`

Si 3000 est pris, Next.js peut passer sur:
- `http://localhost:3001`

## 6. Ordre de lancement recommande

1. Lancer le backend `beauty_api`
2. Lancer le frontend `Beauty`

Sinon, erreurs probables:
- `ERR_CONNECTION_REFUSED`
- erreurs CORS
- redirection login en boucle

## 7. Comptes de test (si seed backend execute)

- Admin: `admin@beauty.com / Admin1234!`
- Institut: `institut1@beauty.com / Institut1234!`
- Client: `client1@beauty.com / Client1234!`

## 8. Scripts disponibles

- `npm run dev` -> mode developpement
- `npm run build` -> build production
- `npm run start` -> execution build
- `npm run lint` -> lint

## 9. Architecture rapide

- `src/app` -> pages (App Router)
- `src/components` -> composants UI
- `src/services/api.ts` -> client Axios

## 10. Session et roles

- Session verifiee dans `src/app/layout.tsx` via `GET /auth/me`
- Redirections selon role:
  - CLIENT -> `/`
  - INSTITUT -> `/dashboard/institut`
  - ADMIN -> `/admin`

## 11. Problemes frequents

### 11.1 CORS error dans le navigateur

Verifier:
- backend demarre
- `FRONTEND_URLS` cote backend contient le port frontend
- URL API dans `.env.local`

### 11.2 404 sur des requetes API

Verifier:
- backend est sur `http://localhost:5000`
- variable `NEXT_PUBLIC_BACKEND_URL` finit par `/api`

### 11.3 `Unauthorized` apres login

Verifier:
- backend pose bien le cookie (endpoint login)
- appels Axios avec `withCredentials: true` (deja configure)
- horloge systeme correcte

## 12. Notes importantes pour ton collegue

- Ne pas committer `.env.local`.
- Ce frontend ne fonctionne pas sans backend actif.
- Le dossier `Beauty/prisma` n est pas utilise pour le runtime frontend actuel.
  - La base et les migrations actives sont dans le repo backend `beauty_api/prisma`.
