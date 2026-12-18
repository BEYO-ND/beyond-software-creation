# Release Acceptance

**Status:** Proposed
**Owner:** QA lead `[OWNER INPUT REQUIRED]`
**Audience:** owner, QA leads, engineering
**Last updated:** 2026-12-18
**Related requirements:** REQ-QA-002, REQ-QA-001, REQ-ARC-004, REQ-A11Y-001, REQ-PERF-001, REQ-SEC-001

## Purpose

This document defines the release acceptance gate: what must be signed off
before a release is accepted, what is blocking versus non-blocking, the
evidence artefacts required and the rollback triggers.

## Scope

Covers the final release gate only; the layered test model and
prioritisation are in [QA strategy](qa-strategy.md).

## 1. Blocking criteria

A release is blocked unless all of the following are true:

- [ ] Every requirement marked **Must** in the master requirements is
      verified (REQ-QA-002).
- [ ] All quality gates pass: unit, component, integration, E2E,
      security, accessibility, performance, AI and voice (as defined in
      the level documents in this directory).
- [ ] WCAG 2.2 AA verified by automated and manual testing.
- [ ] Core Web Vitals meet budget thresholds on representative mobile.
- [ ] Security baseline (ZAP, dependency, secret scan) has no critical or
      high findings.
- [ ] 3D experiences have accessible HTML fallbacks; no 3D-only content.
- [ ] English and Sinhala content parity holds for critical journeys.
- [ ] AI evaluation thresholds met; estimate-like output reviewed by an
      authorised engineer.

## 2. Non-blocking criteria

- [ ] Medium/minor accessibility findings are recorded with owners and
      triaged; they do not block.
- [ ] Visual regression exceptions are recorded with rationale.
- [ ] Known flaky tests are listed with mitigation and re-run allowance.
- [ ] Medium security findings are recorded for the next cycle.

## 3. Evidence artefacts

Each artefact must be produced and attached to the release:

| Artefact | Content |
| --- | --- |
| Unit coverage report | Coverage of critical modules |
| E2E run report | Playwright results for core journeys |
| Accessibility report | axe/Lighthouse output + manual check records |
| Performance report | Lighthouse CI, k6 and field Web Vitals |
| Security report | ZAP, dependency scan, secret scan, red team results |
| AI report | Eval dataset scores, human review records |
| Voice report | Scripted Sinhala/English scenario results |
- Evidence artefacts are stored in the release workspace; paths to be
  defined by owner.

## 4. Rollback triggers

Rollback is triggered if any of the following occurs in production:

- Critical or high security finding affecting the live service.
- Accessibility regression that removes a WCAG 2.2 AA requirement.
- Performance budget breach causing core content delay beyond budget.
- Data loss, corruption or unauthorised access to production data.
- Broken critical journey (home, enquiry, contact, language switch).

## 5. Go / no-go

- **Go:** all blocking criteria met, no blocking rollback trigger,
  owner approval recorded.
- **No-go:** any blocking criterion missing, or a rollback trigger
  condition is observed; the release is reverted or re-tested.

## Risks

- Evidence gathering is manual and time-consuming; automation is required.
- Scope changes after acceptance invalidate the release.

## Acceptance criteria

- [ ] Blocking criteria list is complete (all Must requirements).
- [ ] Non-blocking criteria are explicitly separated.
- [ ] Evidence artefacts are enumerated.
- [ ] Rollback triggers and go/no-go rule are defined.

## Related documentation

- [Master requirements](../MASTER_REQUIREMENTS.md)
- [QA strategy](qa-strategy.md)
- [Test plan](test-plan.md)
- [Unit testing](unit-testing.md)
- [Integration testing](integration-testing.md)
- [E2E testing](e2e-testing.md)
- [Security testing](security-testing.md)
- [Accessibility testing](accessibility-testing.md)
- [Performance testing](performance-testing.md)
- [AI testing](ai-testing.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
