# WCAG requirements

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** QA, accessibility reviewers, developers
**Last updated:** 2026-12-18
**Related requirements:** REQ-A11Y-001, REQ-A11Y-002, REQ-A11Y-003, REQ-A11Y-004, REQ-A11Y-005

## 1. Purpose

This document maps the WCAG 2.2 AA requirements (REQ-A11Y-*) to concrete acceptance criteria: keyboard, screen reader, contrast, reflow, reduced motion, captions/transcripts, forms, language (`html lang`), media alternatives, voice alternatives, mobile, Sinhala-specific, and acceptance.

## 2. Scope

Covers the public website initial release. The target is WCAG 2.2 AA; conformance status is to be assessed (no legal compliance is claimed).

## 3. Requirement mapping

| ID | Requirement | Acceptance |
| --- | --- | --- |
| REQ-A11Y-001 | WCAG 2.2 AA target | All checks pass AA criteria in both languages |
| REQ-A11Y-002 | Keyboard, screen reader, contrast, typography, forms, mobile | Keyboard operable; screen reader usable; contrast ≥ 4.5:1 for body text |
| REQ-A11Y-003 | 3D never the only way | HTML fallback carries the same information |
| REQ-A11Y-004 | Reduced motion, captions, transcripts, voice alternatives | Reduced motion respected; media alternatives provided |
| REQ-A11Y-005 | Sinhala accessible | Correct `lang`, fonts and line height for Sinhala |

## 4. Keyboard

- All functionality reachable by keyboard; visible focus (see `02-brand-identity/colour-system.md`).
- No keyboard traps; focus order follows DOM order.

## 5. Screen reader

- Semantic HTML; one H1 per page; no skipped heading levels.
- Descriptive link text; meaningful tables with headers.

## 6. Contrast

- Body text ≥ 4.5:1; large text ≥ 3:1; UI components and focus indicators ≥ 3:1.

## 7. Reflow

- Content reflows at 360 px width and at 200% zoom without loss of content.

## 8. Reduced motion

- Motion respects `prefers-reduced-motion`; no forced animation.

## 9. Captions and transcripts

- Audio/video has captions and transcripts; Sinhala content also captioned where applicable.

## 10. Forms

- Labels, instructions, error identification and error suggestions; errors not conveyed by colour alone.

## 11. Language attribute

- `html lang` matches the resolved locale (`en` or `si`).

## 12. Media and voice alternatives

- Every media alternative exists; voice features have text alternatives and explicit consent.

## 13. Mobile and Sinhala

- Mobile-first layout, no text below 16 px body size, Sinhala line height 1.75–1.9 (see `17-internationalization/sinhala-content-guidelines.md`).

## 14. Risks

- Compliance claimed without validation; mitigated by "to be assessed" status.

## 15. Acceptance criteria

- [ ] Requirements REQ-A11Y-001 to REQ-A11Y-005 are verified by automated and manual testing; see `19-performance-and-accessibility/testing-requirements.md`.

## 16. Additional requirements

- [ ] Keyboard and screen reader checks pass in both languages.
- [ ] Contrast ratios are verified against the colour system.
- [ ] `html lang` is correct for English and Sinhala pages.

## 17. Related documentation

- `19-performance-and-accessibility/accessibility-standards.md`
- `02-brand-identity/colour-system.md`
- `02-brand-identity/typography.md`
