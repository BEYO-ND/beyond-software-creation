# Master Roadmap

**Status:** Proposed
**Owner:** Project lead `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-RM-001, REQ-RM-002

---

## 1. Purpose

Sequences the BEYO.ND website from documentation to a continuously improving
engineering universe. No calendar dates or prices are asserted: none were
supplied, and fabricating them would be dishonest. Effort uses relative
complexity classes.

Complexity: **XS** (hours) · **S** (days) · **M** (1–3 weeks) · **L** (1–2 months)
· **XL** (multi-month).

## 2. Phase overview

| Phase | Name | Goal | Scope level | Complexity | Exit gate |
| --- | --- | --- | --- | --- | --- |
| 0 | Foundation | Brand, requirements, architecture, infrastructure, design system | L0 | L | Documentation approved; owner inputs tracked; technical stack signed off |
| 1 | Core Public Website | Essential bilingual pages, navigation, CMS, contact, legal, analytics, SEO | L1 | XL | L1 launch checklist passed |
| 2 | 3D Universe | Core 3D environments, spatial interaction, capability exploration, performance | L2 | XL | 3D performance and accessibility gates passed |
| 3 | Digital Character | ORIN design, animation, voice, lip-sync, bilingual conversation, guidance | L2 | XL | Character privacy/quality/performance gates passed |
| 4 | AI Laboratory | Business assessment, solution concepts, specialised agents, experiments | L2 | L | AI evaluation and safety gates passed |
| 5 | Interactive Portfolio | Product demos, architecture explorer, research laboratory, interactive case studies | L2 | L | Portfolio honesty and permission audit passed |
| 6 | Business Operations | Enquiry CRM, scheduling, communication workflows, admin expansion | L3 | M | Operational readiness review |
| 7 | Continuous Innovation | New experiences, research, integrations, products, international expansion | L4 | Ongoing | Quarterly roadmap review |

## 3. Phase 0 – Foundation

**Goal:** establish a trustworthy, decision-ready base.

Deliverables:

- This documentation set (governance, brand, requirements, IA, UX, design
  system, 3D, character, experiences, AI, architecture, security, privacy,
  i18n, SEO, performance, analytics, infrastructure, QA, portal, operations,
  roadmap).
- Owner input register (`[OWNER INPUT REQUIRED]` items).
- ADR set with stack recommendations.
- Phase 1 backlog and acceptance criteria.

Dependencies: owner availability for brand assets and facts.
Risks: logo latency (R-01), facts latency (R-02).
Priority: **Must**.
Acceptance: documentation validation passes; owner approves scope and roadmap.
Release condition: none (internal milestone).

## 4. Phase 1 – Core Public Website

**Goal:** a premium, bilingual, accessible, fast public site that tells the
BEYO.ND story honestly and captures enquiries.

Scope (Must):

- Home, Philosophy, About, Engineering overview + divisions, Solutions,
  Industries, Products (honest states), Research overview, Insights,
  Contact + structured project enquiry + secure upload + reference tracking,
  Privacy, Terms, Security, Accessibility, 404/500.
- English and Sinhala (professionally reviewed).
- CMS for editorial content with RBAC, drafts, scheduling, audit.
- Client Portal entry point (link/explanation only).
- Privacy-first analytics, consent where needed, SEO foundations, WCAG 2.2 AA,
  performance budgets.
- Brand/design tokens (from the official logo once supplied).

Should: search, consultation scheduling, announcement banner, business
assessment (text-based, no AI) as a lead magnet.

Could: lightweight Character launcher if it passes gates; a static 3D poster
moment.

Won't: full 3D universe, voice character, AI agents, CRM automation, portal.

Dependencies: owner logo, company facts, domain/DNS, cloud accounts, Sinhala
reviewer, legal review.
Risks: brand latency, translation quality, scope creep, legal notices.
Complexity: XL.
Acceptance: [release phases](release-phases.md) L1 checklist.
Release conditions: owner sign-off; no critical/high security findings;
accessibility audit passed for released templates; legal pages reviewed.

## 5. Phase 2 – 3D Universe

**Goal:** make the site spatially explorable without sacrificing access.

Scope:

- 3D runtime, quality manager, asset pipeline.
- Entry/Hub, Engineering Capability Universe, Systems Thinking environment,
  Research Lab, Product Gallery (as content allows), Character Stage (static).
- DOM mirrors, keyboard navigation, reduced-motion and no-WebGL fallbacks.
- Performance tiers and device adaptation.

Dependencies: Phase 1 design system, 3D assets (owner/commission), performance
budget validation.
Risks: mobile GPU limits (R-03), accessibility regressions (R-07), asset cost.
Complexity: XL.
Acceptance: 30 fps minimum on the reference mid-tier device with adaptive
quality; every scene has an equivalent HTML path; no blocking of core content.
Release conditions: accessibility and performance gates; owner art-direction
approval.

## 6. Phase 3 – Digital Character

**Goal:** a recognisable, useful BEYO.ND being that can guide and converse.

Scope:

- ORIN visual design and 3D model, rig, animation state machine.
- Lip-sync, facial animation, gesture set.
- Text conversation, then voice; English first, Sinhala evaluated honestly.
- Website guidance, capability explanation, product intros, assessment support.
- Controls: start, pause, mute, disable animation, close, text/voice, language.
- Privacy: consent, retention, deletion, provider disclosures.

Dependencies: Phase 2 runtime, speech provider evaluation, name clearance.
Risks: Sinhala voice quality (R-04), cost, latency, uncanny behaviour,
accessibility.
Complexity: XL.
Acceptance: functional, privacy, accessibility, performance and language
quality gates; provider benchmark documented.
Release conditions: no forced interaction; resource budgets met; owner
approval of personality.

## 7. Phase 4 – AI Laboratory

**Goal:** useful, bounded intelligence experiences with measurable honesty.

Scope:

- Business Assessment, Solution Concept Generator, Project Estimator,
  Project Discovery.
- Agents: Business Analysis, Requirements Discovery, Solution Architecture,
  Technology Recommendation, Estimation, Engineering Knowledge, Product
  Discovery, Website Guide, Research Assistant.
- Grounding on approved content, evaluation suite, cost controls, human review.

Dependencies: Phase 1 content, AI infrastructure, privacy review, provider DPAs.
Risks: fabrication (R-05), cost (R-19), prompt injection (R-12).
Complexity: L.
Acceptance: evaluation thresholds met; every output labelled; no company fact
fabrication in red-team tests; human handoff works.
Release conditions: AI security review; owner approves published agent
behaviour.

## 8. Phase 5 – Interactive Portfolio

**Goal:** demonstrate depth with honest, permissioned artefacts.

Scope:

- Portfolio streams and lifecycle statuses.
- Living product demos with synthetic data.
- Architecture explorer.
- Research laboratory.
- Interactive case studies (only with written permission).
- Demonstration strategy and fallbacks.

Dependencies: owner-supplied project/product inventory and permissions; media;
demos built by engineering.
Risks: confidentiality, fabricated-looking demos, maintenance of demos.
Complexity: L.
Acceptance: every item has permission and status; no invented results; demos
labelled and accessible.
Release conditions: owner content audit.

## 9. Phase 6 – Business Operations

**Goal:** turn enquiries into an accountable pipeline.

Scope:

- CRM workflows, lead assignment, follow-ups, activity history.
- Consultation scheduling.
- Notification workflows (email/WhatsApp/SMS adapters).
- Admin expansion, reporting.
- External CRM integration where an owner system exists.

Dependencies: owner CRM choice, communication provider approvals, privacy review.
Risks: integration complexity, personal data governance.
Complexity: M.
Acceptance: end-to-end enquiry-to-consultation flow tested; audit logs;
retention enforced.
Release conditions: operational readiness review.

## 10. Phase 7 – Continuous Innovation

**Goal:** compound the platform.

- New experiences from the catalogue.
- New research and publications.
- Product development and demos.
- International expansion and additional language evaluation.
- Client portal delivery through its own project.
- AI model and experience upgrades.
- Accessibility, performance and security maturation.

Cadence: quarterly roadmap review; annual architecture review.
Success: sustained quality KPIs, growing qualified enquiries, owner satisfaction.

## 11. Critical path

```
Owner brand assets ─┐
Owner company facts ├─→ Phase 1 content freeze → Phase 1 launch
Domain/cloud access ─┘

