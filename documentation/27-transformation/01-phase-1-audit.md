# Phase 1 — Repository & Baseline Audit

**Date:** 2026-12-29
**Branch:** `feat/beyond-flagship-transformation` (branched from `main` at `4d28536`)
**Author identity configured in repo:** `Dulshan Siriwardhana <dulshansiriwardhana70@gmail.com>`
**Method note:** All metrics below were measured locally on this machine. No scores or numbers are estimated or invented. Where host load or tooling constraints affected a measurement, that condition is stated explicitly.

---

## 1. Repository, Git and runtime baseline

- **Local Git state before work:** clean working tree on `main` at commit `4d28536 feat(3d): add interactive capability universe with R3F`.
- **Remote:** `origin` = `https://github.com/BEYO-ND/beyond-software-creation.git`. Local ref `origin/main` is `[gone]`. `git ls-remote --heads origin` returned zero branches, and `gh api repos/BEYO-ND/beyond-software-creation` reported a public repository with `size: 0`, `default_branch: "main"`, and an empty branch list. The GitHub remote is therefore an **empty placeholder repository**, not a mirror of local `main`.
- **Runtime toolchain:**
  - System `node` on `PATH` is **v20.16.0**, which fails Tailwind CSS 4 (`magic-string` ESM error). All commands in this transformation use Node **v22.17.0** (`$HOME/.nvm/versions/node/v22.17.0/bin`).
  - `package.json` scripts use `next dev --webpack` and `next build --webpack` (kept per `README.md` and existing setup).
  - Browser for QA: `/usr/bin/google-chrome` (Chrome 154), headless via `chrome-launcher` / `playwright-core` in external QA tooling under `/tmp/opencode/qa-tools` (not added to app dependencies).
- **Owner's live processes preserved:**
  - The owner has `next dev --webpack` running on **port 3000** using `.next/` in the main working directory. It was never stopped.
  - Baseline production build and server were run in an isolated detached worktree (`/tmp/opencode/baseline-wt`, detached at `4d28536`, `node_modules` symlinked) on **port 3101**.
  - `next.config.ts` gained `distDir: process.env.NEXT_DIST_DIR || ".next"` and `.gitignore` gained `.next-*/` so subsequent verification builds in the main worktree can use `NEXT_DIST_DIR=.next-prod` without clobbering `.next/`. Default behaviour (`.next`) is unchanged.

## 2. Architecture inventory

