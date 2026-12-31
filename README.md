# ZimLearn Backend API (Phase 1)

Node.js + Express + TypeScript modular monolith backed by **MySQL 8 (InnoDB)**.

## Quick Start

```bash
cp .env.example .env
npm install
npm run dev
```

Health check: `GET http://localhost:4000/api/v1/health`

## Folder Structure

```text
src/
├── config/          # Environment & service configs
├── middlewares/     # Auth, RBAC, validation, error handler
├── modules/         # Domain modules (auth, users, grades, subjects, chapters, lessons, progress, examinations, reports, notifications, audit-logs)
├── services/        # SMS, object storage, video CDN integrations
├── utils/           # Shared helpers
├── app.ts
└── server.ts
```

## Scripts
- `npm run dev` — Start dev server with watch mode
- `npm run build` — Compile TypeScript to `dist/`
- `npm run typecheck` — Type-check without emitting
- `npm start` — Run compiled production build
