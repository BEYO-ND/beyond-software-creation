# Solution Concept Generator

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** AI engineering, architecture, conversation design, design, content, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-001, REQ-AI-003, REQ-AI-004, REQ-PRV-005, REQ-UX-006

---

## 1. Purpose

Specifies the Solution Concept Generator (PG-018, agent AGT-03): a consented flow
that drafts two or three conceptual solution directions from a problem brief,
with modules, trade-offs, risks and assumptions – explicitly as hypotheses for
architect review, never as validated architectures.

## 2. Scope

**In scope:** inputs, generation constraints, output structure, labels,
validation rules, export and review workflow.

**Out of scope:** the page layout
([AI Experiences specification](../04-information-architecture/page-specifications/ai-experiences.md)),
final architecture documents, estimation ([project estimation](project-estimation.md))
and technology selection.

## 3. Boundary

| It does | It does not |
| --- | --- |
| Frame the problem in structured terms | Declare the problem solved |
| Propose conceptual modules and their responsibilities | Produce production code or a final architecture |
| Show trade-offs and when an option fits poorly | Rank a winner as a validated decision |
| Surface risks and assumptions | Invent costs, timelines, vendors or benchmarks |
| Prepare a brief for an architect | Replace the architect's review |

## 4. Inputs

| Input | Required | Source | Rule |
| --- | --- | --- | --- |
| Problem brief | Yes | Business Assessment export or manual entry | Visitor reviews and edits |
| Constraints | Yes | Visitor | Technical, regulatory, timeline, team |
| Scale expectations | Optional | Visitor | "Unknown" is accepted |
| Existing systems | Optional | Visitor | Described, not connected |
| Preferences | Optional | Visitor | Must not suppress trade-off disclosure |
| Industry | Optional | Visitor | Selects vocabulary only |

No personal data is required. The interface warns against secrets and confidential details; the policy engine may refuse obvious credentials.

## 5. Generation constraints

- Exactly two or three concept cards per run.
- Every card answers a different problem emphasis; cards must differ substantively, not cosmetically.
- Each proposed module has a responsibility, a rationale and at least one assumption.
- Technology references use capability categories (relational database, vector search, queue) and may name a technology only when it appears in approved BEYO.ND content; no vendor claims or prices.
- No client, project, certification, award, metric or result may be mentioned.
- No dates, effort, cost or staffing.
- No statement that BEYO.ND has built, delivered or validated anything unless it is published content.
- The visitor can regenerate one card, edit, and select up to two for handoff.

## 6. Output structure

Each concept card contains:

| Section | Content | Validation |
| --- | --- | --- |
| Problem framing | Who has the problem, what happens, why it matters | Must cite the visitor's brief, not invent facts |
| Proposed modules | Name, responsibility, key data, interfaces | At least three modules; each with a rationale |
| Conceptual architecture | Layers (experience, application, data, integration, intelligence, security), data flow description and external dependencies | Rendered from structured fields; no free-form diagram code |
| Trade-offs | What this option optimises, what it sacrifices | At least two trade-offs per card |
| Risks | Technical, delivery, adoption and security risks | Each with a mitigation or a question |
| Assumptions | What must be true | Separated from facts and numbered |
| Open questions | What an architect would ask | At least three |
| Fit note | When this option is a good or bad fit | Required, including a bad-fit case |
| Next steps | Review, consultation or enquiry | Never "sign here" |

## 7. Labels and language rules

Every card carries **"Concept – preliminary, not validated by BEYO.ND. For
architect review."** Language rules:

- "Proposed", "hypothesis", "would need validation" – never "validated",
  "production-ready", "best", "guaranteed" or "proven".
- BEYO.ND is written exactly as `BEYO.ND`; the company is BEYOND Software Creation.
- No invented brand facts, no customer stories, no implied certifications.
- Uncertainty is stated: "This assumes X; if X is false, option B may fit better."
- Estimates of scale are qualitative or clearly labelled assumptions.

## 8. Validation rules

The output guard enforces, in order:

1. **Schema:** required sections and types; reject missing fields.
2. **Fact check:** any BEYO.ND claim must match approved content or be removed; a claim without a source is blocked.
3. **Brand check:** name spelling, no invented assets, no competitor comparison.
4. **Commercial check:** no price, date, guarantee or discount.
5. **Validation check:** banned words in the "validated" family; labels present.
6. **Safety check:** no secrets, no personal data, no harmful instructions.
7. **Consistency check:** modules referenced in the architecture exist in the module list; assumptions are not restated as facts.

A failed check returns the card to repair once, then refuses with an explanation and the architect route.

## 9. Export to brief

The visitor can export the selected cards as a structured brief (Markdown or PDF) containing: the problem framing, the cards, assumptions, open questions, labels, provenance (agent and prompt versions, date) and a disclaimer. Export never sends anything; handoff to BEYO.ND uses the enquiry flow with a reference number and architect review.

## 10. Review workflow

`draft` → `visitor-edited` → `submitted` → `architect-reviewed` → `closed`.

An architect can accept, amend or reject; notes are visible to the visitor after submission. Nothing becomes a BEYO.ND proposal until the commercial process, which is outside this tool. `[OWNER INPUT REQUIRED: architect reviewer rota and response target]`.

## 11. Failure modes

| Failure | Behaviour |
| --- | --- |
| Brief is too vague | Ask two clarifying questions before generating |
| Concepts are near-duplicates | Regenerate with an explicit difference requirement |
| Unsupported company claim | Guard removes it and flags the card |
| Visitor pastes secrets | Block, warn, clear the field |
| Provider outage | Preserve inputs; offer the standard form |
| Sinhala quality low | State it; offer English or human support |

## 12. Metrics

Usefulness rating · architect acceptance rate · edit distance · card selection
rate · handoff conversion · groundedness · banned-claim rate · cost per run.

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Concepts look authoritative | Premature commitment | Labels, trade-offs, bad-fit notes, review |
| Plagiarised or generic architecture | Credibility | Grounding on BEYO.ND content, architect review |
| Module sprawl | Unusable output | Module cap and rationale per module |
| Visitor adds confidential data | Privacy | Warnings, policy refusal, retention rules |
| Sinhala overpromised | Trust | Honest quality statement |

## 14. Acceptance criteria

- [ ] Every card is labelled preliminary and unvalidated.
- [ ] Every module has a rationale and every card lists assumptions and trade-offs.
- [ ] No price, date, client or certificate is generated.
- [ ] The output passes schema, fact, brand and validation checks.
- [ ] Export includes provenance and labels.
- [ ] Architect review is required before any external reuse.
- [ ] The flow works without AI via the standard enquiry.

## Related documentation

- [Agent catalogue](agent-catalogue.md)
- [Business assessment](business-assessment.md)
- [Project estimation](project-estimation.md)
- [Conversational intelligence](conversational-intelligence.md)
- [AI safety](ai-safety.md)
- [AI Experiences page specification](../04-information-architecture/page-specifications/ai-experiences.md)
