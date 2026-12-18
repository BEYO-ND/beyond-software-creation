# Innovation Strategy

**Status:** Proposed
**Owner:** Experience design lead `[OWNER INPUT REQUIRED]`
**Audience:** owner, product, design, engineering, content, brand and legal review
**Last updated:** 2026-12-18
**Related requirements:** REQ-EXP-001 … REQ-EXP-005, REQ-BUS-001, REQ-UX-001, REQ-UX-006, REQ-PRV-001

---

## 1. Purpose

This document states how BEYO.ND decides which original experiences are worth
building. It defines the philosophy, the evaluation criteria, the scorecard, the
build/buy/partner rules and the intellectual-property discipline that govern the
concepts in the [experience catalogue](experience-catalogue.md).

## 2. Scope

**In scope:** principles for experience-led engineering; criteria and scoring for
new concepts; sourcing rules; IP and licence considerations; portfolio governance.

**Out of scope:** the detailed specification of each experience (see the catalogue
and its individual documents); rendering architecture
([3D vision](../07-three-dimensional-experience/3d-vision.md)); AI agent
architecture ([AI architecture](../10-ai-ecosystem/ai-architecture.md)).

## 3. Philosophy of experience-led engineering

An experience is an explanation, not a decoration. BEYO.ND builds interactive
experiences because some engineering ideas – how systems connect, how a decision
changes a business, how a capability fits a problem – are understood better when
they can be explored than when they are only read.

The philosophy rests on six commitments:

1. **Experiences must teach something true.** Every interactive element maps to
   a statement that the conventional HTML pages also make. Spectacle without
   meaning is rejected.
2. **The page is the product; the scene is a view.** Content is server-rendered
   and complete without 3D, motion, audio or AI.
3. **Optional by default.** No experience auto-starts, traps focus or withholds
   content behind an intro.
4. **Craft over novelty.** A quiet, well-made interaction outranks a fashionable
   effect that ages quickly.
5. **Honesty is part of the design.** Uncertainty, assumptions and simulation
   labels are visible in the interface, not buried in a footnote.
6. **Nothing ships before its content exists.** An experience built on empty or
   unapproved content is a prototype for the drawer, not a release.

## 4. Experience criteria

Every concept is judged against six criteria. A concept that fails a blocking
criterion is not built in its current form.

| Criterion | Question | Minimum evidence | Gate |
| --- | --- | --- | --- |
| Meaning | Does it answer a real visitor question that text alone answers less well? | Content map linking every interaction to a true statement | No orphan spectacle |
| Originality | How different is it from widely used patterns, honestly assessed? | Dated desk research and prior-art notes | Assessment with stated uncertainty; never "unprecedented" |
| Accessibility | Is the complete information available without 3D, motion, audio or AI? | HTML mirror specification, keyboard and screen-reader plan | WCAG 2.2 AA design; blocking |
| Performance | Does it respect device and network budgets at every quality tier? | Asset budget, quality-tier plan, CI measurement plan | Blocking |
| Privacy | Does it collect the minimum, with purpose, consent and retention? | Data inventory and retention note | Blocking where personal data is involved |
| Business value | Does it help a visitor decide, or help BEYO.ND earn justified trust? | Journey linkage and an honest hypothesis | At least one testable hypothesis; no fabricated ROI |

## 5. Evaluation scorecard

Each criterion is scored 1–5. The anchors below keep scores comparable between
reviewers.

| Score | Anchor |
| --- | --- |
| 1 | Fails the criterion or cannot be evidenced |
| 3 | Credible but unproven; needs work before prototyping |
| 5 | Strong evidence and a clear design; ready to prototype |

| Criterion | Weight | 1 looks like | 5 looks like |
| --- | --- | --- | --- |
| Meaning | 20% | A visual effect with no question answered | A visitor can explain a system after using it |
| Originality | 15% | A stock template with a new colour | A distinctive BEYO.ND-specific content or interaction model |
| Accessibility | 20% | 3D-only information | The DOM path is complete and pleasant |
| Performance | 15% | Unbudgeted heavy assets | Tiered, lazy, measured |
| Privacy | 10% | Unnecessary personal data | No personal data, or minimal and consented |
| Business value | 20% | No journey link | Clear path to understanding, enquiry or trust |

**Decision rules (Proposed):**

