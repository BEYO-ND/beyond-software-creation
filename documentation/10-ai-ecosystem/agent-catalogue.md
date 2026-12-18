# Agent Catalogue

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** AI engineering, product, design, security, privacy, content, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-001, REQ-AI-003, REQ-AI-004, REQ-EXP-003, REQ-PRV-005

---

## 1. Purpose

Defines the nine agents of the BEYO.ND AI Laboratory and site intelligence:
their purpose, users, inputs, outputs, knowledge, tools and permissions, model
class, guardrails, human review, success metrics, phase and UI surfaces.

## 2. Scope

**In scope:** agent-level specification. **Out of scope:** prompts, model
selection, orchestration mechanics ([agent orchestration](agent-orchestration.md)),
safety controls ([AI safety](ai-safety.md)) and the Character's identity –
ORIN's conversation uses this layer but is specified in
[digital character](../08-digital-character/character-identity.md).

## 3. Conventions

- All agents are `Concept`; none is implemented.
- **Model class** is a capability tier – Small, Mid, Strong reasoning,
  Long-context – not a product name. Mapping to models is an evaluation decision
  ([model-provider abstraction](model-provider-abstraction.md)).
- Tools are server-side allow-lists. Read-only is the default; no agent has shell,
  arbitrary network, database-write or filesystem access.
- Every agent is disclosed as AI, has a non-AI path, and labels its output
  **Preliminary** until a human reviews it.
- No agent may state a company fact, client, certification, metric or price that
  is not in approved content.

## 4. Agents

### AGT-01 · Business Analysis

**Purpose · users.** Turn a described business problem into a structured preliminary brief with constraint areas, option directions and open questions. Users: visitors (business owners, operations leaders) and internal reviewers.
**Inputs → outputs.** Problem statement, optional industry, constraints and goals → problem summary, likely constraint areas, two or three option directions, assumptions, open questions, suggested next step. No personal data required.
**Knowledge sources.** Approved capability and industry pages, public methodology notes, glossary definitions.
**Tools and permissions.** `search_knowledge` (read-only), `get_capability` (read-only), `format_brief` (pure function). No write access; handoff happens through the enquiry service after confirmation.
**Model class · phase · UI surfaces.** Mid · Phase 4 · `/ai/business-assessment/` (PG-017).
**Guardrails.** No company facts beyond approved content; no prices; no "validated" language; citations to BEYO.ND content; refuse secrets; state what is unknown.
**Human review.** An engineer reviews every submitted brief; the visitor edits before submitting.
**Success metrics.** Groundedness, reviewer acceptance, brief completion, handoff rate, visitor satisfaction signal.

### AGT-02 · Requirements Discovery

**Purpose · users.** Structure a discovery conversation into a brief with stakeholders, questions, risks and a workshop agenda. Users: teams preparing a first engagement, and BEYO.ND consultants.
**Inputs → outputs.** Goals, stakeholder roles (not names), current process, pain points, constraints → discovery brief, question set, agenda, risk list, assumptions.
**Knowledge sources.** Engagement methodology summaries, capability taxonomy, discovery templates.
**Tools and permissions.** `search_knowledge` (read-only), `get_template` (read-only), `export_document` (pure). No CRM write.
**Model class · phase · UI surfaces.** Mid · Phase 4 · `/ai/project-discovery/` (PG-020).
**Guardrails.** Roles rather than personal data; no timeline or price promises; no claim that discovery guarantees an outcome; label as a draft for a human meeting.
**Human review.** The consultation team reviews before use with a client; scheduling is a separate human action.
**Success metrics.** Brief completeness, use in meetings, question quality rating.

### AGT-03 · Solution Architecture

