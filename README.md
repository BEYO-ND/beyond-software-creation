# BEYO.ND – N-DIMENSIONAL

Public website for **BEYOND Software Creation** at `https://beyond.lk`.

This is the implementation of the documented foundation in
[`documentation/`](documentation/DOCUMENTATION_INDEX.md). It is built in phases;
the current increment is the Phase 1 shell.

## Requirements

- **Node.js ≥ 22.12** (`.nvmrc` not yet added; use Node 22 LTS)
- npm 9+ (pnpm is not installed in this environment)

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server (webpack) |
| `npm run build` | Production build (webpack) |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript strict check |

## Environment notes

- **Node 22 is required.** Tailwind CSS 4.3.x loads an ESM-only dependency
  (`magic-string`), which fails on Node 20's CommonJS loader.
- **Webpack is used instead of Turbopack** for now. Turbopack's JS sandbox
  cannot load the ESM-only `magic-string` that `@tailwindcss/node` requires,
  so `next build` and `next dev` run with `--webpack`. Revisit when the
  Tailwind/Next.js combination resolves this.

## Stack direction

Next.js (App Router) · React · TypeScript (strict) · Tailwind CSS 4 with
BEYO.ND design tokens. See the ADRs in
[`documentation/15-technical-architecture/architecture-decision-records/`](documentation/15-technical-architecture/architecture-decision-records/).

## Current scope

- [x] Toolchain: Next.js 16, React 19, TypeScript strict, Tailwind 4
- [x] Design tokens (provisional palette pending the official logo)
- [x] Site shell: header, footer, page primitives
- [ ] Home, Philosophy, Engineering, Industries pages
- [ ] English/Sinhala routing (`/`, `/si/`)
- [ ] CMS (Payload), enquiries, legal pages

The official BEYO.ND logo is **not yet supplied**. The header uses a plain text
wordmark as a placeholder; no logo has been recreated.

## Documentation

Start at [`documentation/PROJECT_OVERVIEW.md`](documentation/PROJECT_OVERVIEW.md)
or the [documentation index](documentation/DOCUMENTATION_INDEX.md).
