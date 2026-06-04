# SwissPME2 SaaS

Monorepo TypeScript pour une application SaaS avec :

- `apps/web` : frontend Next.js (App Router)
- `apps/api` : backend NestJS
- `packages/db` : Prisma schema et client partagé
- `packages/config` : configurations TypeScript partagées
- `packages/shared` : types et utilitaires partagés

## Prérequis

- Node.js 20+
- pnpm 9+
- PostgreSQL

## Installation

```bash
pnpm install
cp .env.example .env
pnpm prisma:generate
```

## Développement

```bash
pnpm dev
```

Services par défaut :

- Web : <http://localhost:3000>
- API : <http://localhost:4000>

## Scripts utiles

```bash
pnpm dev            # lance web + api
pnpm dev:web        # lance uniquement Next.js
pnpm dev:api        # lance uniquement NestJS
pnpm build          # compile tous les workspaces
pnpm lint           # lance les linters
pnpm typecheck      # vérifie TypeScript
pnpm prisma:generate
pnpm prisma:migrate
pnpm prisma:studio
```

## Structure

```text
apps/
  api/              # NestJS API
  web/              # Next.js app
packages/
  config/           # tsconfig partagés
  db/               # Prisma + client
  shared/           # code partagé
```
