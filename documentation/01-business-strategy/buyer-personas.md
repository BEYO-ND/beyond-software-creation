# Buyer Personas

**Status:** Assumption – research-based hypotheses, not verified people
**Owner:** Marketing lead `[OWNER INPUT REQUIRED]`
**Audience:** content, design, marketing, product, sales
**Last updated:** 2026-12-18
**Related requirements:** REQ-BUS-004, REQ-BUS-005, REQ-SEO-005

---

## 1. Purpose

Provides decision-maker archetypes for the website so that content, navigation
and calls to action serve real evaluation behaviour. Each persona states what
the visitor is trying to decide – not a fictional biography.

## 2. Scope and discipline

Six buyer/evaluator personas for enterprise and mid-market organisations in Sri
Lanka and international markets. Every persona is an **Assumption** built from
the owner brief and common buying patterns – not interviews. No invented names,
faces, employers or quotes; personas label roles, never customer relationships,
and may be merged, split or invalidated after research while IDs stay. UX and
accessibility personas are covered in
[`../05-user-experience/user-personas.md`](../05-user-experience/user-personas.md).

## 4. P1 – Owner / Managing Director (SME)

| Attribute | Detail |
| --- | --- |
| Context | Runs a growing company; personally accountable for spend; may be non-technical |
| Goals | Fix an operational bottleneck, modernise, avoid wasting money on the wrong vendor |
| Frustrations | Vendor jargon, unclear pricing, feeling sold to, websites that hide the people behind them |
| Evaluation criteria | Perceived competence, plain explanation, local reachability, visible risk management |
| Content needs | Industry-relevant problem framing, outcomes in plain English, clear next step, Sinhala option |
| Objection handling | Acknowledge unknowns; explain the discovery process; never promise a price or result |
| Language needs | English or Sinhala; short sentences; acronyms expanded |

## 5. P2 – CEO / Executive Sponsor (larger organisation)

| Attribute | Detail |
| --- | --- |
| Context | Sponsors a transformation or strategic system; delegates evaluation but controls the decision |
| Goals | Business impact, low reputational risk, a partner who can operate at board level |
| Frustrations | Vendors who cannot connect technology to business outcomes; vague roadmaps |
| Evaluation criteria | Strategic clarity, governance, security posture, references when they exist |
| Content needs | Transformation narrative, industry context, evidence of method, consultation route |
| Objection handling | Separate ambition from proof; show what is known and what requires discovery |
| Language needs | Executive English; Sinhala for local board contexts |

## 6. P3 – CTO / Technical Director

| Attribute | Detail |
| --- | --- |
| Context | Owns architecture, security and technical delivery risk; can veto any vendor |
| Goals | Validate engineering competence, interoperability, security and maintainability |
| Frustrations | Marketing pages with no depth; hand-wavy AI; lock-in; no trade-off discussion |
| Evaluation criteria | Architecture reasoning, standards, testing, observability, data handling, code quality signals |
| Content needs | Engineering Divisions, architecture material, ADR summaries, security and AI boundaries |
| Objection handling | Provide specifics and uncertainty; invite a technical conversation; never overclaim certifications |
| Language needs | Precise technical English; diagrams; versioned terminology |

## 7. P4 – Operations Manager

| Attribute | Detail |
| --- | --- |
| Context | Lives with the process that needs to change; often becomes the internal champion |
| Goals | Reduce manual work, errors and reporting burden without destabilising the team |
| Frustrations | Solutions designed without watching the work; long implementations; unclear training |
| Evaluation criteria | Practical fit, integration with existing tools, support, training, Sinhala availability |
| Content needs | Before/after process language, industry examples without false claims, short enquiry form |
| Objection handling | Ask about constraints; explain discovery; be explicit that estimates are preliminary |
| Language needs | Plain language; Sinhala commonly; minimal architecture jargon |

## 8. P5 – Enterprise Transformation Lead

| Attribute | Detail |
| --- | --- |
| Context | Runs a programme spanning departments, vendors and governance; reports to executives |
| Goals | Coherent roadmap, accountable partner, measurable outcomes, safe AI adoption |
| Frustrations | Fragmented vendors, unclear ownership, AI hype without controls, poor documentation |
| Evaluation criteria | Delivery governance, risk management, privacy, AI review process, roadmap clarity |
| Content needs | Approach, security/privacy, AI laboratory rules, assessment tool, consultation |
| Objection handling | Show governance and human review; distinguish preliminary output from approved work |
| Language needs | Enterprise English; bilingual stakeholder materials |

## 9. P6 – Technical Researcher / Partner

| Attribute | Detail |
| --- | --- |
| Context | Engineer, researcher, academic or partner doing due diligence or seeking collaboration |
| Goals | Understand technical originality, research direction and openness to collaboration |
| Frustrations | Vague "innovation" language; no citations; concepts presented as shipped products |
| Evaluation criteria | Technical honesty, publication quality, prototypes, clarity of research boundaries |
| Content needs | R&D, Publications, Laboratory, Engineering depth, contact for collaboration |
| Objection handling | State uncertainty; label concepts; explain what can and cannot be shared |
| Language needs | Technical English with defined terms |

## 10. Cross-persona content implications

| Implication | Requirement |
| --- | --- |
| Two depths on one page | Plain summary first, technical drill-down second (progressive disclosure) |
| Always a next step | Every persona path ends in a relevant action, never a dead end |
| Language choice visible | Language switch is available on every page, not buried |
| Proof labelled | Concept, simulation, preliminary and owner-input markers are visible |
| Forms respect role | Enquiry asks about problem and constraints, not only contact details |

## 11. Risks and open questions

- All personas are unvalidated. `[RESEARCH REQUIRED: 10–15 buyer interviews across segments]`
- SME owner and large-company CEO may need more distinct variants.
- Sinhala-language decision behaviour is not yet researched.
- International personas may differ in procurement and privacy expectations.
- Accessibility personas are separate and must not be merged into these.

## 12. Acceptance criteria

- [ ] Each persona is used by at least one journey and one page specification.
- [ ] Content templates serve both non-technical and technical depth.
- [ ] No persona implies a real customer or testimonial.
- [ ] Personas are revisited after research and marked Validated or Invalidated.

## Related documentation

- [Target audiences](target-audiences.md)
- [User journeys](../05-user-experience/user-journeys.md)
- [User personas](../05-user-experience/user-personas.md)
- [Value proposition](value-proposition.md)
- [Stakeholders](../00-project-governance/stakeholders.md)
