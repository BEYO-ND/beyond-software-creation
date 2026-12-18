# Agent Orchestration

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** AI engineers, architects, security, QA, product
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-002, REQ-AI-005, REQ-AI-006, REQ-ARC-004

---

## 1. Purpose

Defines how BEYO.ND agents are composed into flows: the orchestration patterns,
state, hand-offs, context budget, tool invocation policy, retries, timeouts,
human escalation, observability and versioning.

## 2. Scope

**In scope:** orchestration mechanics for the agents in the
[agent catalogue](agent-catalogue.md). **Out of scope:** the model-provider
interface ([model-provider abstraction](model-provider-abstraction.md)), prompt
text, safety taxonomy ([AI safety](ai-safety.md)) and UI design of each tool.

## 3. Principles

1. **Deterministic where possible.** Use code for calculation, validation and routing rules; use a model only where language judgement is needed.
2. **Bounded.** Every run has a step limit, token budget, time budget and tool budget.
3. **Typed.** Hand-offs use validated schemas, not free-form paragraphs.
4. **Observable.** Every step is traced with versions, tokens, latency and tool calls.
5. **Versioned.** Agents, prompts, tools and models are pinned per run and rolled back together.
6. **Fail safe.** A failure preserves the visitor's input and offers the non-AI route.
7. **Human at the edge.** Anything leaving the site passes through a person.

## 4. Patterns

| Pattern | Shape | Use when | Example | Risk | Control |
| --- | --- | --- | --- | --- | --- |
| Single agent | One agent, no hand-off | The task is one bounded conversation | Engineering Knowledge Q&A | Scope creep | Policy and tool allow-list |
| Router | Classify intent, then choose an agent | Several entry points share one UI | AI hub | Misrouting | Confidence threshold; fallback to Website Guide or human |
| Sequential pipeline | Typed output of one step is input to the next | A brief must become concepts, then an estimate | Discovery → Concept → Estimate | Error compounding | Validate between steps; maximum three steps; visitor reviews |
| Parallel review | Several reviewers examine one artefact | Multiple perspectives reduce blind spots | Architecture, security and estimation review | Cost; conflicting views | Merge rules; a human decides |
| Critic | A second pass checks claims, citations and policy | Output is high-risk or public-facing | Concept cards before handoff | False confidence | Rubric plus deterministic checks; critic never overrides the guard |

A run uses at most one router and at most three model-driven steps before a human
review, unless a documented flow justifies more.

## 5. State model

| Field | Type | Purpose | Retention |
| --- | --- | --- | --- |
| `runId` | UUID | Trace correlation | Log retention |
| `feature` | enum | Which surface started it | Log retention |
| `locale` | `en` / `si` | Language behaviour | Session |
| `messages` | Message[] | Conversation, summarised after a threshold | Session |
| `artefacts` | Artefact[] | Typed outputs passed between steps | Session; enquiry if submitted |
| `toolCalls` | ToolCall[] | Audited invocations | Log retention |
| `policyDecisions` | Decision[] | Consent, scope, denial reasons | Log retention |
| `budget` | tokens, steps, time | Enforcement | Run only |
| `versions` | agent, prompt, model, tools | Reproducibility | Log retention |
| `labels` | string[] | Preliminary, assumptions, language limits | Output |

State is not a user profile. It is discarded at the end of the session unless the
visitor submits an enquiry or consents to saving.

## 6. Hand-offs

A hand-off is a typed artefact, never a raw chat transcript:

```json
{
  "artefactType": "problem-brief",
  "version": "1.0",
  "summary": "One paragraph in plain language.",
  "facts": [{ "statement": "...", "source": "capability:data-engineering" }],
  "assumptions": ["Stated as assumptions, never facts."],
  "openQuestions": ["What an engineer would ask next."],
  "labels": ["preliminary", "not-validated"],
  "provenance": { "agent": "AGT-01", "promptVersion": "p1.2.0", "runId": "..." }
}
```

Rules: every fact carries a source; assumptions are separate; no personal data
unless the visitor entered it deliberately; schema validation rejects malformed
artefacts; a downstream agent cannot upgrade a label (a draft never becomes
"validated").

## 7. Context budget

