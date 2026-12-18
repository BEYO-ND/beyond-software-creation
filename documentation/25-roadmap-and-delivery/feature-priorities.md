# Feature Priorities

**Status:** Proposed
**Owner:** Project lead `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-RM-001

---

## 1. Purpose

A transparent scoring model for deciding what to build, when, and what to
deliberately not build. Priorities are revisitable decisions, not permanent
truths.

## 2. Scoring model

Each candidate is scored 1–5 on:

| Factor | Meaning |
| --- | --- |
| Value | Business/visitor value and strategic fit |
| Reach | Share of target visitors affected |
| Confidence | Evidence that the value is real |
| Effort | Relative build+maintenance cost (higher = more effort) |
| Risk | Technical, privacy, security or delivery risk (higher = riskier) |

Priority score:

```
Score = (Value × Reach × Confidence) / (Effort × Risk)
```

The score orders the backlog; it does not overrule must-have requirements
(legal, accessibility, security).

## 3. Tier definitions

| Tier | Meaning | Rule |
| --- | --- | --- |
| P0 | Non-negotiable for a release | Legal, security, accessibility, core content |
| P1 | High value, planned | Next release |
| P2 | Valuable, later | Roadmap |
| P3 | Opportunistic | Only with spare capacity |
| Parked | Not now | Revisit at a phase gate |

## 4. Priority table (representative)

| Feature | Value | Reach | Confidence | Effort | Risk | Tier | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Bilingual core pages | 5 | 5 | 5 | 4 | 2 | P0 | 1 |
| Contact + structured enquiry | 5 | 4 | 5 | 2 | 2 | P0 | 1 |
| Secure uploads + reference status | 4 | 3 | 4 | 3 | 3 | P0 | 1 |
| CMS + RBAC + audit | 5 | 5 | 5 | 3 | 2 | P0 | 1 |
| Privacy/terms/accessibility pages | 5 | 5 | 5 | 1 | 2 | P0 | 1 |
| SEO foundations | 5 | 5 | 5 | 2 | 1 | P0 | 1 |
| Analytics | 4 | 5 | 4 | 1 | 1 | P1 | 1 |
| Search | 4 | 4 | 4 | 2 | 2 | P1 | 1 |
| Consultation scheduling | 4 | 3 | 3 | 2 | 2 | P1 | 1/6 |
| Business assessment (non-AI) | 4 | 3 | 3 | 2 | 1 | P1 | 1 |
| 3D hub + capability universe | 5 | 4 | 3 | 5 | 5 | P1 | 2 |
| Systems thinking experience | 5 | 3 | 3 | 4 | 4 | P1 | 2 |
| Character text guidance | 4 | 4 | 3 | 4 | 4 | P2 | 3 |
| Character voice | 3 | 3 | 2 | 5 | 5 | P2 | 3 |
| AI assessment | 4 | 4 | 3 | 4 | 4 | P2 | 4 |
| Solution concept generator | 4 | 3 | 2 | 4 | 4 | P2 | 4 |
| Project estimator | 4 | 3 | 2 | 3 | 5 | P2 | 4 |
| CRM automation | 3 | 2 | 3 | 3 | 3 | P2 | 6 |
| Client portal (full) | 4 | 2 | 3 | 5 | 4 | Parked | 7+ |
| Native mobile apps | 2 | 3 | 2 | 5 | 4 | Parked | – |
| User accounts on public site | 2 | 2 | 2 | 3 | 4 | Parked | – |
| Session replay analytics | 1 | 2 | 2 | 2 | 5 | Parked | – |
| NFT / blockchain collection | 1 | 1 | 1 | 4 | 5 | Parked | – |

## 5. Decision rules

1. P0 items are never displaced by P1+.
2. A feature that cannot meet accessibility or privacy gates is not built.
3. A feature without an owner or maintenance plan is not scheduled.
4. Demos do not enter production as final features.
5. Portfolio items never outrank security or core content.
6. AI features require an evaluation plan before build.

## 6. Parking lot

Parked items remain documented with the reason. They are revisited at each
phase gate:
full portal, native apps, public accounts, session replay, blockchain, extra
languages, marketplace, payments on public site, physical installations.

## 7. How priorities change

- Any change is recorded in the decision register.
- The owner may force a priority with a recorded rationale.
- Scoring is re-run after each phase retrospective.
- Estimates improve with evidence; scores are not frozen.

## 8. Acceptance criteria

- [ ] Owner approves the scoring model and representative priorities.
- [ ] Each scheduled feature has a tier and phase.
- [ ] Parked items have reasons.
- [ ] Priorities are reviewed at every phase gate.

## Related documents

- [Master roadmap](master-roadmap.md)
- [Release phases](release-phases.md)
- [Prioritization (product)](../03-product-requirements/prioritization.md)
- [Decision register](../00-project-governance/decision-register.md)
