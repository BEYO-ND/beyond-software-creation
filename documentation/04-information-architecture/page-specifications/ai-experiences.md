# AI Experiences Pages Specification

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** design, AI engineering, content, privacy, security, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-001 … REQ-AI-007, REQ-PRV-002, REQ-PRV-005, REQ-UX-006, REQ-CHR-007

---

## 1. Purpose

Specifies the AI Experiences hub (`/ai/`, PG-016) and four bounded tools: Business
Assessment (PG-017), Solution Concept Generator (PG-018), Project Estimator
(PG-019) and Project Discovery (PG-020) – each optional, consented, labelled
preliminary and handed to a human.

## 2. Scope

Covers entry pages, consent, inputs, outputs, labels, handoff, non-AI alternatives,
SEO and analytics in English and Sinhala. Orchestration, prompts, evaluation and
model choice belong to the AI ecosystem documentation; no provider is selected and
no personal or confidential data is required by any tool.

## 3. Page identities

| Field | PG-016 Hub | PG-017 to PG-020 Tools |
| --- | --- | --- |
| URLs | `/ai/` · `/si/ai/` | `/ai/business-assessment/`, `/ai/solution-concept-generator/`, `/ai/project-estimator/`, `/ai/project-discovery/` (+ `/si/`) |
| Type / mode | Hub · Standard | Guided flow · Standard |
| Priority / phase · Indexability / control | Should · 4 · Index · Hybrid | Should · 4 · Index for entry pages; result states `noindex` |

## 4. AI hub – full specification (PG-016)

### 4.1 Purpose · Target audience · User intent

Explain what the AI Laboratory does, what it refuses to do and how to choose a
tool or a human route: business owners exploring a problem, technical evaluators
testing rigour, teams preparing a first conversation, Sinhala readers where model
quality is honestly reported. Intent: "Can AI help me frame this, and what happens
to my input?"

### 4.2 Main message · Content hierarchy

AI is used to ask better questions and draft structure – never to replace an
engineer, invent facts or issue a quotation. P0: H1, boundary statement, non-AI
route, four tool cards with labels. P1: how it works (input → draft → you review
→ engineer review), data and consent summary, what AI does not do. P2: safety and
limits, FAQ, related research.

### 4.3 Page sections · Navigation

Hero · tool cards (what, who, time, limit) · five-step model · data and consent
summary · human review handoff · non-AI alternatives · limits and safety · FAQ ·
related research · CTA. The hub is reached from the Intelligence mega-menu;
breadcrumb Home / AI Experiences; each card links to a tool entry page; the
standard enquiry and consultation are always one click away.

### 4.4 Interactions

Tool cards are links, not auto-started agents. Consent is explained before a tool
opens. The hub never asks for data itself. Language switch preserves the page.
Character and 3D entries are absent; the hub is a text page.

### 4.5 3D experiences · Character interactions

**3D: none** – AI tools are form-and-text experiences; a canvas would reduce
clarity and performance. **Character: none inside the tools** – ORIN may link
from the hub to a tool, but never mediates consent, reads inputs or speaks during
a flow. A voice variant would require separate consent, transcripts and a new decision record.

### 4.6 Calls to action · Responsive behaviour

Start with an assessment (primary) · Use the standard enquiry · Book a
consultation. One question group per screen on mobile; sticky actions never cover
consent; output stacks below the form; Sinhala typography and 320 px support apply.

### 4.7 Accessibility · SEO

Persistent labels, fieldsets and legends, linked error summary, throttled
`aria-live="polite"` output, keyboard-reachable Stop button, preliminary label
programmatically associated with output, exportable text, timeout warning, no
colour-only state, 200% zoom. SEO: `AI Experiences – Bounded, Reviewed AI |
BEYO.ND`; `WebPage` + `BreadcrumbList` + `FAQPage` if a visible FAQ exists;
self-canonical; `en`, `si`, `x-default`; never promise accuracy or professional advice.

### 4.8 Analytics events · Dependencies

`ai_hub_view` {tool_count} · `ai_tool_view` {tool} · `ai_consent` {tool, decision} ·
`ai_flow_start` {tool} · `ai_step_view` {tool, step} · `ai_run` {tool, outcome,
latency_bucket} · `ai_output_view` {tool} · `ai_output_action` {tool, action} ·
`ai_human_review_request` {tool, outcome} · `ai_non_ai_alternative` {tool} ·
`ai_error` {tool, error_class}. Inputs, outputs and personal data are never measured.

Dependencies: provider abstraction and orchestration (ADR-010 family), privacy
review and retention decision, consent copy in both languages, prompt versions
and evaluation suite, rate limiting and Turnstile (ADR-012), CRM handoff with
reference numbers, reviewer rota `[OWNER INPUT REQUIRED]`, Sinhala model quality
research, accessible streaming component.

### 4.9 Acceptance criteria

- [ ] No AI processing starts before explicit consent.
- [ ] Every output carries "Preliminary – not reviewed by an engineer".
- [ ] A non-AI route is equally visible at every step.
- [ ] Visitor input is never used for training without explicit consent.
- [ ] The Estimator never outputs a price or binding quotation.
- [ ] Human review produces an enquiry with a reference number.
- [ ] Failure states preserve input; Sinhala support is stated honestly per tool.
## 5. Boundary model

| AI does | AI does not |
| --- | --- |
| Ask structured questions and summarise what you said | Invent company facts, clients, prices or guarantees |
| Offer option directions with assumptions and trade-offs | Declare an architecture validated or production-ready |
| Produce effort ranges with drivers and exclusions | Issue a quotation or contractual commitment |
| Prepare a discovery brief for a human meeting | Give legal, financial or medical advice |
| Hand your edited brief to a person | Replace the engineer, the consultation or the standard form |

