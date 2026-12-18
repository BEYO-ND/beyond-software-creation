# Optimization strategy

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, architects
**Last updated:** 2026-12-18
**Related requirements:** REQ-PERF-001, REQ-PERF-002, REQ-PERF-003, REQ-PERF-004

## 1. Purpose

This document defines the optimization strategy for the BEYO.ND website: SSR/SSG, RSC, code splitting, lazy loading, font optimisation, image/video optimisation, 3D optimisation, caching, edge delivery and database query optimisation.

## 2. Scope

Covers the public website initial release and later phases. Budgets are in `19-performance-and-accessibility/performance-budgets.md`; Core Web Vitals in `19-performance-and-accessibility/core-web-vitals.md`.

## 3. Rendering

- Server-rendered HTML first; essential content is never blocked behind 3D or AI.
- SSG for static content; ISR for content updated via the CMS.
- RSC reduces client JavaScript for content-only changes.

## 4. Code splitting

- Split by route and by interactive island; only interactive islands hydrate.
- Lazy-load 3D scenes, character and AI features behind capability checks and feature flags.

## 5. Font optimisation

- Self-host WOFF2; subset Latin; full Sinhala WOFF2 with unicode-range (see `02-brand-identity/typography.md`).
- Preload only above-the-fold faces; budget total font payload (see `19-performance-and-accessibility/performance-budgets.md`).

## 6. Image and video

- Serve AVIF/WebP; use srcset and sizes with responsive image components.
- Lazy-load below-the-fold media.

## 7. 3D optimisation

- LOD variants; compression (glTF, KTX2); quality tiers by device capability.
- Instancing for repeated geometry; per-route chunks; no full-resolution model on first load.
- 3D must never be the only way to access information (see `07-three-dimensional-experience/accessibility-fallbacks.md`).

## 8. Caching strategy

- CDN at the edge; cache headers for static assets; short revalidation for HTML.
- Cache keying must include locale to avoid cross-locale cache poisoning.

## 9. Database query optimisation

- Indexes on lookup keys; avoid N+1 queries; cache repeated reads in Redis.
- pgvector queries must be bounded.

## 10. Lazy loading of AI and voice

- AI and voice features load on demand and on user consent.
- No visitor data used for model training without explicit consent.

## 11. Risks

- Over-optimisation harming content quality; mitigated by budget-first approach.
- Cache key mistakes; mitigated by tests.

## 12. Acceptance criteria

- [ ] Budgets are met; no route exceeds its JavaScript/CSS budget.

## 13. Related documentation

- `19-performance-and-accessibility/performance-budgets.md`
- `19-performance-and-accessibility/core-web-vitals.md`
- `19-performance-and-accessibility/accessibility-standards.md`
- `07-three-dimensional-experience/performance-strategy.md`