Each step receives only what it needs: the pinned system policy, the agent
instructions, the typed artefact from the previous step, retrieval for the
current question and a summary of earlier turns. Full transcripts are not passed
by default. The context budget in
[AI architecture](ai-architecture.md) applies per step; when it is exceeded, older
conversation is summarised first, tool results are trimmed second, and retrieval
is narrowed last. Policy text and citations are never dropped.

## 8. Tool invocation policy

- Per-agent allow-list enforced server-side by the permission broker.
- Arguments validated against a schema; additional properties rejected.
- Read-only by default; no shell, arbitrary network, filesystem or database writes.
- Tool output is untrusted data and cannot change the agent's instructions.
- A tool that leaves the site (enquiry handoff) requires explicit visitor confirmation.
- Calls are rate-limited per run and per session and recorded with a redacted argument hash.
- Repeated identical calls are stopped; loops are capped.
- Denials are returned to the model as a plain refusal, not silently ignored.

## 9. Retries and timeouts

| Control | Proposed default | Rule |
| --- | --- | --- |
| Per model call timeout | 30 s | Configurable per feature |
| Per run timeout | 3 min for interactive, queue for longer | Worker handles long jobs |
| Max retries per step | 2 | Only for timeouts and 5xx, with jitter |
| No retry | Policy denial, guard rejection, invalid input | Explain and stop |
| Fallback | Second model in the same capability class | Recorded in the trace |
| Circuit breaker | Per provider | Opens after repeated failures; degrade |

A retried step is idempotent. Partial output is never presented as complete; the
visitor sees an incomplete label and can retry or use the standard form.

## 10. Human escalation

Escalate when: the output enters a proposal or enquiry; confidence is low; the topic is sensitive (security, legal, financial, medical-adjacent); the visitor is distressed or complains; the request is outside the agents' scope; the guard rejects repeatedly.

The escalation creates a review item with the artefact, trace reference and visitor-provided contact (if any), and shows the visitor the human alternative with a reference number after submission. `[OWNER INPUT REQUIRED: reviewer roles and response targets]`.

## 11. Observability

Every run records: trace ID, feature, agent and prompt versions, model and parameters, per-step latency and tokens, tool calls and outcomes, policy decisions, guard results, retries, cost and final label. Langfuse stores traces and evaluation links; dashboards show error rate, timeout rate, cost, latency and guard blocks.

Input and output text is redacted before storage. A trace can be replayed against the same pinned versions for debugging, with synthetic data only.

## 12. Versioning

Agents, prompts, tool schemas, policies and model IDs are versioned and pinned per run. A change requires: a changelog entry, an evaluation run, a review, and a canary where volume allows. Rollback restores all pinned versions together. Datasets are versioned with the prompts they evaluate.

## 13. Failure handling summary

| Situation | Response |
| --- | --- |
| Model unavailable | Fallback; then degrade to non-AI |
| Tool unavailable | Continue if not essential; otherwise stop and explain |
| Schema invalid | Repair once, then fail with the draft preserved |
| Guard block | Refuse, explain the boundary, offer the human route |
| Budget exhausted | Stop, show the non-AI alternative |
| Visitor navigates away | Cancel pending calls; retain nothing by default |

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Error compounding across steps | Wrong briefs | Typed artefacts, validation, step limits |
| Orchestration over-engineering | Maintenance | Start with single agent and pipeline only |
| Silent retries | Cost and confusion | Trace every retry; cap attempts |
| Hand-off loses context | Poor downstream output | Explicit artefact schema with provenance |
| Version skew | Irreproducible bugs | Pin all versions per run |

## 15. Acceptance criteria

- [ ] Every flow is documented with its pattern and step limit.
- [ ] Every hand-off is schema-validated with provenance and labels.
- [ ] No agent has write or network tools beyond the allow-list.
- [ ] Retries, timeouts and fallbacks are configured and traced.
- [ ] A human escalation path exists for every high-risk output.
- [ ] Runs are reproducible from pinned versions and a trace.

## Related documentation

- [Agent catalogue](agent-catalogue.md)
- [AI architecture](ai-architecture.md)
- [Model-provider abstraction](model-provider-abstraction.md)
- [AI evaluation](ai-evaluation.md)
- [AI safety](ai-safety.md)
- [ADR-010: AI orchestration](../15-technical-architecture/architecture-decision-records/ADR-010-ai-orchestration.md)
