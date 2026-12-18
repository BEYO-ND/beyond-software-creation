# Experience Roadmap

**Status:** Proposed
**Owner:** Experience design lead `[OWNER INPUT REQUIRED]`
**Audience:** owner, product, design, engineering, 3D, AI, delivery and QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-EXP-001 … REQ-EXP-005, REQ-RM-001, REQ-RM-002, REQ-3D-003

---

## 1. Purpose

Sequences the fifteen experiences in the [catalogue](experience-catalogue.md)
across Phases 2–7, with dependencies, effort classes, risk, release criteria and
an explicit statement about the initial release (L1).

## 2. Scope

**In scope:** phase placement, sequencing rationale, gates, effort classes and
release criteria. **Out of scope:** dates, prices and staffing – none are
fabricated; they require owner inputs. This roadmap does not commit the owner to
delivery.

## 3. Planning basis

- Phase 1 is the core bilingual public website (L1). Phase 2 introduces the 3D
  Universe, Phase 3 the Character, Phase 4 the AI Laboratory, Phase 5 the
  interactive research and product layer, Phase 6 business operations, Phase 7
  future expansion.
- The phase model follows the [scope levels](../00-project-governance/scope-and-boundaries.md)
  and the decision register (D-026: initial release excludes 3D and Character
  unless gates pass).
- Dates and costs are deliberately absent until the owner supplies budget,
  staffing and priorities (`[OWNER INPUT REQUIRED: budget and delivery capacity]`).

## 4. Phase model

| Phase | Theme | Experience contribution | Entry gate |
| --- | --- | --- | --- |
| 2 | 3D Universe and ecosystem | Capability Universe, Systems Thinking scene, Dimension Dial prototype | 3D architecture, performance tiers, content taxonomy |
| 3 | Character and craft | Dimension Dial release, Architecture X-Ray, Sinhala Type Lab, Character-guided variants | Character gates, voice/Sinhala research, memory decision |
| 4 | AI Laboratory | Constraint Compass, Integration Gravity Map, Legacy Time Machine, Security Exposure Mirror, Decision Theatre, AI explanations in Systems Thinking, Business Transformation Simulator | AI evaluation suite, consent and privacy approvals, human review rota |
| 5 | Research and products | Research Constellation, Signal Garden, Product Pulse, Memory Walk | Publications and products content, Character stability, performance learnings |
| 6 | Business operations | No new experience by default; measurement, refinement, retirement | CRM and operations maturity |
| 7 | Future | Re-evaluation; new concepts from research | Owner decision and new evidence |

## 5. Sequencing

| Experience | Phase | Effort class | Key dependencies | Risk | Release criteria |
| --- | --- | --- | --- | --- | --- |
| EXP-03 Capability Universe | 2 | L | Taxonomy, CMS, 3D pipeline, HTML map | High – 3D legibility | DOM parity, perf budget, content approved |
| EXP-01 Systems Thinking (scene) | 2 | XL | Content model, scenario scripts, 3D pipeline | High – graph complexity | Engineer-reviewed templates, DOM parity |
| EXP-04 Dimension Dial (prototype) | 2 | M | Spatial navigation, accessibility | Medium – second navigation system | Keyboard parity, usability test |
| EXP-04 Dimension Dial (release) | 3 | M | Universe stability | Medium | No increase in lost sessions |
| EXP-05 Architecture X-Ray | 3 | M | Reference architecture content | Low-medium | Layer comprehension test |
| EXP-10 Sinhala Type Lab | 3 | S | Licensed Sinhala fonts, native review | Medium – font licensing | Guidance adopted, licence cleared |
| EXP-02 Business Transformation Simulator | 4 | M | Methodology review, chart components | Medium – misleading precision | Engineer sign-off on model and labels |
| EXP-06 Constraint Compass | 4 | S | Question bank, scoring rules | Low | Disclaimer and handoff tested |
| EXP-07 Integration Gravity Map | 4 | M | Integration taxonomy | Medium | Comprehension test, DOM parity |
| EXP-08 Legacy Time Machine | 4 | M | Modernisation content | Low | Content review |
| EXP-09 Security Exposure Mirror | 4 | M | Security lead review, legal | High – assurance misuse | No audit claims, red-team review |
| EXP-12 Decision Theatre | 4 | M | Templates, methodology note | Low-medium | Explainable ranking |
| EXP-01 Systems Thinking (AI) | 4 | M | AI platform, consent | Medium – grounding | Groundedness and refusal gates |
| EXP-11 Research Constellation | 5 | M | Publications, CMS | Medium – sparse content | At least ten reviewed publications |
| EXP-13 Signal Garden | 5 | L | Published data, 3D budgets | High – performance | Tiered performance pass |
| EXP-14 Product Pulse | 5 | M | Shipped products, owner approval | High – honesty | Status labels, no fake data |
| EXP-15 Memory Walk | 5 | M | Character, retention decision | Medium – intrusiveness | Opt-in, session-only default |