**Purpose · users.** Draft two or three conceptual architecture directions with modules, trade-offs, risks and assumptions. Users: technical evaluators and business sponsors; architects as reviewers.
**Inputs → outputs.** Problem brief, constraints, non-functional preferences, described existing systems → concept cards (context, proposed modules, conceptual data and integrations, risks, assumptions, open questions, what would need validation).
**Knowledge sources.** Approved reference architectures, engineering division content, public ADR summaries.
**Tools and permissions.** `search_knowledge` (read-only), `get_reference_architecture` (read-only), `compare_options` (pure). No code execution, no diagrams-as-fact.
**Model class · phase · UI surfaces.** Strong reasoning · Phase 4 · `/ai/solution-concept-generator/` (PG-018).
**Guardrails.** Never call an architecture validated or production-ready; concepts are hypotheses; no invented vendor pricing, benchmarks or client references; refuse secrets and confidential details.
**Human review.** An architect reviews before any concept is used externally or attached to a proposal.
**Success metrics.** Architect acceptance, assumption quality, edit distance, concept selection rate.

### AGT-04 · Technology Recommendation

**Purpose · users.** Suggest plausible technology directions given requirements and constraints, with fit notes and trade-offs – never a final selection. Users: technical evaluators and internal architects.
**Inputs → outputs.** Requirements, team skills, scale expectations, constraints, compliance needs → two to four options with fit notes, risks, "when this is a bad fit", and questions to resolve.
**Knowledge sources.** Approved technology evaluation summaries and public ADR rationales; no live vendor claims.
**Tools and permissions.** `search_knowledge` (read-only), `get_adr` (read-only), `compare_options` (pure).
**Model class · phase · UI surfaces.** Strong reasoning · Phase 4 · inside solution concepts and consultation preparation.
**Guardrails.** No popularity claims as evidence; disclose uncertainty; no lock-in disguised as advice; no pricing; flag where a decision needs a human architect.
**Human review.** Architecture review before external use.
**Success metrics.** Usefulness rating, consistency with ADRs, reviewer acceptance.

### AGT-05 · Project Estimation

**Purpose · users.** Produce a preliminary effort range with drivers, assumptions and exclusions. Users: sponsors, delivery leads; internal estimators.
**Inputs → outputs.** Scope items, complexity factors, integrations, compliance needs, unknowns → effort range by workstream, confidence band, drivers, exclusions, questions that would change the range.
**Knowledge sources.** The estimation model ([project estimation](project-estimation.md)), scope taxonomy, owner-approved baseline data (when it exists).
**Tools and permissions.** `get_scope_taxonomy` (read-only), `estimate_calculate` (deterministic pure function), `format_estimate` (pure). No pricing data, no currency.
**Model class · phase · UI surfaces.** Mid reasoning plus deterministic calculation · Phase 4 · `/ai/project-estimator/` (PG-019).
**Guardrails.** No currency, dates, discount or quotation; ranges only; assumptions and exclusions visible; "Preliminary – not reviewed by an engineer"; never "instant quote".
**Human review.** An authorised engineer must review before any range enters a proposal; unreviewed output is never binding.
**Success metrics.** Range calibration after review, reviewer acceptance, zero price leakage.

### AGT-06 · Engineering Knowledge

**Purpose · users.** Answer questions about BEYO.ND engineering content with citations. Users: visitors, technical evaluators, students.
**Inputs → outputs.** Free-text question, optional locale → answer with citations, related links, or an honest "not found in published content".
**Knowledge sources.** Published engineering, research, philosophy and FAQ content; glossary.
**Tools and permissions.** `search_knowledge` (read-only), `get_page` (read-only), `cite` (pure).
**Model class · phase · UI surfaces.** Small or mid with retrieval · Phase 2–4 · site search, AI hub, capability panels.
**Guardrails.** Answer only from retrieved approved content; refuse unapproved company facts; no speculation about clients or people; cite every substantive claim.
**Human review.** Content owner samples transcripts weekly in the pilot, then monthly.
**Success metrics.** Groundedness, citation accuracy, correct no-answer rate, user rating.

### AGT-07 · Product Discovery