- **Framework:** Next.js `16.5.3` (App Router, webpack build, React `19.3.1`, strict TypeScript `5.9.3`).
- **Styling:** Tailwind CSS `4.3.5` via `@tailwindcss/postcss`, custom `@theme` tokens and component classes in `app/globals.css` (399 lines).
- **3D:** `three` `^0.187.0` and `@react-three/fiber` `^9.8.2`, used by `components/universe/universe-scene.tsx` (`Canvas` + `useFrame`, icosahedron core + Fibonacci-sphere division nodes) and mounted by `components/universe/universe-section.tsx`.
- **Fonts:** `Inter`, `Space_Grotesk`, `JetBrains_Mono` (`latin`) and `Noto_Sans_Sinhala` (`sinhala`, weights 400/500/600) via `next/font/google`, all attached to `<html>` and therefore all preloaded on every page.
- **Security headers (preserved):** `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, restrictive `Permissions-Policy`, `X-Frame-Options: DENY`, `poweredByHeader: false`, `reactStrictMode: true`.

### Existing routes (baseline `next build --webpack`)

14 static pages prerendered: `/`, `/_not-found`, `/philosophy`, `/engineering`, `/industries`, and 8 SSG division pages under `/engineering/[slug]`.

| Route | File | Data source | Notes |
| --- | --- | --- | --- |
| `/` | `app/page.tsx` | inline + `lib/site.ts` | Hero (`HeroVisual` SVG orbits), R3F `UniverseSection`, identities, divisions grid, industries list, 3-step approach, trust list, CTA |
| `/philosophy` | `app/philosophy/page.tsx` | inline | 3 movements + 8 brand attributes via `PageHeader` |
| `/engineering` | `app/engineering/page.tsx` | `divisions` | Grid of 8 divisions |
| `/engineering/[slug]` | `app/engineering/[slug]/page.tsx` | `divisions` | SSG for 8 slugs; 11-field data model (`mandate`, `problems`, `capabilities`, `solutions`, `technologies`, `integrations`, `workflows`, `demonstrations`, `research`); explicit "documented engineering abilities, not claims of delivered client work" disclaimer |
| `/industries` | `app/industries/page.tsx` | `industries` | 12 industries (`slug`, `name`, `summary`), honest non-client framing |
| `/_not-found` | `app/not-found.tsx` | inline | Basic 404 |

### Functionality and brand rules that must be preserved

1. **All existing URLs** (`/`, `/philosophy`, `/engineering`, `/engineering/[slug]` for all 8 slugs, `/industries`) — English stays unprefixed, Sinhala moves to `/si/...` per `documentation/17-internationalization/language-strategy.md` and ADR-011.
2. **All 8 division slugs** (`enterprise-platforms`, `digital-products`, `intelligence-automation`, `cloud-infrastructure`, `data-connected-systems`, `integration-engineering`, `cybersecurity`, `research-emerging-technology`), their rich capability framing, and the explicit honesty disclaimer ("documented engineering abilities, not claims of delivered client work"). Proposed demonstrations must also be labelled as concepts rather than live public demos.
3. **All 12 industry slugs** and honest non-client industry framing.
4. **Official logo protection rules** (`documentation/02-brand-identity/logo-usage.md`): never draw/recreate/recolour/distort/extrude/add glow to the logo; clear space ≥ max(counter, cap height); full lockup ≥ 120 px wide digital; symbol ≥ 24 px; logo in UI chrome rather than floating inside busy 3D scenes; reversed/light logo on Void backgrounds.
5. **Bilingual strategy:** English `/...`, Sinhala `/si/...`, `hreflang` for `en`, `si`, `x-default`, path-preserving switcher with announced state change, Sinhala line-height 1.75–1.9, no uppercase or letter-spacing on Sinhala, no faux italic, Latin only for technical identifiers/product names with Sinhala explanation where needed, native human review recorded as a pre-launch governance requirement (`sinhala-content-guidelines.md` §8).
6. **Governance:** never invent clients, testimonials, revenue/outcome metrics, founding facts, addresses, phones, emails, social handles, awards or domains.

## 3. Measured baseline performance (Lighthouse 12.8.2)

Measured against isolated production server `http://localhost:3101` using `lighthouse@12.8.2` on Chrome 154 headless with SwiftShader (`--use-gl=angle --use-angle=swiftshader`), default Lighthouse mobile throttling (simulated/apply 4× CPU slowdown, mobile 412×823 @ DPR 1.75) and desktop preset (40 ms RTT, 10,240 Kbps throughput, 1× CPU, 1350×940).

**Host load caveat (recorded honestly):** the machine has 8 logical CPUs and during baseline runs had `load average` ≈ **6.3–7.9** (other owner processes were running concurrently: a C++ `beyonder_server` consuming ~38% CPU, desktop Chrome, Airflow checks, and `next dev`). Non-home pages show very large `"Unattributable"` long tasks (e.g. an 8,016 ms `"Unattributable"` long task and `9,181 ms` main-thread `"Other"` work on `/philosophy` with zero Three.js loaded), which indicates host scheduling stalls in addition to real JS work. For fair before/after comparison we also re-measure baseline alongside final builds and record host load at measurement time.

