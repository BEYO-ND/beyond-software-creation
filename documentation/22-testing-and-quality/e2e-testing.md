# E2E Testing

**Status:** Proposed
**Owner:** QA lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, QA leads
**Last updated:** 2026-12-18
**Related requirements:** REQ-QA-001, REQ-ARC-004, REQ-CRM-001, REQ-AI-001, REQ-3D-001, REQ-CHR-004, REQ-I18N-001

## Purpose

This document defines the E2E level: Playwright coverage of core journeys,
selectors, assertions, visual regression policy and mobile emulation.

## Scope

Covers browser-level tests of public-site journeys only. Unit and
integration levels are separate; specialist gates (a11y, performance,
security, AI, voice) are separate documents in this directory.

## 1. Tooling

- **Playwright** for tests and assertions; component tests use the same
  selector strategy.
- Test runner: Playwright Test; parallel workers with isolated contexts.

## 2. Selectors

Selectors must be stable and semantic:

| Selector | Purpose |
| --- | --- |
| `getByRole` | Default for user-visible behaviour |
| `getByLabel` | Form fields |
| `getByTestId` | Only for dynamic, no semantic alternative |
| CSS/attributes | Only for layout assertions; avoid brittle selectors |

## 3. Core journeys

| Journey | Steps | Acceptance |
| --- | --- | --- |
| Home | Load `/`; primary navigation, hero content visible | Content in DOM without 3D; no JS required for basic reading |
| Navigation | Reach each top-level section by keyboard | All destinations reachable via keyboard |
| Language switch | Switch to Sinhala via `/si/` and back | Content parity between `/` and `/si/` for key journeys |
| Enquiry submit with fake upload | Complete multi-step enquiry with a fake file | Enquiry stored with reference number; no real upload; acknowledgement flow exercised |
| AI assessment | Run discovery/assessment with consent | Output labelled; no unverified company facts presented |
| 3D fallback check | Load a 3D environment without WebGL capabilities | HTML equivalent visible and complete; canvas not required |
| Contact | Submit contact form with abuse protections | Turnstile/rate limit engaged; no data in URL |
| Legal | Visit Privacy, Terms, Security, Accessibility pages | Content present in both locales |

## 4. Assertions

- Assert on user-visible behaviour: text, roles, navigation, status codes.
- Assert accessibility-relevant properties (headings, landmarks) where the
  journey touches them.
- Never assert on visual pixels except for the visual regression policy
  (see section 6).

## 5. Visual regression policy

- Baseline screenshots are captured on a defined reference viewport set
  (desktop, tablet, mobile) and language (`/` and `/si/`).
- Pixel diffs are reviewed manually; a change requires an explicit
  visual-regression exception.
- 3D scenes are excluded from pixel baselines; their behaviour is asserted
  via DOM and fallback presence.

## 6. Mobile emulation

- Emulate mobile viewport and low-end device profile for performance and
  a11y-critical journeys.
- Verify responsive behaviour of navigation, forms and 3D degradation.

## 7. Accessibility in E2E

- Run axe on key journeys in CI (see [accessibility-testing.md](accessibility-testing.md)).
- Manual screen-reader checks are recorded for journeys above.

## Risks

- Flaky browser tests; use stable selectors and retry policy with triage.
- Visual baselines drift with design changes; changes must be explicit.

## Acceptance criteria

- [ ] Each core journey listed in section 3 has at least one Playwright test.
- [ ] Selectors use semantic strategy (role, label).
- [ ] Visual regression policy is defined; 3D excluded from pixel baselines.
- [ ] Mobile emulation covers performance- and a11y-critical journeys.

## Related documentation

- [QA strategy](qa-strategy.md)
- [Test plan](test-plan.md)
- [Accessibility testing](accessibility-testing.md)
- [Performance testing](performance-testing.md)
- [Contact system](../13-enquiry-and-crm/contact-system.md)
- [AI architecture](../10-ai-ecosystem/ai-architecture.md)
- [Rendering strategy](../07-three-dimensional-experience/rendering-strategy.md)
- [Accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md)
- [Animation specification](../08-digital-character/animation-specification.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
