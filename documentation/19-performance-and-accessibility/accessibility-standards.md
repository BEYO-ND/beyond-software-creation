# Accessibility Standards

**Status:** Proposed
**Owner:** Accessibility lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, designers, QA, content authors, 3D and character teams
**Last updated:** 2026-12-18
**Related requirements:** REQ-A11Y-001 … REQ-A11Y-005

---

## 1. Purpose

Defines the accessibility standard, the conformance programme and the per-template evidence required for BEYO.ND. Detailed success-criteria mapping lives in [WCAG requirements](wcag-requirements.md); this document governs how conformance is planned, tested and reported.

## 2. Scope

All public templates, the CMS admin, forms, 3D experiences and Character surfaces, in both English and Sinhala, on mobile and desktop. The future client portal is out of scope here and will be assessed separately.

## 3. Commitment

- **Target:** WCAG 2.2 Level AA for the entire experience (REQ-A11Y-001).
- **Not claimed:** legal compliance or certification. Conformance is a design target verified by audit, not a badge we assert ourselves.
- A public accessibility statement will say what was tested, on what date, with what known limitations, and how to report a barrier.

## 4. Responsibilities

| Role | Responsibility |
| --- | --- |
| Accessibility lead | Standard, audit plan, statement, triage |
| Designers | Contrast, focus, target size, reading order |
| Engineers | Semantics, keyboard, ARIA correctness |
| 3D/Character teams | DOM equivalents, controls, announcements |
| Content authors | Headings, alt text, plain language, captions |
| QA | Automated + manual evidence per release |
| Owner | Approves the statement and remediation priorities |

## 5. Conformance model

Conformance is assessed per **template**, per **language**, per **modality** (standard, 3D, AI/voice) and per **release**.

Evidence per template:

1. Automated axe scan: zero serious/critical violations.
2. Keyboard-only walkthrough of the primary task.
3. Screen-reader walkthrough of the primary task.
4. Zoom 200% and reflow at 320 px.
5. Reduced-motion mode.
6. Sinhala version of the same checks.
7. Recorded result in the release checklist.

## 6. Assistive technology matrix

| AT | Platform | Coverage |
| --- | --- | --- |
| NVDA + Chrome/Firefox | Windows | Required |
| VoiceOver + Safari | macOS / iOS | Required |
| TalkBack | Android | Required for mobile |
| Keyboard only (no AT) | Any | Required |
| Windows High Contrast / forced colours | Windows | Should |
| Dragon or voice control | Any | Basic navigation should |
| Screen magnification | Any | Should |

AT versions are recorded with each audit because behaviour changes.

## 7. Per-template checks

| Template | Additional focus |
| --- | --- |
| Home | Hero heading order, 3D entry controls, Character launcher |
| Engineering hub/division | Capability anchors, diagrams with text alternatives |
| Industry/Product | Cards, status labels, filter controls |
| Insight/Publication | Article structure, code blocks, tables, reading measure |
| Contact/Enquiry | Labels, errors, upload, reference confirmation, privacy text |
| AI experience | Disclosure, streaming announcements, stop control, transcript |
| Character panel | Start/mute/pause/close, focus return, captions |
| 3D scene | DOM mirror, skip link, keyboard focus contract, announcements |
| Legal pages | Long-form structure and link purpose |
| Search/404 | Results announcements, empty state, recovery paths |

## 8. 3D accessibility contract

See [accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md). Non-negotiable:

- Every piece of information in a scene exists in the DOM.
- The canvas is focusable once; `Esc` releases focus; no keyboard trap.
- Hiding the canvas for AT must not hide the DOM content around it.
- Orbit controls must not trap touch scrolling outside the canvas.
- Motion is disabled or static under reduced motion.
- A "Skip 3D" link precedes the canvas region.
- Interactive hotspots have accessible names and states.
- Scenes announce changes politely, never flood the screen reader.
- Low-end devices get the poster + full content.

## 9. Character and voice

- The launcher is a button, never an auto-opening overlay.
- ORIN is paused and muted by default; audio requires an explicit action.
- All spoken content has a visible transcript or captions.
- Text input is always available as an alternative to voice.
- Language can be switched, with an announcement.
- Closing returns focus to the launcher.
- No emotional manipulation or pressure to continue.

Details: [character privacy and controls](../08-digital-character/privacy-and-controls.md).

## 10. Forms and errors

- Every field has a programmatic label and purpose.
- Required fields are indicated in text, not colour alone.
- Errors identify the field, describe the fix and are announced.
- Success states are announced and include the reference number.
- No time limit without an extension option.
- Autocomplete attributes are used for common personal fields.
- CAPTCHA alternatives are accessible; Turnstile is configured for accessibility.

## 11. Sinhala specifics

- `lang="si"` on Sinhala runs and `<html lang="si">` on `/si/` pages.
- Sinhala body text ≥ 16 px, line height 1.75–1.9, no letter-spacing.
- No faux italics or synthetic weights.
- Screen-reader Sinhala support varies by platform; test with a native reader.
- Mixed-script terms are wrapped correctly.
- Forms and error messages are translated and reviewed.
- See [Sinhala content guidelines](../17-internationalization/sinhala-content-guidelines.md).

## 12. Media

- Video with human speech: captions, plus transcripts.
- Decorative-only animation: `aria-hidden`, pause control.
- Character speech: text transcript by default.
- Audio never autoplays.
- Flashing content is excluded (three-flash threshold).

## 13. Testing and CI

- axe-core in component and E2E tests.
- Lighthouse accessibility assertions.
- Manual audits per release using the matrix above.
- Automated tools never replace manual testing.
- Findings are tracked as defects with WCAG references.

## 14. Defect severity

| Severity | Definition | Example | Response |
| --- | --- | --- | --- |
| Blocker | Essential task impossible | Cannot submit enquiry with a screen reader | Fix before release |
| Major | Task possible with great difficulty | Focus lost after modal | Fix or documented workaround |
| Minor | Annoyance or polish | Redundant ARIA label | Next release |

## 15. Reporting

The accessibility statement will include:

- Standard targeted and audit date.
- Scope and known limitations.
- AT tested.
- Contact method for barriers (real details only: `[OWNER INPUT REQUIRED]`).
- Remediation commitments without promising dates.

## 16. Risks

| Risk | Mitigation |
| --- | --- |
| 3D regressions | Scene checklist + DOM mirror tests |
| Automated tools give false confidence | Manual AT matrix |
| Sinhala AT gaps | Native-speaker testing and honest limitations |
| Late audits force scope cuts | Accessibility in definition of done |
| No named owner | Owner assignment before Phase 1 |

## 17. Acceptance criteria

- [ ] Accessibility lead named.
- [ ] Per-template audits completed for the release set.
- [ ] AT matrix covered on at least one device per row.
- [ ] No blocker or major issues at release unless an owner-approved, documented exception exists.
- [ ] Accessibility statement published with real contact details.
- [ ] Both languages tested.

## Related documentation

- [WCAG requirements](wcag-requirements.md)
- [Testing requirements](testing-requirements.md)
- [Accessibility testing](../22-testing-and-quality/accessibility-testing.md)
- [Accessibility experience](../05-user-experience/accessibility-experience.md)
- [3D accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md)
- [Colour system](../02-brand-identity/colour-system.md)
- [Typography](../02-brand-identity/typography.md)
