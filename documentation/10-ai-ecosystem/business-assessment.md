# Business Assessment

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** AI engineering, conversation design, business analysis, privacy, design, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-001, REQ-AI-003, REQ-AI-007, REQ-PRV-002, REQ-PRV-005

---

## 1. Purpose

Specifies the Business Assessment tool (PG-017, agent AGT-01): a consented,
guided flow that turns a described business problem into a structured
preliminary brief, which the visitor can edit and hand to a human engineer.

## 2. Scope

**In scope:** the flow, question bank, scoring model, outputs, labels,
disclaimers, data handling, consent and human handoff.

**Out of scope:** the page layout
([AI Experiences specification](../04-information-architecture/page-specifications/ai-experiences.md)),
prompt text, model choice and the downstream engineering review process.

## 3. Boundary

| The assessment does | The assessment does not |
| --- | --- |
| Ask structured questions and reflect answers | Diagnose a business |
| Name likely constraint areas with evidence | Guarantee that those are the real constraints |
| Offer option directions as hypotheses | Recommend a product, price or architecture |
| Prepare questions for an engineer | Replace an engineer, a consultation or an enquiry |
| Label uncertainty honestly | Score a business as "mature" or "immature" |

## 4. Flow

| Step | Purpose | Input | Output | Rule |
| --- | --- | --- | --- | --- |
| 0 | Consent | Read what is sent, retention and how to decline | Consent decision | Explicit, unticked; declining keeps the non-AI path |
| 1 | Context | Optional industry, organisation type, rough team band | Context summary | No personal details required |
| 2 | Problem | What happens, where, how often, who feels it | Problem statement | One problem per run; a second is parked as an open question |
| 3 | Current state | Process, systems, data, workarounds | Constraint candidates | "I don't know" is accepted |
| 4 | Constraints | Time, regulatory, technical, budget band if shared | Constraints list | Budget is optional and never required |
| 5 | Goals | Desired outcome, how success would be judged | Success criteria | No guarantee of achieving it |
| 6 | Review | Edit the brief, remove anything | Final input | The visitor confirms before generation |
| 7 | Generate | Produce the brief | Draft output | Labelled preliminary |
| 8 | Handoff | Download, copy, or request engineer review | Enquiry with reference | Only through the enquiry service |

Each step is one group per screen on mobile, with back, save/exit and the standard
form link always visible. No email is required to see the output.

### 4.1 Question bank (extract)

| Group | Example questions | Type | Why it is asked |
| --- | --- | --- | --- |
| Context | Which industry best fits? What kind of organisation? | Single choice, optional | Selects relevant vocabulary |
| Problem | What happens, and where? How often? What does it cost in time or rework? | Free text, chips | Separates symptom from process |
| Impact | Who is affected, and how is it felt? | Multi choice | Prioritises without inventing numbers |
| Current state | Which systems are involved? How does data move today? What workarounds exist? | Chips plus text | Reveals manual handoffs and duplication |
| Data | Is the needed data available, trusted, complete? | Scale plus "don't know" | Constraint candidate |
| Constraints | Regulatory, integration, timeline or team constraints? | Multi choice | Prevents unrealistic options |
| Goals | What outcome matters? How would you judge success? | Free text | Anchors the brief |

The bank is versioned in the prompt registry; every question has a purpose and can
be skipped unless it is essential.

## 5. Scoring model

The assessment produces a **constraint profile**, not a maturity score.

| Dimension | Evidence | Range |
| --- | --- | --- |
| Problem clarity | Specificity of the statement | Unclear · Partial · Clear |
| Impact | Stated scope and frequency | Low · Medium · High (self-reported) |
| Process complexity | Handoffs, systems, exceptions | Low · Medium · High |
| Data readiness | Availability, trust, completeness | Unknown · Weak · Moderate · Strong |
| Technology fit | Whether a system already exists that could help | Unknown · Gap · Partial |
| Change readiness | People, skills, sponsorship described | Unknown · Early · Ready |
| Urgency | Visitor's stated driver | Low · Medium · High (self-reported) |

Rules: each dimension shows the evidence it was inferred from; "Unknown" is a
valid result and lowers confidence rather than being guessed; ranges are
qualitative; deterministic rules handle structure, and the model only extracts
and summarises. The profile is explicitly **not** a judgement of the business.

## 6. Output structure

1. **Problem summary** – in the visitor's words, tightened.
2. **Constraint areas** – two to four, each with the evidence and a question.
3. **Option directions** – two or three hypotheses, each with when it fits and
   what would need validation.
4. **What an engineer would ask next** – five to eight questions.
5. **Assumptions and unknowns** – explicitly separated.
6. **Confidence** – low/medium, with the reason (for example, "several unknowns").
7. **Suggested next step** – engineer review, consultation, or standard enquiry.

## 7. Labels and disclaimers

Every output carries: **"Preliminary – generated by AI from your answers and not
reviewed by an engineer."** No architecture is called validated; no price, date or
guarantee appears. The brief states that it is a starting point for a human
conversation.

## 8. Data handling and consent

Before processing: what is sent to the AI provider, why, for how long, and how to
decline. No secrets or unnecessary personal data; the interface warns against pasting credentials. Inputs stay in the session unless submitted as an enquiry; submitted briefs follow the enquiry retention policy. No training on visitor data. Deletion is available. The provider and region are recorded in the privacy notice.

## 9. Human handoff

"Request engineer review" creates an enquiry through the standard contact flow,
with the brief attached, a reference number and status tracking. The response
target is `[OWNER INPUT REQUIRED: reviewer rota and response time]`. The visitor can
also book a consultation or use the standard form without AI. The handoff is
never automatic.

## 10. Failure modes

| Failure | Behaviour |
| --- | --- |
| Off-topic or multiple problems | Ask to pick one; park the rest |
| Very long input | Summarise with consent; show the summary |
| Sensitive data pasted | Warn, offer to clear, do not send to the provider |
| Provider unavailable | Preserve input; offer the standard form |
| Low-quality Sinhala | State honestly; offer English or human |
| Hallucinated constraint | Output guard checks against stated evidence; remove unsupported items |

## 11. Metrics

Completion rate · output usefulness rating · edit distance before handoff ·
reviewer acceptance · handoff conversion · groundedness · cost per run · Sinhala
quality per locale.

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Overconfident constraint claims | Misleading | Evidence per item, qualitative ranges |
| Visitors paste confidential data | Privacy | Warnings, redaction, consent |
| Output treated as a proposal | Commercial risk | Labels, no price, engineer handoff |
| Review bottleneck | Frustration | Rota and response target |

## 13. Acceptance criteria

- [ ] Consent precedes all AI processing and declining keeps the non-AI route.
- [ ] Every output is labelled preliminary and editable.
- [ ] Constraint areas cite the answers that support them.
- [ ] No price, date or guarantee appears.
- [ ] Handoff creates a tracked enquiry with a reference.
- [ ] The tool is usable in English and states its Sinhala quality honestly.
- [ ] No visitor input is used for training.

## Related documentation

- [Agent catalogue](agent-catalogue.md)
- [Conversational intelligence](conversational-intelligence.md)
- [AI safety](ai-safety.md)
- [AI evaluation](ai-evaluation.md)
- [AI Experiences page specification](../04-information-architecture/page-specifications/ai-experiences.md)
- [Contact page specification](../04-information-architecture/page-specifications/contact.md)
