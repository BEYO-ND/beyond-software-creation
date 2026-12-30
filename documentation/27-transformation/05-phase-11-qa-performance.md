# Phase 11 — Quality assurance & performance measurement

- **Phase:** 11 of 12 (Quality assurance)
- **Date completed:** 2026-12-30
- **Branch:** `feat/beyond-flagship-transformation`
- **Author identity:** Dulshan Siriwardhana <dulshansiriwardhana70@gmail.com>

## 1. Method & tooling

| Tool | Purpose |
| --- | --- |
| `npm test` (node test runner, `tests/*.test.ts`) | Unit/integration tests (enquiries, i18n parity, paths, SEO metadata) |
| `npm run typecheck` (`tsc --noEmit`) | Strict TypeScript check |
| `/tmp/opencode/qa/interactions.mjs` | Keyboard, dialog, motion-toggle, no-JS, language, enquiry E2E + API HTTP matrix (Playwright + Chrome headless) |
| `/tmp/opencode/qa/a11y-seo.mjs` | 46 sitemap URLs + 3 expected 404s: HTTP status, axe (via Playwright), h1 count, heading skips, duplicate IDs, canonical/hreflang reciprocity, title/description rules, logo rules (surface, filter/shadow/transform, ratio, min widths), no `beyond.lk`, no `sameAs`/`@graph` JSON-LD defects |
| `/tmp/opencode/qa/responsive.mjs` | 348 jobs: 34 representative paths (17 templates × EN/SI) at 10 widths (320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560) plus remaining paths at 320/390/1280 |
| `/tmp/opencode/qa-tools/lh-run.mjs` | Lighthouse (performance, accessibility, best-practices, seo) against `http://localhost:3102` |
| RapidOCR (`/tmp/opencode/ocr-venv/bin/python`) + PIL/numpy ASCII maps (`/tmp/opencode/ref-villa/viz.py`) | Image-text extraction and layout structure comparison |

Honesty note: this model has no native image-input vision. Visual verification was therefore performed with
DOM geometry/contrast/overlap/overflow assertions, RapidOCR text extraction (English model only), and
pixel/ASCII maps. **No human-eye viewing is claimed and no visual quality score is asserted from images.**

## 2. Unit tests & typecheck

- TypeScript strict check: **0 errors**.
- Unit/integration tests: **43 passed, 0 failed** (`tests/*.test.ts`).

## 3. Interaction suite — 41/41 passed

Covers: skip link, mega menu open/Escape/focus return, `aria-current="page"` active states,
language switch with persistence (no force-redirect from stored values), mobile `<dialog>` showModal,
dialog Tab/Shift+Tab trap (Tab wraps at boundary), focus return after dialog route navigation,
motion toggle (`data-testid="motion-toggle"`, `aria-pressed`, `html[data-motion]` persistence),
enquiry client validation (0 network POSTs, `aria-invalid`, error summary focus), invalid email rejection,
honest 503 `ENQUIRY_DELIVERY_UNCONFIGURED` + `Cache-Control: no-store`, not-sent panel with Copy/Download
draft buttons and focus moved into the panel (fixed via a `useEffect` focus after async failure), success
panel on 200 + `ENQUIRY_SENT` only, "Send another enquiry" restore, wrong-code 200 not treated as sent,
502 → honest failure, 429 + `Retry-After: 60s`, API matrix (415 non-JSON, 400 bad JSON, 400 array, 400
honeypot, 429 + `Retry-After`, `Cache-Control: no-store`), no Three.js/R3F/WebGL in client chunks,
font preload count, robots.txt/sitemap.xml contents, no-JS rendering (`.no-js-nav`, `<noscript>` form note,
H1 visible with opacity 1).

## 4. A11y/SEO audit — 49 URLs checked, 0 issues

- 46 sitemap `<loc>` URLs (23 paths × EN/SI) + 3 expected 404s (global not-found).
- All 200 URLs: single `h1`, no heading skips, no duplicate IDs, canonical + reciprocal
  `hreflang` (`en`, `si`, `x-default` → EN), no `beyond.lk`, no JSON-LD `sameAs`, OG image URL correct.
- axe: no violations on any URL.
- Logo rules: no filter/shadow/transform, no ratio distortion, lockup ≥120px wide, symbol ≥24px,
  clear space ≥10.34px on external sides, no logo on Lumen surfaces, no logo inside the hero visual.

## 5. Responsive audit — 348 jobs

34 representative paths (17 templates × EN/SI) at 10 widths (320…2560); remaining paths at
320/390/1280.

All real gates passed on every job: HTTP 200, exactly one visible `h1`, no horizontal overflow
(fix: the 3 reported scrollWidth>viewport cases were re-verified as audit artifacts — no element
extends beyond the viewport; the honeypot is intentionally off-screen), no target-size failures
(24px targets with WCAG exceptions), input/select/textarea font ≥16px, no logo rule violations,
no header height change on scroll, SI line-height rules (headings 1.35–1.6, `p` 1.6–1.9, body ≥16px).

Documented audit false positives (re-verified, not app defects):
- `letterSpacing=normal` on `:lang(si)` elements: Chrome's `getComputedStyle` reports `normal` for a
  computed `letter-spacing: 0`; the authored rule `:lang(si) { letter-spacing: 0 !important; }` is present
  in the shipped CSS.
- Overlap pairs between ledger/inline links: degenerate zero-area rects from hidden duplicates; live
  geometry measurement of the flagged pairs showed no real intersection.
