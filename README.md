# Keynest

A secrets manager for developers. Store environment variables per project and
environment, then load them into your Node.js app instead of passing `.env`
files around.

## Features

- Projects and environments, such as development and production
- Add secrets one at a time, paste a whole `.env` file, or import it
- Values are encrypted before they are stored, and the dashboard never shows
  them again
- Machine identities that give a server or CI job access to one environment
- A Node.js SDK that loads the secrets into `process.env`
- Sign in with Kael

## How it works

1. When you create an environment, Keynest generates an RSA-4096 key pair. It
   keeps the public key and shows you the private key **once**.
2. Each value is encrypted with its own AES-256-GCM key, which is then
   encrypted with the environment's public key.
3. You create a machine identity for the environment and get a client ID and a
   client secret. The secret is also shown only once.
4. The SDK signs in with those credentials, gets a token that lasts 15 minutes,
   downloads the encrypted values and decrypts them on your machine with the
   private key.

Keynest is not end-to-end encrypted: the API receives each value in plain text
when you save it, and encrypts it before storing it. If you lose a private key,
the values of that environment can't be decrypted.

## Project layout

| Path                         | What it is                                |
| ---------------------------- | ----------------------------------------- |
| `apps/web`                   | Dashboard, landing page and docs (Next.js) |
| `apps/api`                   | Backend API (Express)                     |
| `packages/db`                | Database schema and migrations (Drizzle)  |
| `packages/keynest`           | The `@devclub/keynest` SDK                |
| `packages/ui`                | Shared React components                   |
| `packages/eslint-config`     | Shared ESLint settings                    |
| `packages/typescript-config` | Shared TypeScript settings                |

## Run it locally

You need Node.js 24 or later, pnpm, Docker (or your own PostgreSQL) and a Kael
application.

### 1. Install

```sh
pnpm install
```

### 2. Set the environment variables

```sh
cp apps/api/.env.example apps/api/.env
cp packages/db/.env.example packages/db/.env
```

In `apps/api/.env`, fill in:

- `KAEL_CLIENT_ID` and `KAEL_CLIENT_SECRET` from the Kael console
- `KAEL_REDIRECT_URI`: register the same address in Kael
  (`http://localhost:4000/auth/callback`)
- `MACHINE_JWT_SECRET`: generate one with `openssl rand -base64 32`

Also register `http://localhost:3000` in Kael as a post-logout redirect URI, so
signing out returns to the app.

The web app works without a `.env` file. If your API is not on
`http://localhost:4000`, copy `apps/web/.env.example` to `apps/web/.env.local`
and change the address.

### 3. Start the database

```sh
docker compose -f packages/db/docker-compose.yml up -d
pnpm db:migrate
```

### 4. Start the apps

```sh
pnpm dev
```

Open <http://localhost:3000>. The API runs on <http://localhost:4000>.

## Deploy

### Backend and database (Docker)

[docker-compose.yml](docker-compose.yml) runs the database, the migrations and
the API. On your server:

```sh
cp .env.example .env    # then fill it in
docker compose up -d --build
```

The API listens on `127.0.0.1:4000`. Put an HTTPS reverse proxy in front of it,
for example at `https://api.your-domain.com`, so that Vercel and the SDK can
reach it. Secrets and login cookies must not travel over plain HTTP.

The database is kept in the `pgdata` volume. `docker compose down` keeps it, and
`docker compose down -v` deletes it.

### Automatic deployment

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) runs on every push
to `main`: it lints and type-checks, pushes the API image to Docker Hub, then
starts it on the server over SSH and removes the older Keynest images. The
server needs Docker with the compose plugin, and an SSH user who can run it.

Add these repository secrets in GitHub:

| Secret               | Value                                        |
| -------------------- | -------------------------------------------- |
| `DOCKERHUB_USERNAME` | Docker Hub username                          |
| `DOCKERHUB_TOKEN`    | Docker Hub access token with read and write  |
| `SSH_HOST`           | Server IP or hostname                        |
| `SSH_USER`           | User to deploy as                            |
| `SSH_PRIVATE_KEY`    | Private key whose public half is on server   |
| `DEPLOY_PATH`        | Folder on the server, such as `/opt/keynest` |
| `ENV_FILE`           | The whole `.env`, as in `.env.example`       |

The pipeline rewrites the server's `.env` from `ENV_FILE` on every run, so change
settings in that secret, not on the server.

### Frontend (Vercel)

1. Import the repository and set **Root Directory** to `apps/web`.
2. Set the `API_URL` environment variable to your API's HTTPS address.
3. Deploy, then set `APP_URL` in the server's `.env` to the Vercel address and
   run `docker compose up -d` again.

In Kael, register `<APP_URL>/api/auth/callback` as a redirect URI and
`<APP_URL>` as a post-logout redirect URI.

## Use your secrets in an app

The SDK is not on npm yet, so build and pack it from this repository:

```sh
cd packages/keynest
pnpm build
pnpm pack
```

Then, in your own app:

```sh
npm install /path/to/devclub-keynest-0.1.0.tgz dotenv
```

Put the machine credentials and the private key in your app's `.env` file, and
don't commit it:

```sh
KEYNEST_CLIENT_ID=your_client_id
KEYNEST_CLIENT_SECRET=your_client_secret
PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
...
-----END PRIVATE KEY-----"
```

The SDK always connects to `https://api-keynest.devclubxnst.com`.

Load the secrets before the rest of your app:

```js
import { loadEnv } from "@devclub/keynest";
import dotenv from "dotenv";
dotenv.config();

await loadEnv({
  clientId: process.env.KEYNEST_CLIENT_ID,
  clientSecret: process.env.KEYNEST_CLIENT_SECRET,
  privateKey: process.env.PRIVATE_KEY,
});

// Import code that reads your secrets only after loadEnv has finished.
await import("./server.js");
```

## Commands

Run these from the root of the repository.

| Command            | What it does                            |
| ------------------ | --------------------------------------- |
| `pnpm dev`         | Starts the apps and watches for changes |
| `pnpm build`       | Builds everything                       |
| `pnpm lint`        | Runs ESLint                             |
| `pnpm check-types` | Checks the TypeScript types             |
| `pnpm format`      | Formats the code with Prettier          |
| `pnpm db:generate` | Creates a migration from the schema     |
| `pnpm db:migrate`  | Applies migrations                      |
| `pnpm db:studio`   | Opens Drizzle Studio                    |
