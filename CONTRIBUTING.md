# Contributing to CŪPR

## Getting started

1. Clone the repo and install app dependencies:
   ```bash
   npm run install:app
   ```
2. Copy `cupr_app/.env.example` to `cupr_app/.env.local` and configure as needed.
3. Run the dev server: `npm run dev` (from repo root) or `cd cupr_app && npm run dev`.

## Before opening a PR

From repo root (or `cupr_app/`):

```bash
npm run lint
npm run test
npm run build
```

CI runs the same checks on every push and pull request.

## Editing marketing copy

Tab labels and section copy live in **`cupr_app/content/`** — edit there first, not in individual `view.tsx` files.

- `content/tabs.ts` — sidebar tab IDs, titles, and eyebrows
- `content/integrations.ts` — integration card copy

Tab `id` values are a **stable contract** between `content/tabs.ts` and the `view.tsx` switch statements. Renaming an ID breaks routing. Tests in `cupr_app/tests/content/tabs.test.ts` lock these contracts — update tests if you intentionally change IDs.

## Route conventions

- `app/<route>/page.tsx` — metadata and server exports
- `app/<route>/view.tsx` — client UI (`'use client'`)
- Shared layout: `components/TabbedSidebarLayout.tsx`

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add BudBook Pro pricing section
fix: resolve tab keyboard navigation on mobile
docs: update ECOSYSTEM.md data pillar copy
test: lock integrations tab ID contract
```

Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`

## BudBook mock API

Local BudBook SPA development uses mock routes under `cupr_app/app/api/` and helpers in `cupr_app/lib/budbook-mock/`. Do not point mock payloads at production services.

## Agent / AI assistance

See [`AGENTS.md`](AGENTS.md) for project-specific guidance when using Cursor or Claude Code with this repo.
