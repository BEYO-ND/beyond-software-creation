# Accessibility Testing

**Status:** Proposed
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, QA leads, accessibility reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-A11Y-001, REQ-A11Y-002, REQ-A11Y-003, REQ-A11Y-004, REQ-A11Y-005, REQ-3D-005, REQ-CHR-005

## Purpose

This document defines accessibility testing: automated checks (axe, Lighthouse),
manual checks (keyboard, screen readers, colour, reduced motion), 3D fallback
tests, Sinhala content tests and the mapping to WCAG 2.2 AA.

## Scope

Covers the accessibility gate for the public website. WCAG 2.2 AA is the
target; the full requirement list lives in the master requirements.

## 1. Automated testing

- **axe** runs in CI on key journeys (home, navigation, enquiry form, contact,
  legal pages) via Playwright integration.
- **Lighthouse** accessibility audits run in CI on representative mobile
  emulation; thresholds: no critical or serious issues, axe violations
  zero.
- Automated checks must not be the only check: manual verification is also
  required for each critical journey.

## 2. Manual testing

| Check | Method |
| --- | --- |
| Keyboard only | Tab/Shift+Tab order, visible focus, no keyboard traps |
| Screen readers | NVDA (Windows) and VoiceOver (macOS/iOS) on core journeys |
| Zoom and reflow | 200% zoom, 320 px width, no horizontal scrolling |
| Colour and contrast | Contrast ratio ≥ 4.5:1 for body text, ≥ 3:1 for large text and UI components; no colour-only meaning |
| Reduced motion | `prefers-reduced-motion: reduce`; animations, 3D and character motion disabled or trimmed |
| Forms | Labels, instructions, error messages, keyboard access (see [contact system](../13-enquiry-and-crm/contact-system.md)) |
| Media | Captions, transcripts, audio alternatives (see [voice architecture](../08-digital-character/voice-architecture.md)) |
| Character controls | Start, pause, mute, disable animation, close, language switch available at any time (see [privacy and controls](../08-digital-character/privacy-and-controls.md)) |

## 3. 3D fallback tests

- Every 3D experience has an HTML equivalent carrying the same information
  (REQ-3D-005); see
  [accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md).
- Tests: load a 3D scene with WebGL disabled; verify fallback content is
  complete and operable via keyboard.

## 4. Sinhala content tests

- Sinhala pages (`/si/`) have correct `lang` metadata and language switch.
- Text is readable with Sinhala fonts; no machine translation as final
  content (see documentation conventions).

## 5. WCAG 2.2 AA mapping

| WCAG 2.2 success criterion | Test method |
| --- | --- |
| 1.1.1 Non-text content | 3D fallback tests, alt text audit |
| 1.4.4 Resize text | Zoom/reflow manual check |
| 2.1.1 Keyboard | Keyboard-only manual test |
| 2.4.7 Focus visible | Focus order check |
| 2.4.4 Link purpose | Descriptive link text review |
| 3.2.1 On input | Form validation behaviour |
| 4.1.2 Name, role, value | axe + manual form checks |

## Risks

- Screen reader coverage varies by platform; results must be recorded
  per platform.
- Automated tools miss semantic issues; manual testing is mandatory.

## Acceptance criteria

- [ ] axe and Lighthouse a11y run in CI with zero critical/serious
      violations on core journeys.
- [ ] Manual keyboard, screen reader, colour, reduced motion and form checks
      are executed and recorded.
- [ ] 3D fallback tests pass with WebGL unavailable.
- [ ] Sinhala content has language metadata and parity for key journeys.

## Related documentation

- [Master requirements](../MASTER_REQUIREMENTS.md)
- [QA strategy](qa-strategy.md)
- [Accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md)
- [Animation specification](../08-digital-character/animation-specification.md)
- [Voice architecture](../08-digital-character/voice-architecture.md)
- [Privacy and controls](../08-digital-character/privacy-and-controls.md)
- [Contact system](../13-enquiry-and-crm/contact-system.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
- WCAG document path: `19-performance-and-accessibility/wcag-requirements.md`