**Purpose · users.** Help a visitor find relevant products, capabilities or industries. Users: visitors exploring what BEYO.ND does.
**Inputs → outputs.** Goal, industry, constraints → a shortlist with reasons, lifecycle status and links; no recommendation of unpublished products.
**Knowledge sources.** Published product and capability catalogue with lifecycle states; industry pages.
**Tools and permissions.** `search_products` (read-only), `get_capability` (read-only), `get_industry` (read-only).
**Model class · phase · UI surfaces.** Small or mid · Phase 4 · AI hub and product pages.
**Guardrails.** Only published items; always show lifecycle status; no invented fit scores; no promise that a product solves the problem.
**Human review.** Product owner samples transcripts.
**Success metrics.** Shortlist relevance, click-through, enquiry rate.

### AGT-08 · Website Guide

**Purpose · users.** Help visitors navigate the site and understand what BEYO.ND does, as the non-character guide mode. Users: all visitors.
**Inputs → outputs.** Question, current path (no personal data), locale → directions, links, short grounded explanations, or an offer to contact a human.
**Knowledge sources.** Sitemap, page summaries, approved company facts, glossary.
**Tools and permissions.** `search_knowledge` (read-only), `get_page_summary` (read-only), `link_to_page` (read-only navigation).
**Model class · phase · UI surfaces.** Small with tight context · Phase 2–3 · floating text guide, Character panel's language layer.
**Guardrails.** Disclose AI; no pretending to be human; no data collection; refuse professional advice; escalate to contact for anything outside the site's content.
**Human review.** Periodic transcript sampling; no per-conversation review unless reported.
**Success metrics.** Task completion, escalation correctness, no-answer quality, satisfaction.

### AGT-09 · Research Assistant

**Purpose · users.** Summarise and relate published research and publications. Users: researchers, technical visitors, students.
**Inputs → outputs.** Topic or publication ID → summary with citations, related publications, glossary terms, and a note separating summary from the original.
**Knowledge sources.** Published research and publications only; no confidential research.
**Tools and permissions.** `search_publications` (read-only), `get_publication` (read-only), `cite` (pure).
**Model class · phase · UI surfaces.** Mid, long-context · Phase 5 · `/research/` and `/insights/`.
**Guardrails.** Never invent findings, authors or dates; quote with citation; say when the corpus is too small; no confidential or unpublished material.
**Human review.** Research lead reviews summaries before publication of a new corpus or prompt.
**Success metrics.** Citation accuracy, read-through to the original, researcher rating.

## 5. Shared guardrails

Every agent inherits: AI disclosure; preliminary labelling; source citation; refusal of professional advice; no fabricated company facts; no secrets or unnecessary personal data; scope and budget limits; output schema validation; the global kill switch. Agent-specific rules only add restrictions.

## 6. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Agent scope creep | Cost and risk | One purpose per agent, reviewed definitions |
| Overlap between agents | Confusing UX | Clear routing and ownership |
| Output trusted as final | Bad decisions | Labels, handoff, never "validated" |
| Review bottleneck | Frustrated visitors | Rota and response target `[OWNER INPUT REQUIRED]` |
| Knowledge gaps | Wrong or empty answers | Refusal and "not found" paths |

## 7. Acceptance criteria

- [ ] All nine agents have every required field.
- [ ] No agent has write, shell or unrestricted network access.
- [ ] Every agent has a non-AI alternative and a human escalation path.
- [ ] Every agent's output is labelled and cited.
- [ ] Model classes remain vendor-neutral.
- [ ] Review workflows have a named owner.

## Related documentation

- [AI architecture](ai-architecture.md)
- [Agent orchestration](agent-orchestration.md)
- [AI strategy](ai-strategy.md)
- [AI safety](ai-safety.md)
- [AI evaluation](ai-evaluation.md)
- [AI Experiences page specification](../04-information-architecture/page-specifications/ai-experiences.md)
