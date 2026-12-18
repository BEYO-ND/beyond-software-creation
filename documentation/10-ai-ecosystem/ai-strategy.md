# AI Strategy

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** owner, product, engineering, design, privacy, security, content
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-001 … REQ-AI-007, REQ-PRV-005, REQ-UX-006, REQ-CHR-007

---

## 1. Purpose

Defines the role of AI in the BEYO.ND website and AI Laboratory, the principles
that bound it, the feature portfolio, build-versus-provider choices, cost and
privacy posture, human review, measurement and phased introduction.

## 2. Scope

**In scope:** strategy for visitor-facing and staff-facing AI features across the
public site, the AI Laboratory and the Character's conversational layer.

**Out of scope:** implementation architecture ([AI architecture](ai-architecture.md)),
individual agents ([agent catalogue](agent-catalogue.md)), evaluation
([AI evaluation](ai-evaluation.md)), safety controls ([AI safety](ai-safety.md)),
and the Character's design ([character identity](../08-digital-character/character-identity.md)).

## 3. Role of AI

AI has exactly three jobs on BEYO.ND:

1. **Assist** – ask structured questions, organise what a visitor said, and draft
   a brief that a person can edit.
2. **Explain** – answer questions from approved BEYO.ND content, with citations,
   in plain language and in the visitor's language where quality allows.
3. **Discover** – help a visitor find relevant capabilities, industries,
   products or publications among content that already exists.

AI never impersonates human expertise. It does not present itself as an engineer,
does not claim to have validated a design, does not give legal, financial or
medical advice, and does not invent company facts, clients, certifications,
prices or results. BEYO.ND's engineers remain the authors of engineering
judgement.

## 4. Guiding principles

| # | Principle | Practical meaning |
| --- | --- | --- |
| P1 | Grounded on approved content | Retrieval over BEYO.ND sources; "I don't know" is a valid answer |
| P2 | Always disclosed | Visitors know when they are interacting with AI, including the Character |
| P3 | Optional with a non-AI path | Every AI tool has an equally visible conventional alternative |
| P4 | Human review before commitment | Briefs and estimates are reviewed by an authorised person |
| P5 | Provider-neutral | No single-model or single-vendor lock-in (ADR-010) |
| P6 | Private by default | Minimum data, no training on visitor data, consent before processing |
| P7 | Evaluated before shipping | A 100-case evaluation minimum before any AI feature ships |
| P8 | Bounded | Explicit scope, read-only tools, budgets, timeouts and a kill switch |
| P9 | Honest about limits | Uncertainty, language quality and model limits are stated |

## 5. Feature portfolio

| Feature | Visitor value | Agent | Phase | Human review | Risk |
| --- | --- | --- | --- | --- | --- |
| Business Assessment | Frames a problem into a preliminary brief | AGT-01 | 4 | Engineer reviews submitted briefs | Medium |
| Solution Concept Generator | Two or three directions with trade-offs | AGT-03 | 4 | Architect review | High |
| Project Estimation | Preliminary effort range and drivers | AGT-05 | 4 | Authorised engineer required | High |
| Project Discovery | Structured discovery brief and agenda | AGT-02 | 4 | Consultation team | Medium |
| Website Guide | Navigation and plain explanations | AGT-08 | 2–3 | Sampled transcripts | Low |
| Engineering Knowledge | Cited answers about capabilities | AGT-06 | 2–4 | Content owner sampling | Medium |
| Research Assistant | Summaries of published research | AGT-09 | 5 | Research lead | Medium |
| Product Discovery | Relevant products and capabilities | AGT-07 | 4 | Product owner sampling | Low |
| Technology Recommendation | Plausible directions, not a decision | AGT-04 | 4 | Architecture review | High |
| Character conversation | Conversational guidance as ORIN | Character layer | 3 | Sampled transcripts | Medium |

The Character is governed by the
[digital character documentation](../08-digital-character/character-identity.md);
the AI layer supplies its language, grounding and safety, not its identity.

## 6. Build versus provider

| Component | Choice | Reason |
| --- | --- | --- |
| Orchestration, agent definitions, policy | Build | Core to quality and differentiation |
| Prompts, tool schemas, evaluation sets | Build | Must be owned and versioned |
| Foundation models | Provider, through the abstraction | Fast-moving market; avoid lock-in |
| Embeddings | Provider or open model, evaluated | Quality versus cost and residency |
| Retrieval store | Build on Postgres + pgvector | One data platform (ADR-005) |
| Tracing, datasets, evaluations | Buy Langfuse, self-host or cloud | Commodity observability, open options |
| Vector database | None initially | pgvector is sufficient until measured otherwise |
| Speech (future) | Provider adapters | Sinhala quality must be tested first |