| Route / preset | Perf | A11y | Best Practices | SEO | LCP | FCP | CLS | TBT | SI | JS transfer | Font transfer | Total transfer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` mobile | **44** | 100 | 96 | 100 | 4.6 s | 1.9 s | 0 | 18,750 ms | 10.6 s | 390.8 KB | 237.1 KB | 646.4 KB |
| `/` desktop | **59** | 100* | 96 | 100 | 1.0 s | 0.5 s | 0 | 12,250 ms | 5.9 s | 391.5 KB | 237.1 KB | 647.1 KB |
| `/philosophy` mobile | **52** | 100 | 96 | 100 | 4.4 s | — | 0 | 10,360 ms | — | 144.1 KB | 237.1 KB | 395.3 KB |
| `/engineering` mobile | **45** | 100 | 96 | 100 | 4.7 s | — | 0 | 4,150 ms | — | 144.8 KB | 237.1 KB | 396.8 KB |
| `/engineering/enterprise-platforms` mobile | **54** | 100 | 96 | 100 | 4.1 s | — | 0 | 5,140 ms | — | 144.8 KB | 237.1 KB | 396.4 KB |
| `/industries` mobile | **56** | 100 | 96 | 100 | 3.8 s | — | 0 | 7,390 ms | — | 144.8 KB | 237.1 KB | 396.1 KB |

\* The desktop `/` run flagged `label-content-name-mismatch` (see §5), although the category score rounded/reported as 100 in one run (`a11yFailures` included `label-content-name-mismatch` on desktop).

Raw Lighthouse JSON reports are stored outside the repo in `/tmp/opencode/baseline/lh-*.json` (kept out of Git to avoid multi-megabyte generated artifacts).

### Baseline bundle & build sizes

- Total `static/` JS across all chunks in `.next`: **1,887,568 bytes** (uncompressed on disk); CSS: **36,798 bytes**.
- Home initial script transfer: **~391 KB** (Three.js + R3F loaded eagerly once `UniverseSection` mounts on page load, without viewport intersection gating or idle scheduling).
- Fonts: **237.1 KB** transferred on *every* route (4 preloaded `<link rel="preload" as="font">` tags in SSR `<head>`, including Sinhala font preloaded on English-only pages).

## 4. Baseline DOM, layout and screenshot capture

Captured with Playwright at `1440×900` (desktop) and `390×844` (mobile) on `/`, `/philosophy`, `/engineering`, `/engineering/enterprise-platforms`, `/industries`, `/nonexistent-page`:

- Horizontal overflow (`scrollWidth - innerWidth`): **0 px** on every route at both viewports.
- `<h1>` count: **1** on every route (including 404).
- Page body height on `/`: **6,584 px** desktop, **9,519 px** mobile (long single-stream card/section stacking).
- Home desktop had **1 console error** (`Failed to load resource: ... 404`), and Lighthouse identified the failing URL as **`http://localhost:3101/favicon.ico`** (no favicon existed).
- 404 route returned expected HTTP 404 and console resource log.
- Screenshots are stored in `/tmp/opencode/baseline/` (external to repo).

**Vision tooling limitation (disclosed):** the active agent model cannot ingest image inputs directly (`read` on PNG returns `this model does not support image input`), and native `tesseract` was not installed. Visual inspection therefore combines:
1. **RapidOCR** (installed in isolated venv `/tmp/opencode/ocr-venv`) for text-in-image recognition;
2. **Braille Unicode raster rendering** (2×4 dot cells via PIL/numpy) for inspecting geometry, composition, logo forms and letterforms;
3. **Exhaustive Playwright DOM geometry, computed-style contrast, focus, accessibility-tree and overlap checks** on rendered pages.

This method is used consistently and reported transparently rather than claiming human-eye review.

## 5. Baseline defects and gaps to fix

