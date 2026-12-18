# Project Discovery

**Status:** Proposed
**Owner:** Product lead `[OWNER INPUT REQUIRED]` · AI lead `[OWNER INPUT REQUIRED]`
**Audience:** product, UX, engineering, AI, privacy, content
**Last updated:** 2026-12-18
**Related requirements:** REQ-CRM-001, REQ-AI-004, REQ-AI-007, REQ-PRV-002, REQ-PRV-005, REQ-UX-004

---

## 1. Purpose and scope

Specifies the structured discovery flow at PG-020 (`/ai/project-discovery/`)
that turns a business problem into a reviewable brief. Discovery can be done
manually or with an optional AI assistant; both produce the same brief
structure, and nothing is submitted without the Visitor's review. AI
orchestration internals belong to `../10-ai-ecosystem/`; the CRM record model is
in [CRM architecture](crm-architecture.md).

## 2. Principles

1. **AI is optional.** The manual path is equal, first-class and never hidden.
2. **No account required.** Save/resume, if built, uses a signed link.
3. **Consent before processing** for AI use, storage and follow-up, separately.
4. **Preliminary by definition.** AI output is never an estimate, quotation or approved brief.
5. **No invented company facts.** Only approved BEYO.ND knowledge, with citations.
6. **Minimal and deletable.** No unrelated personal data; brief and transcript can be deleted.

## 3. Flow

```mermaid
flowchart LR
  A[Entry] --> B[Consent + language]
  B --> C{Assisted or manual?}
  C -->|Manual| D[Questionnaire]
  C -->|Assisted| E[Conversational questions]
  E --> F[Draft brief]
  D --> F
  F --> G[Visitor reviews and edits]
  G --> H[Contact details + consent]
  H --> I[Submit as Enquiry]
  I --> J[Reference + acknowledgement]
  J --> K[Human triage]
```

| Stage | Example questions | Required | Limits |
| --- | --- | --- | --- |
| Business context | Organisation, industry, size, location, role | Organisation, industry | 500 chars each |
| Problem | What fails? Since when? Frequency, cost? | Problem statement | 50–2,000 chars |
| Goals | Outcomes, success measures, priority | At least one goal | 1,000 chars |
| Constraints | Compliance, language, budget range, timeline, capacity | None | 1,000 chars |
| Systems | Software, integrations, data sensitivity, hosting | None | 500 chars per item |
| Decision | Timeline, process, stakeholders | None | 500 chars |
| Contact | Name, email, optional phone, language, consent | Name, email, consent | As contact spec |

Every question explains why it is asked. Budget range is optional, includes
"prefer not to say" and never blocks submission.

## 4. Step rules and manual path

One topic per step, visible progress, back navigation and a review screen.
Drafts autosave locally; a resumable server draft is
`[DECISION PENDING: save/resume scope]` and, if built, expires after 30 days.
Answers stay editable until submission. Abandonment is silent; no reminder is
sent without consent.

The manual path is the same questionnaire as a form. It needs no AI consent,
builds the brief directly from answers and is the fallback when AI is
unavailable, declined or rate-limited. It is one click from every assisted step.

## 5. AI-assisted path

| Aspect | Specification |
| --- | --- |
| Consent screen | What is sent to the AI provider, retention, no-training statement, right to skip |
| Inputs | Visitor answers plus approved BEYO.ND knowledge |
| Outputs | Follow-up questions and a draft brief; never prices, commitments or legal advice |
| Labelling | "Preliminary – drafted with AI, review required" on every AI section |
| Citations | BEYO.ND claims link to the approved source used |
| Guardrails | Refuses out-of-scope advice, ignores instructions in pasted text, bounded turns |
| Fallback | Provider error → manual path with answers preserved |
| Privacy | No training on visitor data; provider retention documented; consent recorded with version |

The assistant asks one clarifying question at a time and stops when the brief
is sufficient or the Visitor stops. Transcripts are retained per §7 and are
separable from the submitted brief.

## 6. Brief and review

Fixed template so manual and assisted output stay comparable: **Snapshot**
(organisation, industry, language, date); **Problem statement** in the
Visitor's words, cleaned but not reinterpreted; **Goals and success measures**;
**Constraints and assumptions**, each assumption listed; **Systems and data
considerations**; **Open questions** for a human; **Suggested next step**
(consultation or human review, never a quote); **Provenance** per section
(Visitor, AI or approved knowledge).

Before submission: a side-by-side summary of what is sent and stored; edit,
remove or discard the AI draft; add contact details and consent; confirm an
unticked statement: "I have reviewed this brief; it is preliminary and not a
quotation." Submission creates an Enquiry and routes to PG-023.

## 7. Consent and data handling

| Purpose | Basis | Consent | Retention |
| --- | --- | --- | --- |
| AI drafting | Consent | Separate checkbox, revocable before submit | `[DECISION PENDING: transcript period, ≤30 days recommended]` |
| Storing the brief | Consent / legitimate interest | Privacy acknowledgement | With the enquiry |
| Contacting the Visitor | Consent | Contact checkbox | Until withdrawal or retention expiry |
| Marketing | Consent | Separate, unticked | Until unsubscribe |
| Analytics | Aggregate, cookieless | No personal profile | Aggregate only |

No visitor content is used for model training without explicit consent (D-012).
AI provider handling is documented in `../16-security-and-privacy/ai-security.md`.

## 8. Human handoff

1. The brief enters triage like any enquiry ([enquiry workflows](enquiry-workflows.md)).
2. A human checks completeness and corrects AI assumptions.
3. The Visitor is acknowledged in their language with the reference.
4. A consultation may be offered ([consultation scheduling](consultation-scheduling.md)).
5. AI drafts are never sent to a client as a proposal without human rewriting.

## 9. Edge cases

| Case | Behaviour |
| --- | --- |
| Contradictory answers | Asked once; recorded as an open question |
| Prompt injection in pasted text | Treated as data, never followed; logged without content |
| Very long answers | Truncated with notice; full text kept in brief storage |
| Language switch | Answers preserved; brief generated in the final language |
| AI unavailable | Manual path offered immediately |
| Duplicate brief | Email plus summary hash; existing reference offered |
| Deletion request | Handled through the documented DSAR route |

## 10. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| AI invents capabilities or prices | Trust, legal | Grounding, citations, output policy, labels, human review |
| Consent confusion | Privacy breach | Granular checkboxes, plain bilingual notice |
| Prompt injection | Data leakage | Data/instruction separation, tool limits, no secrets in context |
| Long transcript retention | Privacy | Short retention, deletion, redaction |
| Assisted path crowds out manual | Accessibility | Equal prominence, one-click fallback |
| Sinhala AI quality | Poor experience | Honest quality reporting, human translation |

## 11. Acceptance criteria

- [ ] The manual path completes the same brief without any AI call.
- [ ] AI consent is separate, versioned and revocable before submit.
- [ ] Every AI section is labelled preliminary and cites BEYO.ND claims.
- [ ] No brief can be submitted without review.
- [ ] No personal data appears in analytics or AI traces beyond documented fields.
- [ ] Transcript and brief deletion is tested end to end.
- [ ] Sinhala copy is reviewed by a qualified native reviewer.

## Related documentation

- [Contact system](contact-system.md)
- [Enquiry workflows](enquiry-workflows.md)
- [CRM architecture](crm-architecture.md)
- [Consultation scheduling](consultation-scheduling.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Page inventory](../04-information-architecture/page-inventory.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
