# BEYO.ND – N-DIMENSIONAL

Public website for **BEYOND Software Creation**, a bilingual (English/Sinhala)
flagship site. The canonical origin is configured via `NEXT_PUBLIC_SITE_URL`
(default `http://localhost:3000`). **Never** hard-code or document the domain
`beyond.lk` — it belongs to an unrelated live shop.

This is the implementation of the documented foundation in
[`documentation/`](documentation/DOCUMENTATION_INDEX.md). It is built in
phases; the current increment covers the bilingual flagship (routes,
design system, enquiries, SEO, QA).

## Requirements

- **Node.js ≥ 22.12** (Tailwind CSS 4 loads an ESM-only dependency that
  fails on Node 20's CommonJS loader). If you use nvm:
  `export PATH="$HOME/.nvm/versions/node/v22.17.0/bin:$PATH"`
- npm 9+

## Getting started

```bash
export PATH="$HOME/.nvm/versions/node/v22.17.0/bin:$PATH"
npm install
npm run dev
```

Open <http://localhost:3000>.

Routing: the English site is served at `/` (and `/en` returns a 301 to `/`),
the Sinhala site at `/si`. The language is chosen by the visitor; a stored
preference is never used to force a redirect.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server (webpack) |
| `npm run build` | Production build (webpack) |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript strict check |
| `npm test` | Unit/integration tests (node test runner) |

`dev`, `build` and `start` pass `--webpack` (via `next.config.ts` /
`next build --webpack`). To build into an isolated directory without touching
a running `next dev` output:

```bash
NEXT_DIST_DIR=.next-prod npm run build
```

## Environment notes

- **`NEXT_PUBLIC_SITE_URL`** — the public origin used for
  `metadataBase`, canonical URLs, sitemap and robots. It must be an
  `http(s)` URL on a hostname other than `beyond.lk`; any invalid or
  `beyond.lk` value falls back to `http://localhost:3000` (the site never
  uses `beyond.lk`).
- **Enquiry delivery** (optional): `ENQUIRY_WEBHOOK_URL` (preferred) or
  `RESEND_API_KEY` + `ENQUIRY_TO_EMAIL` (+ optional `ENQUIRY_FROM_EMAIL`).
  With no delivery provider configured, `POST /api/enquiries` honestly
  returns `503 ENQUIRY_DELIVERY_UNCONFIGURED`; the contact form shows a
  "Not sent" state and offers Copy/Download draft fallbacks.

## Stack direction

Next.js (App Router) · React · TypeScript (strict) · Tailwind CSS 4 with
BEYO.ND design tokens. See the ADRs in
[`documentation/15-technical-architecture/architecture-decision-records/`](documentation/15-technical-architecture/architecture-decision-records/).

## Current scope

- [x] Toolchain: Next.js 16, React 19, TypeScript strict, Tailwind 4
- [x] Design tokens (BEYO.ND visual grammar)
- [x] Bilingual routes: `/` (EN) and `/si` (SI); `/en` → 301
- [x] 23 locale-neutral routes (46 localized URLs in the sitemap)
- [x] Enquiry form (client + server validation, honest 503/429/502 handling)
- [x] Legal pages (`/privacy`), contact, process, about, solutions,
      technologies, projects
- [ ] Official BEYO.ND logo assets and formal brand sign-off (owner pending)

## Documentation

Start at [`documentation/PROJECT_OVERVIEW.md`](documentation/PROJECT_OVERVIEW.md)
or the [documentation index](documentation/DOCUMENTATION_INDEX.md).