- Any criterion below 3 → revise or hold.
- Accessibility or privacy failing → not releasable, regardless of average.
- Weighted average ≥ 3.5 → prototype; ≥ 4.0 with all blocking gates passed →
  build candidate.
- The scorecard is a decision aid, not proof of value. Scores and their
  uncertainty are recorded, never presented as measured outcomes.

## 6. Build, buy and partner rules

| Concern | Default | Rule | Example |
| --- | --- | --- | --- |
| Experience logic and content model | Build | Own what expresses the BEYO.ND idea | Systems Thinking layering, brief labels |
| Rendering, physics, UI primitives | Buy or use open source | Proven libraries over bespoke engines | Three.js, React Three Fiber, Radix |
| AI models and inference | Buy through abstraction | Never couple to one provider | Model-provider abstraction per ADR-010 |
| Specialist content | Partner | When expertise is not in house | Legal review, native Sinhala review |
| Translation | Partner plus internal review | Machine drafts are never final | Sinhala publication workflow |
| 3D assets | `[OWNER INPUT REQUIRED: in-house vs commissioned]` | Decide per phase with a budget | Scene models, textures |
| Infrastructure | Buy managed services | Boring where it matters | PostgreSQL, object storage |

A buy or partner exception is recorded with its reason, cost owner and exit plan.
Defaulting to building is allowed only when the concern is a differentiator and a
maintainer is named.

## 7. Intellectual-property considerations

- **Own names and copy.** Experience names, their descriptions and the ORIN
  character identity are BEYO.ND-authored. Public use of ORIN waits on
  trademark clearance (`[DECISION PENDING]`, decision register D-025).
- **Original expression, not imitation.** Prior-art review is recorded before
  design. A common pattern may be used; a competitor's distinctive visual or
  interaction expression is not copied.
- **Third-party licences.** Fonts, 3D models, textures, audio and libraries are
  registered with licence, attribution, expiry and commercial-use status.
  `[RESEARCH REQUIRED: Sinhala font licensing and embedding terms]`.
- **Open source.** Approved licences only; copyleft dependencies need a recorded
  review before entering proprietary frontend code.
- **AI-generated assets.** Provenance, provider terms and human review are
  recorded; disclosure follows applicable policy and the AI transparency rules.
- **Authorship records.** Each asset and experience records its author, reviewer
  and source in the CMS or asset metadata.
- **Ownership of the documentation.** `[OWNER INPUT REQUIRED: confirm copyright
  statement for BEYOND Software Creation]`.

## 8. Portfolio governance

1. **Concept:** recorded in the [catalogue](experience-catalogue.md) with all
   required fields.
2. **Scorecard review:** the six criteria are scored and dated.
3. **Prototype gate:** a bounded prototype proves the core interaction and the
   DOM mirror.
4. **Experience review:** accessibility, performance, privacy and content truth
   are signed off.
5. **Phase commitment:** the [roadmap](experience-roadmap.md) assigns a phase;
   the owner approves movement.
6. **Retirement:** an experience that misses its success signals is archived
   with its findings, not silently abandoned.

## 9. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Novelty for its own sake | Cost without comprehension | Meaning criterion and content map |
| 3D performance on mid-tier phones | Abandonment | Quality tiers, budgets, HTML-first |
| Originality claims without evidence | Credibility damage | Dated research, uncertainty stated |
| Accessibility deferred to the end | Rework or exclusion | Blocking gate at concept stage |
| Licensing surprises | Legal or rework cost | Licence register before release |
| Scope creep across fifteen concepts | Nothing finished | Roadmap sequencing and phase gates |

## 10. Acceptance criteria

- [ ] The six criteria are used in every concept review.
- [ ] A dated scorecard exists for each catalogue item before prototyping.
- [ ] No "unprecedented" claim appears without credible, dated research.
- [ ] A licence register exists before any third-party asset ships.
- [ ] Every experience has an HTML-equivalent plan.
- [ ] Build/buy/partner exceptions have a recorded reason and exit plan.
- [ ] The owner has approved the phase commitments in the roadmap.

## Related documentation

- [Experience catalogue](experience-catalogue.md)
- [Originality research](originality-research.md)
- [Experience roadmap](experience-roadmap.md)
- [AI strategy](../10-ai-ecosystem/ai-strategy.md)
- [3D vision](../07-three-dimensional-experience/3d-vision.md)
- [Decision register](../00-project-governance/decision-register.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
