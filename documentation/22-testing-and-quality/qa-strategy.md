# QA Strategy

**Status:** Proposed
**Owner:** QA lead `[OWNER INPUT REQUIRED]`
**Audience:** architects, engineers, QA leads, owner
**Last updated:** 2026-12-18
**Related requirements:** REQ-QA-001, REQ-ARC-004, REQ-A11Y-001, REQ-PERF-001, REQ-SEC-001, REQ-AI-001, REQ-CHR-005

## Purpose

This document defines the layered quality-assurance model for the BEYO.ND
documentation-set phase and the future public website. It explains which test
levels exist, who owns them, how quality is measured, and how risk decides
prioritisation.

## Scope

Covers the QA model only: layers, entry points, responsibilities, metrics,
risk-based prioritisation and environments. It does not define individual test
suites; those live in the level documents ([unit-testing.md](unit-testing.md), [integration-testing.md](integration-testing.md),
[e2e-testing.md](e2e-testing.md), [security-testing.md](security-testing.md), [accessibility-testing.md](accessibility-testing.md),
[performance-testing.md](performance-testing.md), [ai-testing.md](ai-testing.md)) in this directory, referenced by path.

## 1. Layered QA model

The QA model is layered: each level tests a different surface, and higher
levels consume lower-level results.

| Layer | Surface | Test type | Tooling | Gate |
| --- | --- | --- | --- | --- |
| L1 Unit | Modules, utils, validation, state machines | Fast, isolated | Vitest, React Testing Library | Coverage threshold on critical modules |
| L2 Component | React components, design-system pieces | DOM-level | Vitest + React Testing Library, jsdom | Interaction contract per component |
| L3 Integration | Service/API behaviour, database queries, CMS content fetch, AI tool calls | Service-level, no browser | Vitest, test database, contract tests | Service contract held |
| L4 End-to-end | Core journeys: home, navigation, language switch, enquiry submit with fake upload, AI assessment, 3D fallback check, contact, legal | Browser-level | Playwright | Journey passes on all target browsers |
| L5 Specialist gates | Accessibility, performance, security, AI quality, voice | Tool + manual | axe, Lighthouse CI, k6, ZAP/Burp, Langfuse, scripted Sinhala/English voice | Thresholds in each gate document |
| Release gate | Whole product | All Must requirements signed off | Evidence artefacts | Go/no-go |

Layer order follows the test pyramid: unit tests are cheap and numerous, E2E
tests are few and expensive.

## 2. Quality bar

No release may pass unless all of the following hold:

1. Every requirement marked **Must** in the master requirements is verified
   (REQ-QA-002).
2. Coverage thresholds are met for critical modules (proposed, e.g. 80%).
3. WCAG 2.2 AA is verified by automated and manual testing (REQ-A11Y-001).
4. Core Web Vitals meet budget thresholds on a representative mid-tier mobile
   (REQ-PERF-001).
5. Security checks (OWASP ASVS Level 2 design target) produce no new critical
   findings.
6. AI outputs meet the evaluation thresholds, with human review recorded for
   estimate-like output (REQ-AI-003, REQ-AI-004).
7. Every 3D experience has an accessible HTML fallback (REQ-3D-005).
8. English and Sinhala content parity is tracked (REQ-I18N-004).

## 3. Entry points

- Continuous integration runs the full chain on every pull request:
  unit → component → integration → contract → specialist gates.
- Release acceptance is the final gate; see [release-acceptance.md](release-acceptance.md).
- Smoke tests run on every environment; full suites run on staging.

## 4. Responsibilities

| Role | Responsibility |
| --- | --- |
| QA lead | Owns the test strategy, gates, metrics and release go/no-go |
| Engineering | Writes and maintains unit, integration and E2E tests |
| Design | Owns accessibility, visual regression and design-system tests |
| Security lead | Owns OWASP, ZAP, dependency and red-team exercises |
| AI operations | Owns datasets, evals, human review loop and red team |
| Voice owner | Owns Sinhala/English scripted voice tests |
| Owner | Approves scope, priorities and release decisions |

## 5. Metrics

| Metric | Target |
| --- | --- |
| Unit coverage of critical modules | ≥ 80% (proposed threshold) |
| E2E pass rate | ≥ 95% on each critical journey per run |
| Flaky test rate | < 5% of tests, flaky tests must be fixed or explicitly quarantined |
| Accessibility violations (axe) | 0 critical, 0 serious; major/minor trend down |
| Lighthouse performance score | ≥ 90 on representative mobile emulation |
| Security findings | 0 critical, 0 high in baseline scans |
| AI eval thresholds | groundedness, factuality, refusal, helpfulness ≥ target; safety ≥ target |
| Voice pass rate (scripted Sinhala/English) | 100% of scripted scenarios pass |

## 6. Risk-based prioritisation

| Priority | Risk | Focus |
| --- | --- | --- |
| P0 | Broken critical journey (home, enquiry, contact, language switch) | E2E + unit, block release |
| P1 | Accessibility failure (WCAG 2.2 AA) | axe + manual, block release |
| P1 | 3D without fallback or 3D performance regression | 3D tests, a11y fallbacks |
| P1 | AI hallucination or unsafe output | eval datasets, red team |
| P2 | Non-critical performance drift | budgets, trend gates |
| P2 | Dependency vulnerabilities | Dependabot, ZAP baseline |

## 7. Environments

| Environment | Purpose | Data |
| --- | --- | --- |
| Local | Development, unit/component tests | Synthetic |
| Preview | Per-PR review | Synthetic |
| Staging | Full chain, E2E, specialist gates | Synthetic/anonymised |
| Production | Real traffic; monitoring only | Real (no test data) |

## Risks

- Tooling thresholds are proposed and need owner confirmation.
- Flaky tests erode trust; each flake must be triaged and either fixed or
  marked as a known issue with a mitigation.
- Specialist gates can be skipped if the chain is not wired into CI.

## Acceptance criteria

- [ ] Layered model (unit → component → integration → E2E → specialist gates
      → release gate) is documented above.
- [ ] Quality bar lists measurable thresholds for accessibility, performance
      and security.
- [ ] Metrics table defines targets for coverage, pass rate, a11y, performance
      and security.
- [ ] Risk table assigns priority to each risk.

## Related documentation

- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Project overview](../PROJECT_OVERVIEW.md)
- [Decision register](../00-project-governance/decision-register.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
- [ADR-003: 3D rendering](../15-technical-architecture/architecture-decision-records/ADR-003-3d-rendering.md)
- [Security strategy](../16-security-and-privacy/security-strategy.md)
- [Threat model](../16-security-and-privacy/threat-model.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
- Level documents (this directory): [unit-testing.md](unit-testing.md), [test-plan.md](test-plan.md),
  [integration-testing.md](integration-testing.md), [e2e-testing.md](e2e-testing.md), [security-testing.md](security-testing.md),
  [accessibility-testing.md](accessibility-testing.md), [performance-testing.md](performance-testing.md), [ai-testing.md](ai-testing.md),
  [release-acceptance.md](release-acceptance.md)