Effort classes: **S** = under 2 weeks of a small team; **M** = 2–6 weeks;
**L** = 6–12 weeks; **XL** = more than 12 weeks. These are relative classes for
planning, not commitments, prices or dates.

## 6. Dependencies between experiences

```mermaid
flowchart LR
    CU[Capability Universe] --> ST[Systems Thinking scene]
    ST --> DD[Dimension Dial]
    DD --> AX[Architecture X-Ray]
    ST --> AIEX[AI explanations]
    AIEX --> CC[Constraint Compass]
    AIEX --> IG[Integration Gravity Map]
    AIEX --> DT[Decision Theatre]
    DT --> BTS[Business Transformation Simulator]
    CH[Character] --> MW[Memory Walk]
    PUB[Publications] --> RC[Research Constellation]
    PROD[Products] --> PP[Product Pulse]
```

## 7. Initial release (L1)

**None of the fifteen experiences ships in L1.** The initial release contains the
core bilingual website, CMS, enquiry system, accessibility and performance
foundations. It may contain a static, clearly labelled description of the
experiences as future work, with no interactive demo, no 3D canvas and no AI chat.
The `/ecosystem/` page and the AI hub are Phase 2 and Phase 4 respectively, per the
page specifications. Any move into L1 requires an owner decision recorded in the
[decision register](../00-project-governance/decision-register.md).

## 8. Release gates

An experience is released only when all of the following are recorded:

- [ ] Content is approved and, where bilingual, Sinhala is reviewed by a native reviewer.
- [ ] The scorecard meets the thresholds in the [innovation strategy](innovation-strategy.md).
- [ ] A dated originality note exists.
- [ ] The DOM mirror is complete and WCAG 2.2 AA is verified.
- [ ] Performance budgets pass on the documented device matrix.
- [ ] Privacy review is complete, with consent, retention and deletion where personal data is involved.
- [ ] AI features pass the evaluation gates in [AI evaluation](../10-ai-ecosystem/ai-evaluation.md).
- [ ] Analytics events are defined with no personal data.
- [ ] The owner approves the phase movement.

## 9. Risk register

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| 3D work consumes the roadmap | High | High | HTML-first, one scene at a time, budgets |
| Content is not ready | High | High | Content readiness gate |
| AI features ship without evaluation | Medium | High | Release gate and kill switch |
| Fifteen concepts dilute focus | High | Medium | Sequence; hold the rest explicitly |
| Owner capacity for review | `[OWNER INPUT REQUIRED]` | High | Batching and named reviewers |
| Licensing delays (fonts, assets) | Medium | Medium | Early licence register |

## 10. Refinement and retirement

Phase 6 measures each released experience against its success signals. Failed
experiences are archived with findings, not maintained indefinitely. Success
signals are qualitative first (comprehension, parity) and quantitative second
(engagement, enquiry paths), with privacy-safe analytics only.

## 11. Owner decisions required

- `[OWNER INPUT REQUIRED: budget, team capacity and priority between phases]`
- `[OWNER INPUT REQUIRED: approve L1 containing no interactive experiences]`
- `[OWNER INPUT REQUIRED: in-house vs commissioned 3D assets]`
- `[OWNER INPUT REQUIRED: Sinhala font licensing budget]`
- `[DECISION PENDING: ORIN trademark clearance]`

## 12. Acceptance criteria

- [ ] Every catalogue concept has a phase or an explicit hold.
- [ ] No date, cost or staff number is invented.
- [ ] L1 is stated explicitly.
- [ ] Dependencies and release gates are documented.
- [ ] The owner has reviewed the sequence and effort classes.

## Related documentation

- [Experience catalogue](experience-catalogue.md)
- [Innovation strategy](innovation-strategy.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md)
- [Decision register](../00-project-governance/decision-register.md)
- [AI strategy](../10-ai-ecosystem/ai-strategy.md)
- [3D vision](../07-three-dimensional-experience/3d-vision.md)
