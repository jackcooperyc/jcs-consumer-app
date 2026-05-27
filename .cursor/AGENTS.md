# CŪPR — Cursor Agent Configuration

ECC trimmed for this repo's **TypeScript + Next.js** stack. Full ECC catalog: see `.cursor/ecc-trim-manifest.json` and `skill-library` skill.

## Project instructions

**Read [`../AGENTS.md`](../AGENTS.md) first** — project-specific routes, content SSOT, commands, and conventions.

## Installed agents (21)

| Agent | Use when |
|-------|----------|
| planner | Complex features, refactoring |
| architect / code-architect | System design decisions |
| tdd-guide | New features, bug fixes |
| code-reviewer / typescript-reviewer | After writing code |
| security-reviewer | Auth, API routes, secrets |
| build-error-resolver | Build or type errors |
| e2e-runner | Critical user flows |
| a11y-architect | UI components, accessibility |
| seo-specialist | Marketing pages, metadata |
| doc-updater | Documentation updates |
| refactor-cleaner | Dead code cleanup |
| performance-optimizer | Bundle size, render perf |
| pr-test-analyzer | PR test coverage review |
| silent-failure-hunter | Swallowed errors, bad fallbacks |
| docs-lookup | Library/framework API questions |

## Core principles

1. **Test-first** — run `npm run test` from repo root; expand coverage on critical paths
2. **Security-first** — validate inputs at API boundaries; no hardcoded secrets
3. **Immutability** — return new objects, never mutate in place
4. **Content SSOT** — edit `cupr_app/content/` before `view.tsx` copy

## Workflow

1. Plan complex work → **planner**
2. Write tests → **tdd-guide**
3. Implement in `cupr_app/`
4. Review → **code-reviewer** + **typescript-reviewer**
5. Verify: `npm run lint && npm run test && npm run build`

## Off-stack needs

For Django, Go, Rust, Kotlin, etc., see `.cursor/skills/skill-library/SKILL.md` or reinstall via `configure-ecc`.
