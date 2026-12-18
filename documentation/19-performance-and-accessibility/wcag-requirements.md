# WCAG Requirements

**Status:** Proposed
**Owner:** Accessibility lead `[OWNER INPUT REQUIRED]`
**Audience:** QA, accessibility reviewers, developers, designers
**Last updated:** 2026-12-18
**Related requirements:** REQ-A11Y-001 … REQ-A11Y-005

---

## 1. Purpose

Maps WCAG 2.2 Level AA to concrete acceptance criteria for BEYO.ND: keyboard, screen reader, contrast, reflow, reduced motion, captions, forms, language metadata, media alternatives, mobile, Sinhala, and the criteria newly introduced in WCAG 2.2.

## 2. Scope

Covers the public website initial release in English and Sinhala. Conformance status is assessed through audit; no legal compliance is claimed. The conformance programme is in [accessibility standards](accessibility-standards.md).

## 3. Requirement mapping

| ID | Requirement | Acceptance |
| --- | --- | --- |
| REQ-A11Y-001 | WCAG 2.2 AA target | All AA checks pass in both languages |
| REQ-A11Y-002 | Keyboard, screen reader, contrast, typography, forms, mobile | Keyboard operable; screen-reader usable; body contrast ≥ 4.5:1 |
| REQ-A11Y-003 | 3D never the only way | HTML fallback carries the same information |
| REQ-A11Y-004 | Reduced motion, captions, transcripts, voice alternatives | Reduced motion respected; media alternatives provided |
| REQ-A11Y-005 | Sinhala accessible | Correct `lang`, fonts and line height for Sinhala |

## 4. Keyboard

- All functionality is reachable by keyboard with visible focus (see [colour system](../02-brand-identity/colour-system.md)).
- No keyboard traps; focus order follows DOM order.
- Custom widgets follow the ARIA Authoring Practices patterns.
- Focus is never hidden behind sticky headers or overlays (2.4.11).

## 5. Screen reader

- Semantic HTML; one H1 per page; no skipped heading levels.
- Descriptive link text; meaningful tables with headers and captions.
- Dynamic changes are announced through a small number of live regions.
- The 3D canvas follows the focus contract in [accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md).

## 6. Contrast

- Body text ≥ 4.5:1; large text ≥ 3:1; UI components, states and focus indicators ≥ 3:1.
- Text over imagery or 3D uses a guaranteed-contrast surface.

## 7. Reflow and zoom

- No loss of content at 320 CSS px width (WCAG 2.2 minimum; BEYO.ND tests at 360 px as well).
- 200% text zoom without clipping or overlap.
- No horizontal scrolling except for content that requires two-dimensional layout (for example data tables, which must offer an alternative).

## 8. Reduced motion

- `prefers-reduced-motion` and an in-site toggle are respected; no forced animation.
- 3D renders static or on demand; the Character remains still.

## 9. Captions and transcripts

- Prerecorded audio/video: captions and transcripts.
- Character speech: visible transcript.
- Sinhala media captioned where applicable, with honest quality labels.

## 10. Forms

- Visible, programmatic labels; instructions; error identification and suggestions.
- Errors announced and linked to fields; not colour-only.
- Required fields marked in text.
- Time limits can be extended.

## 11. Language metadata

- `html lang` matches the resolved locale (`en` or `si`).
- Inline language changes are marked (`lang="si"` on Sinhala runs inside English pages and vice versa).

## 12. Media and voice alternatives

- Every media item has an alternative.
- Voice features always have text alternatives and explicit consent.

## 13. Mobile and Sinhala

- Mobile-first layout; body text ≥ 16 px; targets sized for touch.
- Sinhala line height 1.75–1.9 (see [Sinhala content guidelines](../17-internationalization/sinhala-content-guidelines.md)).
- Sinhala screen-reader behaviour is tested and limitations documented honestly.

## 14. WCAG 2.2 additions (AA and A)

WCAG 2.2 added nine success criteria (and removed 4.1.1 Parsing). These six apply at A/AA and need explicit testing:

| Criterion | Level | What it requires | BEYO.ND application |
| --- | --- | --- | --- |
| 2.4.11 Focus Not Obscured (Minimum) | AA | Focused element not entirely hidden by author content | Sticky header/footer, character panel and dialogs tested with keyboard |
| 2.5.7 Dragging Movements | AA | Every dragging operation has a single-pointer non-drag alternative | 3D orbit, sliders and map-like views offer arrow keys or buttons |
| 2.5.8 Target Size (Minimum) | AA | Targets ≥ 24×24 CSS px unless exempt | Minimum 24 px; 44 px for primary touch actions |
| 3.2.6 Consistent Help | A | Help mechanisms appear in the same relative order | Contact/help links consistent across templates |
| 3.3.7 Redundant Entry | A | Information already entered is not requested again | Multi-step enquiry carries values forward; autofill supported |
| 3.3.8 Accessible Authentication (Minimum) | AA | No cognitive test for authentication; paste and alternatives allowed | Admin login: passkeys/TOTP, password managers allowed, paste enabled; forms avoid puzzle-only Turnstile configurations |

Note: 4.1.1 Parsing was removed in WCAG 2.2; valid HTML is still required by our own standards but is not an AA criterion.

## 15. Testing and evidence

- Automated axe checks in CI (zero serious/critical).
- Manual keyboard, screen reader, zoom/reflow, reduced motion and contrast tests per template.
- Sinhala tests with a native reviewer.
- Each release records which criteria were tested and any known exceptions.
- See [testing requirements](testing-requirements.md) and [accessibility testing](../22-testing-and-quality/accessibility-testing.md).

## 16. Risks

| Risk | Mitigation |
| --- | --- |
| Conformance claimed without evidence | Audit records per release; public statement lists limitations |
| 3D regressions | Canvas focus contract and DOM mirror tests |
| Sinhala AT support varies | Native testing; documented limitations |
| WCAG 2.2 additions overlooked | Explicit table and release checklist |

## 17. Acceptance criteria

- [ ] REQ-A11Y-001 to REQ-A11Y-005 are verified by automated and manual testing.
- [ ] The WCAG 2.2 additions table is covered in the audit.
- [ ] Keyboard and screen-reader checks pass in both languages.
- [ ] Contrast is verified against the colour system.
- [ ] `html lang` is correct on English and Sinhala pages.
- [ ] Known exceptions are published in the accessibility statement.

## 18. Related documentation

- [Accessibility standards](accessibility-standards.md)
- [Accessibility testing](../22-testing-and-quality/accessibility-testing.md)
- [Colour system](../02-brand-identity/colour-system.md)
- [Typography](../02-brand-identity/typography.md)
- [3D accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md)
- [Sinhala content guidelines](../17-internationalization/sinhala-content-guidelines.md)
- [Testing requirements](testing-requirements.md)