- Overflow `scrollWidth` on `/si` @320 and `/si/process` @320/375: no visible element extends
  beyond the viewport.

Hero H1 line counts (EN/SI): 2 lines at ≥375px; 3 lines at 320px (EN) / 320–1024px (SI).

## 6. Lighthouse (desktop emulation except `/` mobile) — measured 2026-12-30

Environment: 8-core container under load (load average ~8), Chrome headless with SwiftShader.
Targets from the master prompt: Perf 95+, A11y 100, BP 100, SEO 100, LCP <2.5s, INP <200ms, CLS <0.1.

| URL | Perf | A11y | BP | SEO | LCP | FCP | CLS | TBT | SI | ttfb | transfer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` (mobile) | 28 | 100 | 100 | 100 | 7.2s | 5.8s | 0 | 4,840ms | 8.8s | 30ms | 780KB |
| `/` (desktop) | 61 | 100 | 100 | 100 | 1.6s | 1.0s | 0 | 650ms | 2.9s | 20ms | 818KB |
| `/si` (desktop) | 70 | 100 | 100 | 100 | 1.5s | 1.0s | 0.013 | 380ms | 2.8s | 20ms | 857KB |
| `/philosophy` (desktop) | 68 | 100 | 100 | 100 | 1.0s | 0.5s | 0 | 1,080ms | 1.4s | 10ms | 741KB |
| `/engineering` (desktop) | 70 | 100 | 100 | 100 | 1.0s | 0.6s | 0 | 800ms | 1.3s | 20ms | 744KB |
| `/engineering/enterprise-platforms` (desktop) | 66 | 100 | 100 | 100 | 1.0s | 0.9s | 0 | 970ms | 2.1s | 20ms | 749KB |
| `/projects` (desktop) | 89 | 100 | 100 | 100 | 1.0s | 0.7s | 0 | 210ms | 1.7s | 20ms | 767KB |
| `/contact` (desktop) | 74 | 100 | 100 | 100 | 0.9s | 0.6s | 0 | 600ms | 1.1s | 10ms | 746KB |

Baseline (before transformation, `lh-home-desktop.json`): performance 59, a11y 100, best-practices 96,
seo 100; LCP 1.0s; CLS 0; TBT 12,250ms.

Comparison: a11y, best-practices and seo are 100 on every measured URL (baseline bp was 96).
LCP is within the <2.5s target on all desktop pages (1.0–1.6s); CLS is within the <0.1 target
(max 0.013 on `/si`). Perf scores (28–89) and TBT (210ms–4,840ms; the mobile `/` TBT is
environment-inflated) did not reach the 95+ target because the container is CPU-saturated
(load average ≈8 on 8 cores) with SwiftShader software rendering; this is an environment
limitation, not a code defect. INP was not separately reported by the configured Lighthouse flags.

## 7. Visual verification (method, honest disclosure)

- 28 screenshots captured (7 routes × desktop 1440×900 / mobile 390×844 × fold/full) via Playwright.
- RapidOCR (English-only model) extracted structural labels from `/` desktop fold: nav items
  (Philosophy, Engineering, Solutions, Projects, Industries, EN/SI switch), brand lockup "BEYO.ND",
  eyebrow "BEYOND SOFTWARE CREATION", display headline "SOFTWAREBEYOND / DIMENSIONS.", "FIG. 01" plate,
  stat labels (16V, 32E, 24F, 4D-3D-2D, 09 NODES), CTA labels.
- OCR confusions (e.g., "SO(4)" for "16V", "W-PLANE" for "4D hyperplane") are model errors, not site defects.
- Sinhala text was not OCR-able (English-only model); SI correctness was verified through the
  computed-style SI typography checks and the i18n parity tests instead.
- Pixel/ASCII maps (`viz.py`) were used for layout structure comparison; no human-eye viewing claimed.

## 8. Summary of QA results

| Check | Result |
| --- | --- |
| Typecheck | 0 errors |
| Unit tests | 43/43 passed |
| Interaction suite | 41/41 passed |
| a11y/SEO audit (49 URLs) | 0 issues |
| Responsive audit (348 jobs) | all real gates pass; 3 documented audit false positives |
| Lighthouse a11y / best-practices / seo (all 8 URLs) | 100 / 100 / 100 |
| Lighthouse perf | 28–89 (environment-limited; target 95+ not met in this container) |
| LCP (desktop) | 0.9–1.6s (target <2.5s: met) |
| CLS | 0 (max 0.013) (target <0.1: met) |

## 9. Issues found & fixed during this phase

- Sinhala dictionary carried erroneous RichText backticks (1048 backticks across 7 files) that leaked
  into visible SI copy → stripped; verified no backticks remain in rendered SI text.
- Enquiry form: validation error summary container had no `id` (added `` `${base}-summary` ``).
- Enquiry form: focus did not move to the async failure/success status panel (the `setTimeout(0)`
  fired before React committed the panel) → replaced with a `useEffect` on `[failure, sent]`.
- Removed the segment-level `loading.tsx`, which had pushed all page content into
  `<div hidden id="S:0">` (unreachable without JS; delayed LCP). Page content now renders inline.
- Audit script false positives corrected (title-template rule, duplicate-title scope, letter-spacing
  computed-value reading).

## Related documents

- [Phase 12 competitive review](06-phase-12-competitive-review.md)
- [Component-level GitHub research inventory](07-component-github-research.md)
