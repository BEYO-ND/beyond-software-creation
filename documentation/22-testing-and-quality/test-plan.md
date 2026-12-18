# Test Plan

**Status:** Proposed
**Owner:** QA lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, QA leads
**Last updated:** 2026-12-18
**Related requirements:** REQ-QA-001, REQ-QA-002, REQ-ARC-002, REQ-A11Y-001, REQ-PERF-001, REQ-SEC-001, REQ-I18N-001

## Purpose

This document defines the test plan: the test pyramid, the per-feature test
matrix and the environment/tool assignment for each test level.

## Scope

Defines how tests are organised and which tool runs which level. Individual
test specifications live in the level documents in this directory.

## 1. Test pyramid

| Level | Proportion | Tooling | Environment |
| --- | --- | --- | --- |
| Unit | Most (e.g. 70%) | Vitest, Node runtime | Node |
| Component | Medium (e.g. 20%) | Vitest + React Testing Library, jsdom | Node/jsdom |
| Integration | Medium (e.g. 10%) | Vitest, service-level, contract tests | Node with test database |
| E2E | Few (e.g. 10%) | Playwright | Browser (staging) |
| Specialist gates | Parallel to pyramid | axe, Lighthouse CI, k6, ZAP/Burp, Langfuse, scripted voice | CI/staging |

Total pyramid shape: many cheap unit and component tests, few expensive
end-to-end and specialist tests.

## 2. Environments and tooling assignment

| Test | Tooling | Environment |
| --- | --- | --- |
| Unit | Vitest (Node) | Local |
| Component | Vitest + React Testing Library | Local |
| Integration | Service-level tests (Vitest or test runner) | Local/staging with synthetic database |
| E2E | Playwright | Staging |
| a11y | axe + manual review | CI + staging |
| Performance | Lighthouse CI + k6 | CI/staging |
| Security | ZAP/Burp + Dependabot | CI/staging |
| AI | Langfuse datasets | Staging with recorded provider fixtures |
| Voice | Scripted Sinhala/English scenarios | Staging/local |

## 3. Feature matrix

| Feature | Unit | Component | Integration | E2E | a11y | Perf | Security | AI | Voice |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Public pages | Page model tests | Layout component tests | CMS content fetch integration | Home, navigation, legal journeys | axe on journeys | Lighthouse budgets | — | — | — |
| CMS | Content model, validation | Admin components | CMS content fetch, revisions, RBAC access tests | Content publish journey | axe + manual | — | RBAC/MFA tests | — | — |
| Enquiry | Validation, reference utils | Form components | Enquiry flow, upload, status transitions | Enquiry submit with fake upload | axe on form | — | Upload abuse tests, rate limits | AI-assisted draft (consent) | — |
| AI | Guardrails, tool permission logic | — | AI tool call contracts, datasets | AI assessment journey | — | — | Prompt injection red team | Datasets, regression | — |
| Character / voice | State machine, control logic | Character controls | Voice pipeline contract | Character journeys | — | — | — | — | Scripted Sinhala/English |
| 3D | Scene registry, loaders | — | Asset validation integration | 3D fallback check | 3D fallback tests | 3D FPS budget | — | — | — |
| i18n | Message helpers | Locale-aware components | Content parity integration | Language switch journey | Sinhala a11y tests | — | — | — | Sinhala voice |

## 4. Acceptance criteria per critical feature

- **Public pages:** all Must requirements verified; content in DOM without
  JavaScript or 3D; WCAG 2.2 AA automated + manual.
- **CMS:** RBAC matrix passes; publish/revision works; content parity
  tracked.
- **Enquiry:** reference number generated; status tracked; upload validation
  blocks abuse; acknowledgement flow works.
- **AI:** evaluation datasets pass thresholds; estimates labelled
  preliminary; red team clean.
- **Character/voice:** consent flows work; voice scenarios pass in both
  languages; interaction never mandatory.
- **3D:** HTML fallback complete; FPS budget met on target device.
- **i18n:** `/` and `/si/` parity for critical journeys.

## Risks

- Tool assignment may change; each row must be revisited when tooling is
  decided (ADRs pending).
- Over-mocking in component tests reduces value; component tests use real
  child components where cheap.

## Acceptance criteria

- [ ] Pyramid proportions defined (unit most, E2E fewest).
- [ ] Environment/tool assignment table complete for all levels.
- [ ] Feature matrix covers public pages, CMS, enquiry, AI, character/voice,
      3D and i18n.
- [ ] Acceptance criteria per critical feature are measurable.

## Related documentation

- [QA strategy](qa-strategy.md)
- [Unit testing](unit-testing.md)
- [Integration testing](integration-testing.md)
- [E2E testing](e2e-testing.md)
- [Security testing](security-testing.md)
- [Accessibility testing](accessibility-testing.md)
- [Performance testing](performance-testing.md)
- [AI testing](ai-testing.md)
- [Release acceptance](release-acceptance.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