Consent is explicit, unticked, granular and revocable; it states what is sent to
the AI provider, why, for how long and how to decline. No visitor data is used for
training; provider retention terms are linked and a deletion route exists; no
secrets are requested. Every output is labelled preliminary with assumptions and
limits, hands off to a named engineer with a reference, and has a non-AI route.

## 6. PG-017 Business Assessment

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Turn a described business problem into a structured preliminary brief · business owners and operations leaders · "Help me understand what I am dealing with." |
| Main message · Content hierarchy | A clear problem statement, likely constraint areas and the questions an engineer will ask · consent, context, problem, constraints, goals, review, output, handoff. |
| Page sections · Navigation | What it does; consent; four steps; output (summary, constraint areas, option directions, open questions); handoff · step progress, back, save/exit, standard-form link. |
| Interactions · 3D · Character | Single-choice chips plus free text; optional industry select; edit before handoff · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Generate draft · Request engineer review · Use standard enquiry · one group per screen, sticky actions · fieldset/legend, error summary, polite live output · `Business Assessment (AI-Assisted, Preliminary) \| BEYO.ND`, no accuracy claim. |
| Analytics · Dependencies · Acceptance | `ai_tool_view`, `ai_consent`, `ai_run`, `ai_human_review_request` · consent copy, prompt/eval, CRM mapping, reviewer rota · brief is editable and exportable; no invented company facts; handoff has a reference. |

## 7. PG-018 Solution Concept Generator

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Draft two or three solution directions with assumptions and trade-offs · technical evaluators and business sponsors · "What options exist before we commit?" |
| Main message · Content hierarchy | Concepts are hypotheses to test, not architectures validated by BEYO.ND · consent, problem brief, constraints, preferences, review, concept cards (fit, trade-offs, risks, questions), handoff. |
| Page sections · Navigation | What it does; consent; inputs; output cards; handoff · step progress, back to edit the brief, compare in one view. |
| Interactions · 3D · Character | Select up to two concepts to send; regenerate one concept; no code execution · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Generate concepts · Request architecture review · Use the standard enquiry · cards stack, comparison scrolls · headings plus lists, differences not colour-only · `Solution Concept Generator (Preliminary) \| BEYO.ND`, no proof claim. |
| Analytics · Dependencies · Acceptance | `ai_run`, `ai_output_action` {regenerate, edit}, `ai_human_review_request` · division taxonomy, prompt/eval, privacy copy · every concept lists assumptions; no vendor or cost invented; notice not to paste secrets. |

## 8. PG-019 Project Estimator

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Produce a preliminary effort range and the factors that would change it · business sponsors and delivery leads · "What order of magnitude are we discussing, and why?" |
| Main message · Content hierarchy | An estimate is a structured question, not a quote; only an engineer-approved proposal is binding · consent, scope, complexity factors, integrations/compliance, review, range + assumptions, handoff. |
| Page sections · Navigation | What it does; consent; inputs; output (effort range, confidence band, drivers, exclusions); handoff · step progress, assumptions linked to questions, standard form for a real quote. |
| Interactions · 3D · Character | Add/remove scope items; see which answer changed the range; no currency output · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Estimate draft · Request a human proposal · Use standard enquiry · scope rows become cards, totals stay visible · range explained in text, assumptions associated · `Project Estimator – Preliminary Estimate \| BEYO.ND`, never "instant quote". |
| Analytics · Dependencies · Acceptance | `ai_run`, `ai_step_view`, `ai_human_review_request`, `ai_non_ai_alternative` · scope taxonomy, effort model, reviewer rota, no pricing data until supplied · no currency; explicit exclusions; "not a quotation" visible; editable before handoff. |

## 9. PG-020 Project Discovery

| Field | Specification |
| --- | --- |
| Purpose · Target audience · User intent | Structure a discovery conversation into a brief with stakeholders, questions, risks and a workshop agenda · teams preparing a first engagement · "Help me prepare before I speak to them." |
| Main message · Content hierarchy | The brief is preliminary and prepared for a human review; discovery is a shared structured conversation · consent, goals, stakeholders, current process, pain, constraints, review, brief, booking. |
| Page sections · Navigation | What it does; consent; inputs; output; consultation handoff · step progress, save/exit, direct consultation link without AI. |
| Interactions · 3D · Character | Add stakeholder roles (not personal data); reorder questions; export brief · None · None. |
| Calls to action · Responsive · Accessibility · SEO | Generate discovery brief · Book a consultation · Use standard enquiry · long lists become accordions, export stays visible · role fields labelled, agenda as ordered list, stoppable live output · `AI-Assisted Project Discovery \| BEYO.ND`, no outcome guarantee. |
| Analytics · Dependencies · Acceptance | `ai_run`, `ai_output_action` {download}, `cta_click` {consultation} · consultation scheduling (Phase 6) with a Phase 1 fallback form, prompt/eval, CRM · brief usable without AI; booking possible without AI; no personal data required. |

## Open questions

- Retention period for AI sessions and outputs? `[DECISION PENDING: privacy review]`
- Which model providers, and what Sinhala quality can be honestly offered? `[RESEARCH REQUIRED]`
- Is the Estimator allowed to show effort ranges in hours, or only relative complexity bands?
- Who reviews AI briefs and within what response window `[OWNER INPUT REQUIRED]`; should visitors delete outputs immediately (recommended: yes)?

## Related documentation

- [Business Intelligence page](business-intelligence.md) · [Contact page](contact.md) · [Consultation page](consultation.md) · [Legal pages](legal-pages.md)
- [Content hierarchy](../content-hierarchy.md) · [Decision register](../../00-project-governance/decision-register.md) · [Master requirements](../../MASTER_REQUIREMENTS.md)