Phase 1 design system → 3D assets → Phase 2 → Phase 3 (character)
                                  └→ Phase 4 (AI) → Phase 5 (portfolio)
Phase 1 CMS → Phase 6 (CRM)
```

Owner-dependent items sit on the critical path; see
[dependencies](dependencies.md).

## 12. Sequencing rationale

- 3D and Character come after the core site so value is delivered early and the
  runtime is proven.
- AI follows the content and 3D foundations because it depends on grounded
  knowledge and UI surfaces.
- Portfolio depends on AI demos and content permissions.
- CRM can proceed in parallel with creative phases but is sequenced after stable
  enquiry forms.
- Portal is deliberately outside this roadmap except the entry point.

## 13. Governance

- Each phase starts with owner-approved scope and ends with a gate review.
- Changes require the [decision register](../00-project-governance/decision-register.md).
- The roadmap is revisited after every phase and quarterly thereafter.

## 14. Risks to the roadmap

| Risk | Effect | Mitigation |
| --- | --- | --- |
| Owner inputs late | Phases slip | Parallelisable work, explicit blockers |
| 3D performance | Phase 2 delay | Spike early, adaptive quality |
| Sinhala voice | Phase 3 reduced | Text-first fallback |
| AI quality | Phase 4 delay | Evaluation-first, narrow scope |
| Scope creep | All phases | Phase gates, MoSCoW |

## Related documents

- [Release phases](release-phases.md)
- [Feature priorities](feature-priorities.md)
- [Dependencies](dependencies.md)
- [Release checklists](release-checklists.md)
- [Future innovation roadmap](future-innovation-roadmap.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md)
