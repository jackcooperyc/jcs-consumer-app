# CŪPR Ecosystem

Investor- and operator-facing showcase for the CŪPR cannabis retail ecosystem:

- **Vantage** — premium consumer hardware (Lockbox / Apache 110 lineage)
- **CŪPROs** — compliance-native B2B SaaS for dispensaries and smoke shops
- **BudBook** — consumer app + budtender training (journal, social, shop, Pro)
- **BudBeat** — collaborative freestyle/media sessions

The runnable Next.js application lives in [`cupr_app/`](cupr_app/).

## Quick start

**Prerequisites:** Node.js 20+

```bash
# From repo root
npm run install:app
npm run dev

# Or from cupr_app/
cd cupr_app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts (repo root)

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Next.js dev server (`cupr_app`) |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run test` | Vitest unit/component tests |
| `npm run start` | Start production server (requires `build` first) |

## Environment variables

Copy [`cupr_app/.env.example`](cupr_app/.env.example) to `cupr_app/.env.local`:

| Variable | Purpose |
|----------|---------|
| `GEMINI_API_KEY` | Gemini AI API (AI Studio / Cloud Run) |
| `APP_URL` | Hosted app URL for OAuth and self-referential links |
| `NEXT_PUBLIC_CUPROS_APP_URL` | Live CŪPROs SaaS app URL (Navbar link) |
| `BUDBEAT_APP_ORIGIN` | BudBeat app origin for `/budbeat-app/*` proxy (prod required) |
| `DISABLE_HMR` | Set `"true"` to disable HMR (AI Studio agent edits) |

## BudBeat (optional local dev)

BudBeat runs as a separate Next.js app under `Freestyle App/budbeat/`. The showcase app reverse-proxies `/budbeat-app/*` to it via `BUDBEAT_APP_ORIGIN` (defaults to `http://127.0.0.1:3002` in development).

```bash
cd "Freestyle App/budbeat"
npm install
npm run dev   # typically port 3002
```

In another terminal, run `npm run dev` from the repo root or `cupr_app/`.

## Documentation

- [`cupr_app/README.md`](cupr_app/README.md) — app-level setup and tech stack
- [`cupr_app/docs/ECOSYSTEM.md`](cupr_app/docs/ECOSYSTEM.md) — internal product reference (not for external publication)
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — contributor workflow

## Repository layout

```
cupr_app/           Primary Next.js marketing/showcase app
Freestyle App/      BudBeat sibling app + design notes
.cursor/            Cursor agent config (trimmed to TypeScript/Next.js — see .cursor/ecc-trim-manifest.json)
```

## License

See [LICENSE](LICENSE).
