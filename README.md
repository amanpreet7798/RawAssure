# Retail Ops

Phase 1: secure role-based foundation for retail-display transport and installation operations.

## Local setup

1. Install Node.js 20+ and PostgreSQL 15+.
2. Copy `.env.example` to `.env`, then set `DATABASE_URL` and a 32+ character `SESSION_SECRET`.
3. Run `pnpm install`, `pnpm prisma:generate`, `pnpm prisma:migrate`, then `pnpm prisma:seed`.
4. Run `pnpm dev` and open `http://localhost:3000`.

Development-only accounts created by the seed script:

- `admin.seed@retailops.local` / `ChangeMe123!`
- `installer.seed@retailops.local` / `ChangeMe123!`

Change those credentials immediately outside local development.