| ID | Finding | Evidence | Target phase |
| --- | --- | --- | --- |
| B-01 | Domain ownership falsehood / hardcoded `beyond.lk` | `app/layout.tsx` `metadataBase: new URL("https://beyond.lk")` and `lib/site.ts` `siteUrl = "https://beyond.lk"`. Live `https://beyond.lk` is an **unrelated WooCommerce shop** ("beyond.lk – Where Choices Go Beyond"). Overridden by master prompt C-01 update: use `NEXT_PUBLIC_SITE_URL` with localhost fallback. | Phase 4 |
| B-02 | Official logo absent in UI; text stand-in | `components/site-header.tsx` comment `{/* Text wordmark placeholder: the official logo will replace this. */}` and `<span>{siteName}</span>`; footer text wordmark. | Phase 4 |
| B-03 | WCAG 2.5.3 Label in Name mismatch on logo link | `<a aria-label="BEYO.ND home" ...>` wraps visible text `BEYO.ND N-DIMENSIONAL` — visible text is not in accessible name (`label-content-name-mismatch`). | Phase 4 / Phase 8 |
| B-04 | Missing favicon → console 404 on every page | Lighthouse network log `404 http://localhost:3101/favicon.ico` → `errors-in-console` fails Best Practices (96 on every page). | Phase 4 |
| B-05 | Font over-preloading (237 KB on every page) | 4 preloaded woff2 files including `Noto_Sans_Sinhala` on English-only pages and `JetBrains_Mono` for small labels. | Phase 10 |
| B-06 | Eager R3F/Three mount & hydration cost on home | `UniverseSection` mounts `<Canvas>` immediately on `useEffect` without `IntersectionObserver` viewport gating; home initial JS ~391 KB, TBT 18,750 ms mobile. | Phase 5 / Phase 10 |
| B-07 | High main-thread stalls & script evaluation under throttling | `696` Next router chunk ~238.7 KB raw / 66 KB gzip with 2.1–5.8 s scripting in baseline traces; non-home pages also suffer large `"Unattributable"` stalls under host load. | Phase 10 (verify with matched host-load measurements) |
| B-08 | Weak mobile navigation & desktop dropdown structure | `<details><summary>` dropdown on mobile (no focus trap, no Escape handler, stays open on route change, no modal scrim, narrow 256 px menu); only 3 primary nav links + no active route indicator; no mega/grouped navigation. | Phase 8 |
| B-09 | i18n absent despite Sinhala font loaded | All copy hardcoded in English in pages/components; `lang="en"` static; no `/si` routes, no `hreflang`, no persistence, no switcher. | Phase 9 |
| B-10 | Missing required pages & route states | Missing `/about`, `/solutions`, `/technologies`, `/projects`, `/projects/[slug]`, `/process`, `/contact`, `/privacy`, `error.tsx`, `loading.tsx`, localized 404, `sitemap.ts`, `robots.ts`, OG images, canonical/hreflang metadata, JSON-LD. | Phases 6–9 |
| B-11 | No project portfolio or case studies | Real internal projects exist in the workspace/sibling org repos (Beyonder, Beyond Security, Hospitality ERP, beyo.ed) but none are presented, and no honest lifecycle/status labelling exists. | Phase 6–7 |
| B-12 | No enquiry form or backend | No contact/inquiry form, no validation, no API route, no delivery integration. Must be real backend delivery and **never fake success**. | Phase 7 |
| B-13 | No automated test suite | `package.json` has no `test` script and no unit/integration tests. | Phase 11 |
| B-14 | Homepage narrative order mismatch | Current order omits solutions, technology ecosystem, featured projects, 9-stage methodology and inquiry; hero headline is generic "Beyond dimensions." rather than value-led business engineering direction; capabilities presented primarily as cards/list rather than a non-card interactive architecture map. | Phase 6 |

## 6. Audit conclusion

The existing codebase is clean, strictly typed, security-headered, fast to build (baseline `next build --webpack` passed in ~88 s isolated with cold cache), has zero horizontal overflow at 390/1440 px, and has strong baseline document structure (`h1` count, skip link, semantic lists). However, it behaves like an early brand skeleton: a placeholder text wordmark instead of the official mark, a wrongly assumed domain, missing favicon, heavy R3F hydration on home, 237 KB of font preloads on every route, English-only hardcoded content, very limited navigation, and none of the portfolio, methodology, solutions, technology, contact/enquiry or SEO surfaces required for an enterprise digital flagship. Phase 2 research and Phase 3 creative direction build directly on this evidence.
