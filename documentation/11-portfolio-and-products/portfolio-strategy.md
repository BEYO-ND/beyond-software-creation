# Portfolio Strategy

**Status:** Proposed
**Owner:** Portfolio lead `[OWNER INPUT REQUIRED]`
**Audience:** owner, content, design, engineering, SEO, business development
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRT-001, REQ-PRT-002, REQ-PRT-003, REQ-PRT-004, REQ-BUS-006

---

## 1. Purpose

Defines how BEYO.ND presents its work: the portfolio streams, how maturity is
communicated, what may be shown without client permission and which approval
gates apply. The portfolio is an evidence surface, not a sales brochure, and
must remain credible when empty and when full.

## 2. Scope

Covers the public portfolio and product presentation strategy. It does not cover
the CRM pipeline, detailed templates (see [project presentation](project-presentation.md),
[product presentation](product-presentation.md), [case study framework](case-study-framework.md)),
or CMS field definitions (see [portfolio content model](portfolio-content-model.md)).
All client, product and project facts are owner-supplied `[OWNER INPUT REQUIRED: portfolio catalogue]`.

## 3. Three portfolio streams

| Stream | Purpose | Belongs here | Does not belong here |
| --- | --- | --- | --- |
| Engineered Solutions | Show engineering work that solved a business problem | Delivered or in-flight solutions, internal platforms, permissioned client work | Generic capability marketing, unnamed work with no verifiable contribution |
| BEYO.ND Products | Show owned products, platforms and experiences | Products and experiences owned by BEYO.ND in any lifecycle state | One-off client projects, internal scripts with no product intent |
| Research & Experiments | Show curiosity, method and learning | Studies, prototypes, benchmarks, negative results with lessons | Unreviewed AI output, abandoned work with no documented lesson |

Each stream has its own listing group and honest empty state; all share one
lifecycle vocabulary and one permission model.

## 4. Honesty policy

1. Every item displays a lifecycle status; no item is ever shown without one.
2. No customer, testimonial, client logo, partner, certification, award, result
   or statistic is invented. Verified outcomes require an owner-approved source.
3. A capability is described as a capability, never as a commercial achievement.
4. Simulations, estimates and AI-assisted outputs are labelled **simulation** or
   **preliminary** and never presented as measured results.
5. Client-specific work is published only with a written permission record; see
   [confidentiality rules](confidentiality-rules.md).
6. Numbers carry their basis: measured, modelled or estimated, plus a source label.
7. Superlatives ("world-class", "unique") are avoided unless the owner supplies
   documented evidence and approves the wording.
8. Withdrawn items are removed promptly and never silently replaced with a
   different claim.

## 5. Maturity states

The five lifecycle states are mandatory vocabulary. They describe maturity, not
marketing quality.

| State | Definition | Evidence expected | Public default | Review cadence |
| --- | --- | --- | --- | --- |
| Concept | A described idea with no working build | Problem statement, concept note | Owner-approved summary only | Every 6 months |
| Research | Active investigation or study | Questions, method, notes | Summary and findings when reviewed | Every 3 months |
| Prototype | A working demonstrator, not production software | Demo, known limits, date | Clearly labelled demo | Every 3 months |
| In Development | Actively being built toward release | Scope, current state, what is not ready | Status page, no availability claims | Every 3 months |
| Released | Available to its intended users | Release note, availability statement | Full detail | Every 6 months |

An item that is no longer maintained is unpublished or archived administratively;
the five-state vocabulary is not extended with informal labels. Status changes
are versioned in the CMS and shown in the audit log.

## 6. Editorial criteria

An item may enter the portfolio only when all of the following hold:

- [ ] A real problem is stated in plain language, without jargon as camouflage.
- [ ] BEYO.ND's contribution is clear and not inflated.
- [ ] Evidence matches the claimed maturity: a Concept has no result claims.
- [ ] Any client reference has an approved permission record.
- [ ] Owner sign-off exists for the item, its status and its imagery.
- [ ] English copy is final; Sinhala follows the translation workflow.
- [ ] Links resolve and referenced products or divisions are published.
- [ ] No NDA-protected detail can be inferred from text, slug, image or metadata.

## 7. What can be shown without client permission

Allowed, provided it cannot identify the client:

- The engineering method and problem-solving approach.
- Generic architecture patterns, described at a level the client would accept.
- Capability descriptions already published elsewhere on the site.
- The problem class ("order throughput for a distribution business").
- Fully synthetic or abstracted diagrams, clearly labelled as illustrative.
- Concept work and research that does not derive from client material.

Never shown without permission: client name, logo, screenshots, production data,
outcome figures, quotes, contract terms, timelines precise enough to identify the
engagement, or distinctive details that allow re-identification. When in doubt,
the item is treated as confidential and routed to the redaction workflow.

## 8. Approval gates

| Gate | Approver | Evidence | Failure outcome |
| --- | --- | --- | --- |
| G1 Item intake | Portfolio lead | Problem, draft status, owner sign-off | Item stays private |
| G2 Status verification | Product or project owner | Date-stamped evidence for the state | Status downgraded or hidden |
| G3 Permission | Owner plus client (if named) | Written permission record with scope and expiry | Named fields removed or item withheld |
| G4 Content review | Content lead | Template conformance, no invented claims | Returned for revision |
| G5 Bilingual review | Qualified Sinhala reviewer | Reviewed translation | English-only labelled fallback |
| G6 Publication | Publisher role | All gates passed, preview approved | Not published |
| G7 Periodic review | Portfolio lead | Status still accurate | Updated or unpublished |
| G8 Withdrawal | Content manager or above | Permission revoked or claim invalid | Unpublished within the agreed window |

## 9. Roadmap

| Phase | Portfolio outcome |
| --- | --- |
| Phase 1 | Both listing hubs live with an honest empty state and the status legend; zero items is acceptable and expected until the owner supplies a catalogue |
| Phase 2 | First BEYO.ND Products and Research & Experiments published from owner-supplied data |
| Phase 3 | Engineered Solutions published where permission exists |
| Phase 4 | Case studies only when real, permissioned stories exist |
| Continuous | Quarterly status review, semiannual permission review, immediate takedown on request |

## 10. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Optimistic status labels | Loss of trust, misleading claims | Evidence-based status review, audit trail, conservative defaults |
| Stale portfolio | Wrong availability claims | Review cadence, automated review-date reminders |
| Permission expiry overlooked | Legal and relationship damage | Expiry field, workflow alert, automatic unpublish flag |
| Empty portfolio reads as inexperience | Weak first impression | Honest explainer, research and product streams, no fake filler |
| Imagery leaks client identity | NDA breach | Redaction review, metadata stripping, anonymisation checklist |

## 11. Acceptance criteria

- [ ] All three streams are represented in the information architecture.
- [ ] Every published item carries one of the five lifecycle states.
- [ ] No item can be published without a permission record when it names a client.
- [ ] The portfolio renders honestly with zero published items.
- [ ] Status and permission reviews are scheduled and auditable.
- [ ] Every claim in a published item traces to an owner-approved source.

## 12. Related documentation

- [Portfolio content model](portfolio-content-model.md)
- [Project presentation](project-presentation.md)
- [Product presentation](product-presentation.md)
- [Case study framework](case-study-framework.md)
- [Demonstration strategy](demonstration-strategy.md)
- [Confidentiality rules](confidentiality-rules.md)
- [Products page specification](../04-information-architecture/page-specifications/products.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