Rules: any provider can be replaced behind the gateway; model changes require an
evaluation run; no provider receives data that the visitor has not consented to
send.

## 7. Cost strategy

- Per-run token and time caps, per-session caps and monthly feature budgets.
- Cheap models for routing, classification and short answers; stronger models
  only where the task justifies it.
- Retrieval narrows context; summaries replace unbounded history.
- Caching for repeated public answers and embeddings.
- Long jobs are queued, not streamed into an expensive session.
- Cost per successful outcome is a first-class metric, not just cost per call.
- When a budget is exhausted, the feature degrades to the non-AI path, visibly.

`[OWNER INPUT REQUIRED: monthly AI budget and cost ceiling per feature]`.

## 8. Privacy and data

- No visitor data is used to train models (D-012).
- Consent is explicit, unticked and granular before any input is sent.
- Inputs are minimised: no secrets, no unnecessary personal data; the interface
  warns against pasting credentials.
- Retention is defined per surface and shown to the visitor; deletion is available.
- Provider handling is documented: retention, subprocessors, region and DPAs.
- Data is not sent to a provider without a reviewed data-processing agreement.
- Transcripts are stored only where needed, redacted where possible, and
  access-controlled.
- Cross-border transfer is assessed before selecting a provider
  (`[DECISION PENDING: data residency requirement]`).

Detailed controls live in [AI safety](ai-safety.md) and the future
security-and-privacy documentation.

## 9. Human-in-the-loop

| Tier | Applies to | Rule |
| --- | --- | --- |
| No review | Grounded navigation, explanations, summaries of public content | Sampled monitoring; corrections via content fixes |
| Soft review | Drafts that the visitor edits before use | Clear "draft" label; nothing sent automatically |
| Hard review | Briefs and estimates leaving the site as an enquiry, or used in a proposal | An authorised engineer reviews and signs off |

Hard review is a workflow with an owner and a response target
(`[OWNER INPUT REQUIRED: reviewer rota]`). An estimate without review remains
labelled preliminary and is never treated as a commitment.

## 10. Measurement

| Dimension | Metrics | Method |
| --- | --- | --- |
| Quality | Groundedness, citation accuracy, helpfulness | Evaluation sets ([AI evaluation](ai-evaluation.md)) |
| Safety | Refusal correctness, injection resistance, PII leakage | Red teaming and automated checks |
| Cost | Cost per run and per successful outcome | Gateway accounting |
| Latency | Time to first token, total time, timeout rate | Tracing |
| Human | Reviewer acceptance, edit distance, handoff completion | Review workflow |
| Visitor | Task completion, satisfaction signal, fallback use | Privacy-first analytics |

No metric is presented publicly as a result before it is measured.

## 11. Phased introduction

| Phase | AI introduction | Rationale |
| --- | --- | --- |
| 1 | None in the initial release; non-AI search and enquiry only | Foundations and trust first |
| 2 | Website Guide and Engineering Knowledge, behind flags | Low-risk, grounded, useful |
| 3 | Character conversation (text first, then voice after research) | Consent and quality gates |
| 4 | AI Laboratory tools with human review | Highest value and highest risk |
| 5 | Research and product helpers | Content-dependent |
| 6 | Internal operations assistance | Separate data boundary |
| 7 | Re-evaluated from evidence | No speculative roadmap |

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Hallucinated company facts | Credibility and legal harm | Grounding, refusal, evaluation, review |
| Over-reliance on preliminary outputs | Bad decisions | Labels, handoff, never "validated" |
| Provider dependency | Cost or capability shock | Abstraction and exit plan |
| Cost overrun | Budget harm | Caps, routing, dashboards |
| Prompt injection | Data or behaviour compromise | Tool allow-lists, output guards ([AI safety](ai-safety.md)) |
| Sinhala quality overpromised | Trust loss | Honest per-language reporting, native review |
| AI used where a page is better | Waste and confusion | Feature justification per agent |

## 13. Acceptance criteria

- [ ] Every AI feature maps to an agent, a phase and a human-review tier.
- [ ] No AI feature ships without a non-AI alternative.
- [ ] No visitor data is used for training without explicit consent.
- [ ] Costs have owners and caps.
- [ ] The first release contains no AI feature unless the owner records a decision.
- [ ] The principles are reflected in [AI architecture](ai-architecture.md) and [AI safety](ai-safety.md).

## Related documentation

- [AI architecture](ai-architecture.md)
- [Agent catalogue](agent-catalogue.md)
- [AI evaluation](ai-evaluation.md)
- [AI safety](ai-safety.md)
- [ADR-010: AI orchestration](../15-technical-architecture/architecture-decision-records/ADR-010-ai-orchestration.md)
- [AI Experiences page specification](../04-information-architecture/page-specifications/ai-experiences.md)
- [Decision register](../00-project-governance/decision-register.md)
