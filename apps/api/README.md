# ArcanaMirror API

NestJS API for authentication, tarot catalog browsing, readings, and saved
history. PostgreSQL access is managed through Prisma.

## Commands

```bash
pnpm install
pnpm run start:dev
pnpm run build
pnpm run start:prod
pnpm run lint
```

Database commands are run from the repository root:

```bash
pnpm prisma:generate:api
pnpm prisma:migrate:deploy:api
```

Environment variables are documented in `.env.example`. Local and production
environment files are intentionally excluded from Git.
