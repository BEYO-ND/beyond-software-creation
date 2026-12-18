# Performance Testing

**Status:** Proposed
**Owner:** QA lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, QA leads
**Last updated:** 2026-12-18
**Related requirements:** REQ-PERF-001, REQ-PERF-002, REQ-PERF-003, REQ-PERF-004, REQ-QA-001

## Purpose

This document defines the performance test level: budgets from the
performance-budgets document, Lighthouse CI thresholds, k6 for the API,
Web Vitals field monitoring, 3D FPS budgets and regression gates.

## Scope

Covers performance validation for pages, API and 3D experiences. The
budget source path is `19-performance-and-accessibility/performance-budgets.md`
(pending owner input).

## 1. Lab budgets (Lighthouse CI)

- Run Lighthouse CI on representative mobile emulation (mid-tier device).
- Thresholds (to be confirmed from the budgets document):
  - Performance score ≥ 90.
  - First Contentful Paint ≤ 2.5 s.
  - Largest Contentful Paint ≤ 4 s.
  - Cumulative Layout Shift ≤ 0.1.
- Core Web Vitals "good" on representative mid-tier mobile.

## 2. API performance (k6)

- k6 scripts exercise API journeys (page render data fetch, enquiry
  submission, AI streaming request) with defined thresholds:
  p95 latency, error rate < 1%, and no synchronous dependency on
  third-party providers.

## 3. Web Vitals field monitoring

- Web Vitals collected from real traffic via a privacy-friendly tool
  (Plausible, per analytics decision).
- Field data reviewed against budgets; trends must not regress.

## 4. 3D performance

- Target from ADR-003 validation: ≥ 30 fps on a mid-tier Android device for
  capability-universe scenes (proposed baseline).
- FPS budget enforced in the 3D quality manager tiers; adaptive quality on
  low-end devices (see [rendering strategy](../07-three-dimensional-experience/rendering-strategy.md)).
- Assets are lazy-loaded and code-split per route.

## 5. Long tasks and device matrix

- Measure long tasks (> 50 ms) on mobile emulation; budget defined.
- Test matrix: desktop, tablet, mobile, low-end and reduced-motion
  profiles; see [device adaptation](../07-three-dimensional-experience/device-adaptation.md).

## 6. Regression gates

- Performance budgets are enforced in CI; regressions fail the gate.
- 3D FPS below budget fails the 3D gate.
- Field Web Vitals must not exceed budget thresholds by more than a
  documented allowance.

## Risks

- Lab results differ from field; budgets must be set with allowance.
- 3D FPS measurements are device-dependent; the device matrix must be
  recorded.

## Acceptance criteria

- [ ] Lighthouse CI thresholds defined and enforced in CI.
- [ ] k6 thresholds defined for API journeys.
- [ ] 3D FPS budget defined (≥ 30 fps baseline) and enforced.
- [ ] Field Web Vitals monitored and compared to budgets.

## Related documentation

- [Master requirements](../MASTER_REQUIREMENTS.md)
- [QA strategy](qa-strategy.md)
- [E2E testing](e2e-testing.md)
- [Rendering strategy](../07-three-dimensional-experience/rendering-strategy.md)
- [3D performance strategy](../07-three-dimensional-experience/performance-strategy.md)
- [Device adaptation](../07-three-dimensional-experience/device-adaptation.md)
- [Accessibility testing](accessibility-testing.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
