# CŪPR — Agent Instructions

Project-specific guidance for AI agents working in this repository. For generic ECC agent catalogs, see `.cursor/AGENTS.md`.

## What this repo is

A **Next.js 15 marketing/showcase app** (`cupr_app/`) for the CŪPR cannabis ecosystem. Not a monorepo framework — the product code is TypeScript/React only.

| App | Path | Port (dev) |
|-----|------|------------|
| Showcase | `cupr_app/` | 3000 |
| BudBeat | `Freestyle App/budbeat/` | 3002 |

## Where to work

- **Routes:** `cupr_app/app/<feature>/page.tsx` + `view.tsx`
- **Copy SSOT:** `cupr_app/content/tabs.ts`, `content/integrations.ts`
- **Components:** `cupr_app/components/`
- **Product context:** `cupr_app/docs/ECOSYSTEM.md` (internal — do not publish externally)

## Conventions

1. **Edit copy in `content/` first** — tab IDs are stable contracts tested in `tests/content/tabs.test.ts`.
2. **Immutable patterns** — return new objects; do not mutate props or shared state in place.
3. **Route pattern** — thin `page.tsx` (metadata), fat `view.tsx` (client UI).
4. **BudBook mock API** — `lib/budbook-mock/` + `app/api/` routes for local SPA dev; never wire mocks to production.

## Commands

From repo root:

```bash
npm run dev      # cupr_app dev server
npm run lint
npm run test
npm run build
```

## Testing expectations

- Vitest + Testing Library in `cupr_app/tests/`
- Lock tab ID contracts when changing `content/tabs.ts`
- Add tests for new API routes and non-trivial UI behavior
- Run `npm run test` before considering work complete

## Do not

- Add language-specific ECC rules/skills unrelated to this TypeScript project
- Commit large zip archives or duplicate assets under root `public/`
- Hardcode secrets — use `cupr_app/.env.local` (see `.env.example`)
- Rename tab IDs without updating `view.tsx` switches and `tests/content/tabs.test.ts`

## Related docs

- [`README.md`](README.md) — onboarding
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — PR workflow and copy-edit rules
- [`cupr_app/docs/ECOSYSTEM.md`](cupr_app/docs/ECOSYSTEM.md) — product pillars and file citations
- [`.cursor/ecc-trim-manifest.json`](.cursor/ecc-trim-manifest.json) — installed vs removed ECC surfaces
