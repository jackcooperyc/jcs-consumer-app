---
name: skill-library
description: Searchable index of off-stack ECC skills removed from this repo trim. Use when you need Django, Laravel, Go, Rust, Kotlin, Swift, or other stacks not active in cupr_app. Reinstall full ECC via configure-ecc if needed.
origin: ECC
---

# Skill Library (Off-Stack Reference)

This repo was trimmed to **TypeScript + Next.js** surfaces. The skills below are not installed locally but remain available through full ECC reinstall (`configure-ecc` skill) or upstream `ecc-universal`.

## When to use this router

- User asks about Django, Laravel, Spring Boot, Go, Rust, Kotlin, Swift, Flutter, C++, Perl, etc.
- Task clearly requires an off-stack framework not present in `cupr_app/`

## Active stack (installed — use these first)

| Need | Skill |
|------|-------|
| React/Next UI | `frontend-patterns`, `frontend-design`, `nextjs-turbopack` |
| API routes | `backend-patterns`, `api-design` |
| Tests | `tdd-workflow`, `e2e-testing` |
| Security | `security-review`, `security-scan` |
| Docs lookup | `documentation-lookup` |
| Investor/marketing copy | `investor-materials`, `article-writing`, `content-engine` |

## Off-stack library (not installed)

Grouped by trigger keywords. Reinstall ECC or fetch upstream skill if needed.

### Python / Django
`django-patterns`, `django-tdd`, `django-security`, `django-verification`, `python-patterns`, `python-testing`

### PHP / Laravel
`laravel-patterns`, `laravel-tdd`, `laravel-security`, `laravel-verification`, `laravel-plugin-discovery`

### Java / Spring
`springboot-patterns`, `springboot-tdd`, `springboot-security`, `springboot-verification`, `java-coding-standards`, `jpa-patterns`

### Go
`golang-patterns`, `golang-testing`

### Rust
`rust-patterns`, `rust-testing`, `cpp-coding-standards`, `cpp-testing`

### Kotlin / Android
`kotlin-patterns`, `kotlin-testing`, `kotlin-coroutines-flows`, `kotlin-ktor-patterns`, `kotlin-exposed-patterns`, `android-clean-architecture`, `compose-multiplatform-patterns`, `dart-flutter-patterns`

### Swift / Apple
`swiftui-patterns`, `swift-concurrency-6-2`, `swift-actor-persistence`, `swift-protocol-di-testing`, `liquid-glass-design`, `foundation-models-on-device`

### Data / infra
`postgres-patterns`, `database-migrations`, `clickhouse-io`, `nestjs-patterns`, `dotnet-patterns`, `bun-runtime`, `mcp-server-patterns`

### Domain-specific
`hipaa-compliance`, `healthcare-phi-compliance`, `defi-amm-security`, `evm-token-decimals`, `llm-trading-agent-security`, `perl-patterns`, `perl-security`, `perl-testing`

## Restore full install

Run the `configure-ecc` skill interactively, or:

```bash
npx ecc-universal install --target cursor-project
```

See `.cursor/ecc-trim-manifest.json` for what this repo keeps vs removed.
