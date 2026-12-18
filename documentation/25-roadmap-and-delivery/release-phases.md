# Release Phases

**Status:** Proposed
**Owner:** Project lead `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-RM-001, REQ-GOV-004

---

## 1. Purpose

Defines what ships in each release, entry and exit gates, feature-flag policy
and the mapping to scope levels. Complements the narrative in the
[master roadmap](master-roadmap.md).

## 2. Release naming

| Release | Name | Scope level |
| --- | --- | --- |
| R0 | Documentation | L0 |
| R1 | Core Public Website | L1 |
| R2 | 3D Universe | L2 |
| R3 | Digital Character | L2 |
| R4 | AI Laboratory | L2 |
| R5 | Interactive Portfolio | L2 |
| R6 | Business Operations | L3 |
| R7+ | Continuous Innovation | L4 |

## 3. R1 – Core Public Website (initial public release)

**Included (Must):**

- Home, Philosophy, About.
- Engineering hub + division template.
- Solutions, Industries hub/detail.
- Products listing/detail (lifecycle statuses; may be sparse and honest).
- Research overview, Insights listing/article.
- Contact, structured enquiry, secure upload, reference status.
- Privacy, Terms, Security, Accessibility.
- Language: English + Sinhala.
- 404/500.
- CMS, RBAC, audit logs, media.
- Analytics, SEO, performance, accessibility baselines.
- Portal entry point.

**Included (Should, if capacity):**

- Basic site search.
- Consultation scheduling.
- Publication listing.
- Business assessment (non-AI questionnaire).
- Announcement/status banner.

**Excluded:** 3D universe, voice character, AI agents, CRM automation, portal.

**Entry criteria:**

- Owner logo and company facts available, or affected pages explicitly deferred.
- Stack approved.
- Design tokens implemented.
- Sinhala translator/reviewer engaged.
- Legal reviewer engaged.
- Infrastructure accounts available.

**Exit criteria (launch gate):**

- [ ] All Must pages complete in both languages (or documented deferral).
- [ ] CMS content reviewed.
- [ ] Enquiry flow end-to-end tested including upload and notification.
- [ ] WCAG 2.2 AA audit passed for released templates.
- [ ] Core Web Vitals within budget on test devices.
- [ ] Security review and no open critical/high.
- [ ] Privacy notice and terms reviewed.
- [ ] SEO technical audit passed (hreflang, canonicals, sitemap, schema).
- [ ] Analytics events verified.
- [ ] Backup/restore drill passed.
- [ ] Owner sign-off.

## 4. R2 – 3D Universe

**Included:** hub, capability universe, systems thinking scene, research lab,
product gallery, character stage (static), quality tiers, fallbacks, DOM
mirrors.

**Entry:** R1 stable; 3D assets ready; budgets defined.
**Exit:**

- [ ] ≥ 30 fps on reference mid-tier mobile at medium quality; 60 fps on
      reference desktop.
- [ ] Every scene has an accessible HTML equivalent.
- [ ] Reduced motion mode tested.
- [ ] Asset payload within budget.
- [ ] No regression in R1 Core Web Vitals.
- [ ] Art direction approved.

## 5. R3 – Digital Character

**Included:** ORIN model/rig, text chat, voice (English first), Sinhala availability per evaluation, guidance, controls, privacy notices, transcripts.

**Entry:** R2 runtime; speech provider evaluation; name clearance.
**Exit:**

- [ ] Controls all functional (start/pause/mute/animation/close/text-voice/language).
- [ ] No autoplay audio; consent recorded.
- [ ] Latency within voice budget.
- [ ] Sinhala quality documented honestly; no overclaiming.
- [ ] Accessibility review (keyboard, screen reader, captions/transcript).
- [ ] Cost caps tested.
- [ ] Privacy review signed off.

## 6. R4 – AI Laboratory

**Included:** assessment, concept generator, estimator, discovery, agent set, evaluation harness.

**Entry:** R1 content; AI infra; DPAs; guardrails.
**Exit:**

- [ ] Evaluation thresholds met (groundedness, factuality, refusal, safety).
- [ ] Every output labelled preliminary where applicable.
- [ ] Prompt-injection red team passed.
- [ ] Human review path functional.
- [ ] Cost and rate limits configured.
- [ ] Kill switch tested.

## 7. R5 – Interactive Portfolio

**Included:** portfolio streams, demos, architecture explorer, research lab, case studies (permission only).

**Entry:** R4 demos; owner content/permissions; media.
**Exit:**

- [ ] Written permission per item.
- [ ] Lifecycle status displayed.
- [ ] Demos use synthetic data and are labelled.
- [ ] No invented results.
- [ ] Accessibility and performance checks.

## 8. R6 – Business Operations

**Included:** CRM pipeline, assignment, scheduling, notification workflows, admin reporting, external CRM adapter if needed.

**Entry:** R1 enquiry data; owner CRM choice; provider approvals.
**Exit:**

- [ ] Enquiry → lead → consultation → outcome flow tested.
- [ ] Audit logging verified.
- [ ] Personal data retention enforced.
- [ ] Staff trained.
- [ ] Support runbooks updated.

## 9. R7+ – Continuous Innovation

Quarterly increments from the experience catalogue and research backlog. Each increment passes the same gates proportional to its risk.

## 10. Feature flags

- Flags gate every L2+ experience.
- Naming: `feature.<area>.<name>`.
- Owners and expiry dates are recorded; stale flags are removed.
- No flag may bypass accessibility or security controls.
- Flag state is auditable.
- Kill switches exist for AI and voice.

## 11. Release readiness summary

A release ships only when:

1. Scope is agreed.
2. Quality gates for its risk level pass.
3. Rollback is tested.
4. Communication is prepared.
5. Owner approval is recorded.

## Related documents

- [Master roadmap](master-roadmap.md)
- [Release checklists](release-checklists.md)
- [Release acceptance](../22-testing-and-quality/release-acceptance.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md)
