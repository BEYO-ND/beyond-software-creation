# Prioritisation

**Status:** Proposed (scoring model pending owner approval)
**Owner:** Product lead `[OWNER INPUT REQUIRED]`
**Audience:** owner, product, delivery, engineering, design
**Last updated:** 2026-12-18
**Related requirements:** REQ-RM-001, REQ-RM-002, REQ-GOV-004

---

## 1. Purpose

Explains how BEYO.ND decides what ships first, what waits and what is deliberately parked. It turns the L1–L4 scope split into ordered, defensible decisions so that the initial release earns trust before it adds immersion.

## 2. Scope

Covers features in the [feature inventory](feature-inventory.md). Infrastructure, security and accessibility requirements are not optional features and are always in scope for their phase.

## 3. Principles

1. **Trust before spectacle.** Correct, accessible, fast content precedes 3D, Character and AI.
2. **Dependencies beat preference.** SEO, CMS, i18n, design tokens and consent are enablers and go early.
3. **Risk first.** Work that retires a major unknown (Sinhala quality, 3D performance, AI honesty) is scheduled before it becomes a launch blocker.
4. **No silent scope creep.** A feature enters L1 only by owner-approved change in the [decision register](../00-project-governance/decision-register.md).
5. **Revisit Won't at every gate.** Deferred items are not forgotten.

## 4. MoSCoW summary

| Priority | Meaning | Representative items |
| --- | --- | --- |
| Must | L1 cannot launch without it | Bilingual shell, CMS, enquiry + secure upload, legal/trust pages, SEO foundations, consent, analytics, design system, a11y and performance gates |
| Should | Planned, may follow shortly after launch | Portal entry point, draft save/resume, search polish, 3D universe (if gate passes), Character entry, AI assessment |
| Could | Opportunistic within a phase | Voice interaction, transformation simulator, AI estimator, interactive portfolio demos |
| Won't (this release) | Documented for later | Full client portal, native apps, e-commerce, additional languages, multiplayer 3D, AR/VR |

## 5. Weighted scoring model

Each candidate is scored 1–5 on six criteria by product, design and engineering; scores are provisional until the owner reviews them.

| Criterion | Weight | 1 means | 5 means |
| --- | --- | --- | --- |
| Business value (BV) | 30% | Marginal | Directly supports credibility or enquiries |
| User value (UV) | 25% | Rarely needed | Essential to complete a core journey |
| Risk reduction (RR) | 15% | No risk retired | Retires a launch-blocking unknown |
| Reach (RE) | 10% | Few visitors | Almost every visitor |
| Confidence (CO) | 10% | Many unknowns | Validated, well understood |
| Effort efficiency (EF) | 10% | Very expensive | Small, contained change |

**Score** = `0.30·BV + 0.25·UV + 0.15·RR + 0.10·RE + 0.10·CO + 0.10·(6 − EF)`.

| Score band | Decision |
| --- | --- |
| ≥ 4.2 | Must – next release or enabling groundwork first |
| 3.5 – 4.19 | Should – plan in the nearest suitable phase |
| 2.8 – 3.49 | Could – opportunistically or after validation |
| < 2.8 | Won't – park and revisit |

The model is a conversation aid, not an oracle: a hard dependency or legal obligation overrides a low score, and the override is recorded with a reason.

## 6. Phase mapping

| Phase | Scope | Entry condition | Exit condition |
| --- | --- | --- | --- |
| 0 – Preparation | Owner inputs, stack sign-off, brand tokens, content seeds | Documentation approved | Logo/facts received or explicitly deferred; stack approved |
| 1 – L1 public release | Core bilingual site, CMS, enquiry, legal, analytics, SEO | Phase 0 exit | All L1 release criteria in the [PRD](product-requirements-document.md) met |
| 2 – 3D universe | Capability universe, spatial navigation, fallbacks | Phase 1 performance headroom proven | 3D meets its frame budget and fallback parity |
| 3 – Character | ORIN entry point, animation, optional voice | Name clearance; Sinhala voice research | Controls, consent and transcripts pass AC-05 |
| 4 – AI Laboratory | Assessment, concept generator, estimator, discovery | Grounding, evals and consent ready | Preliminary labelling and human review verified |
| 5 – Interactive portfolio | Living demos, architecture explorer, research lab | Portfolio content approved | Demos labelled by lifecycle status |
| 6 – Business operations | CRM pipeline, scheduling, notifications | Enquiry volume justifies it | Lead handover measurable |
| 7+ – Future | Client portal, market expansion | Separate owner decision | Separate programme |

## 7. Rationale for the L1 cut

- The site must be credible and usable before it is impressive; a broken enquiry form costs more trust than a missing 3D scene.
- Accessibility, performance and i18n are architectural, not additive. Retrofitting them after 3D is expensive and risky.
- The Character and AI Laboratory carry unresolved provider, privacy and quality questions (Sinhala voice, model grounding), so they are phased behind gates.
- The 3D universe is a signature differentiator but its performance envelope is unproven on the reference devices; the Phase 1 gate decides.
- CRM and portal work depends on real enquiries and a separate identity boundary.

## 8. Parking lot

| Item | Why parked | Revisit trigger |
| --- | --- | --- |
| Native mobile applications | Responsive web is in scope; native is out of scope | Evidence of a native-only need |
| E-commerce / payments | Public site is not a shop | Owner decision; portal may handle invoices |
| Additional languages | English/Sinhala is the agreed scope; architecture not blocking | Market expansion decision |
| Multiplayer / social 3D spaces | Cost, moderation and privacy burden | Proven single-user 3D value |
| AR/VR modes | Device support and content cost | Mature platform and owner budget |
| Public API / developer portal | Not required for launch | Product or partner demand |
| Community features (comments, profiles) | Moderation and privacy cost | Clear business case |
| Client portal modules | Separate L4 programme | Portal identity established |

## 9. Change control

1. Anyone may propose a change with a written rationale and the affected FR/feature IDs.
2. Product assesses impact on scope, dependencies, budget and the current phase; the model score is recalculated.
3. The owner approves changes that move an item between L1/L2/L3/L4 or alter the phase plan; it is recorded in the decision register.
4. Priorities are never silently overwritten: the old value and reason are kept in the change history.
5. At every phase gate, all `Won't` items are reviewed once; a "no" is recorded, not implied.

## 10. Risks and open questions

- Scoring is subjective until the owner reviews it; two evaluators may disagree by a full band.
- Phase dates and costs are deliberately absent; `[OWNER INPUT REQUIRED: budget and launch window]`.
- 3D and Character gates may fail, which would move signature experiences later than the owner expects.
- Enquiry volume targets needed for Phase 6 justification are unknown.

## 11. Acceptance criteria

- [ ] Every feature in the inventory has a priority and a phase.
- [ ] Owner approves the L1 cut and the scoring weights.
- [ ] Overrides of the model are documented with a reason.
- [ ] Parking-lot items have an explicit revisit trigger.

## Related documentation

- [Feature inventory](feature-inventory.md)
- [Product requirements document](product-requirements-document.md)
- [Functional requirements](functional-requirements.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md)
- [Decision register](../00-project-governance/decision-register.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [User stories](user-stories.md)
