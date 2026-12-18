# Core Web Vitals

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, QA, SEO
**Last updated:** 2026-12-18
**Related requirements:** REQ-PERF-001, REQ-PERF-002, REQ-SEO-001

## 1. Purpose

This document defines the Core Web Vitals metrics used for the BEYO.ND website: LCP, CLS, INP/TBT, their targets, measurement tooling, field data, 3D-specific implications and how to verify each metric.

## 2. Scope

Covers the public website initial release. Measurement tooling is configured in CI; field collection is privacy-first (see `20-analytics/` in the documentation index).

## 3. Metrics

| Metric | Definition | Target |
| --- | --- | --- |
| LCP (Largest Contentful Paint) | Time until the largest contentful element is painted | ≤ 2.5 s |
| CLS (Cumulative Layout Shift) | Visual stability; sum of unexpected layout shifts | ≤ 0.1 |
| INP (Interaction to Next Paint) | Latency of the worst interaction | ≤ 200 ms |
| TBT (Total Blocking Time) | Main-thread blocking duration | ≤ 200 ms |

## 4. Measurement tooling

- Lab: Lighthouse CI with the Chrome adapter.
- Field: Chrome User Experience Report (field data) and privacy-friendly RUM.
- Both English and Sinhala pages are measured; locale parity is required.

## 5. Field data

- Field data is collected anonymously; no personal data is stored.
- 3D scenes must not block first content or core reading; LCP is measured without 3D where possible.

## 6. 3D-specific implications

- Canvas and WebGL work can create long tasks that delay INP/TBT; 3D must be lazy-loaded and run in a Web Worker or with limited frame budget.
- Long tasks from canvas must be avoided on the main thread; degraded quality or fallback is required (see `07-three-dimensional-experience/accessibility-fallbacks.md`).

## 7. How to verify

- Run lab tests in CI on representative mobile emulation.
- Sample field data from real users per device class.
- Record results per locale in the monitoring reports (see `18-seo-and-discoverability/search-monitoring.md`).

## 8. Additional requirements

- [ ] Results are recorded per locale.
- [ ] Lab and field data are collected for English and Sinhala.
- [ ] 3D long tasks are avoided on the main thread via lazy loading and worker execution where needed.
- [ ] No route exceeds its Core Web Vitals budget.

## 9. Risks

- Optimistic lab targets without field data; mitigated by tracking both.
- 3D blocking main thread; mitigated by lazy loading and fallback.

## 10. Acceptance criteria

- [ ] Budgets in `19-performance-and-accessibility/performance-budgets.md` are met in CI.
- [ ] Field data is collected for English and Sinhala.

## 11. Related documentation

- `19-performance-and-accessibility/performance-budgets.md`
- `19-performance-and-accessibility/optimization-strategy.md`
- `19-performance-and-accessibility/testing-requirements.md`

