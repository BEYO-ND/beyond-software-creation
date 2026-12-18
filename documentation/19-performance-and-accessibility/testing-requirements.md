# Testing requirements

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** QA, engineers, release managers
**Last updated:** 2026-12-18
**Related requirements:** REQ-QA-001, REQ-QA-002, REQ-A11Y-001, REQ-PERF-001

## 1. Purpose

This document defines the testing requirements: automated tests (axe, Lighthouse a11y), manual matrix, device/browser matrix, 3D rendering tests, Sinhala tests, performance tests, privacy tests, CI integration and release gates.

## 2. Scope

Covers the public website initial release and later phases; 3D and AI features are introduced in later phases unless explicitly in scope.

## 3. Automated tests

| Tool | Scope |
| --- | --- |
| axe-core | Accessibility rules on rendered pages |
| Lighthouse a11y | Accessibility category in lab runs |
| Vitest | Unit tests for modules |
| Playwright | E2E flows, keyboard, language switching |

## 4. Manual matrix

- Keyboard-only navigation, screen reader walkthrough, contrast verification, reflow at 360 px and 200% zoom, reduced motion, captions/transcripts, form flows.

## 5. Device/browser matrix

- Devices: low-end mobile, mid-tier mobile, desktop; browsers: Chrome, Safari, Firefox.
- Sinhala rendering tested on Chrome, Safari, Firefox, Android, iOS (see `02-brand-identity/typography.md`).

## 6. 3D rendering tests

- Scene load, LOD switching, quality tier change, fallback on capability failure; 3D never blocks first content.

## 7. Sinhala tests

- Sinhala script correctness, line height, font rendering, translation completeness and review status.

## 8. Performance tests

- Budgets in `19-performance-and-accessibility/performance-budgets.md` enforced in CI; field data collected (see `19-performance-and-accessibility/core-web-vitals.md`).

## 9. Privacy tests

- Consent flows, data minimisation, deletion workflow, no data in analytics.

## 10. CI integration

- GitHub Actions runs unit, E2E, a11y, performance budget and lint jobs.

## 11. Release gates

- All must-pass criteria and budget gates must pass before release; release gates are recorded per phase.

## 12. Additional requirements

- [ ] Automated and manual tests cover keyboard, screen reader, contrast, reflow, reduced motion, captions, forms, 3D fallback, Sinhala and performance.

## 13. Risks

- Manual tests not repeatable; mitigated by scripted checks where possible.

## 14. Acceptance criteria

- [ ] Automated and manual tests cover keyboard, screen reader, contrast, reflow, reduced motion, captions, forms, 3D fallback, Sinhala and performance.

## 15. Related documentation

- `19-performance-and-accessibility/accessibility-standards.md`
- `19-performance-and-accessibility/wcag-requirements.md`
- `19-performance-and-accessibility/performance-budgets.md`
