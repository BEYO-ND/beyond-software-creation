# AI Architecture

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** AI engineers, architects, security, privacy, front-end, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-002, REQ-AI-005, REQ-AI-006, REQ-ARC-004, REQ-SEC-004, REQ-PRV-005

---

## 1. Purpose

Describes the logical architecture of BEYO.ND's AI layer: gateway, orchestrator,
agents, tools, retrieval, prompt registry, policy engine, output guard, memory,
tracing, evaluation, cost accounting, provider adapters, failure handling, context
management and data boundaries.

## 2. Scope

**In scope:** the design of the AI subsystem as it serves the website, the AI
Laboratory and the Character's language layer. **Out of scope:** model selection
(no provider is chosen), the voice pipeline
([voice architecture](../08-digital-character/voice-architecture.md)), detailed
prompts, and infrastructure provisioning. This is a specification; no
implementation exists.

## 3. Drivers and constraints

- ADR-010: Vercel AI SDK as the provider abstraction and streaming layer, custom
  TypeScript orchestration, RAG over approved content with Postgres + pgvector,
  Langfuse for traces, prompts, datasets and evaluations.
- Modular monolith first, with a worker for long jobs
  ([architecture overview](../15-technical-architecture/architecture-overview.md)).
- Read-only knowledge tools by default; server-side permissions.
- Cost caps, timeouts, rate limits and fallbacks per provider.
- Human review for anything leaving the site.
- Privacy by design: minimum data, no training, explicit consent.

## 4. Logical architecture

```mermaid
flowchart TB
    V[Visitor] --> WEB[Next.js web app]
    WEB --> GW[AI Gateway facade]
    GW --> RL[Rate limiter and quota]
    RL --> ORCH[Orchestrator]
    ORCH --> AR[Agent registry]
    ORCH --> PR[Prompt registry]
    ORCH --> POL[Policy engine]
    ORCH --> RET[Retrieval service]
    RET --> PG[(Postgres + pgvector)]
    ORCH --> TR[Tool registry and permission broker]
    TR --> WT[Read-only site tools]
    ORCH --> PA[Provider adapters]
    PA --> M1[Model provider A]
    PA --> M2[Model provider B]
    ORCH --> OG[Output guard]
    OG --> WEB
    ORCH --> MEM[Memory store]
    ORCH --> COST[Cost accounting]
    ORCH --> TRC[Trace and logging - Langfuse]
    ORCH --> HR[Human review queue]
    EVAL[Evaluation service] --> PR
    EVAL --> TRC
```

## 5. Components

| Component | Responsibility | Interface | On failure |
| --- | --- | --- | --- |
| AI Gateway | Single entry point; auth of feature, request shaping, streaming | `AiGateway.run(request)` | Returns typed error; caller degrades to non-AI |
| Provider adapters | Normalise model APIs: chat, tools, structured output, embeddings | `ModelProvider` | Fallback model or unavailable |
| Orchestrator | Runs an agent through steps, manages state and budget | `Orchestrator.execute(plan)` | Stops safely, preserves partial state |
| Agent registry | Versioned agent definitions: prompt, tools, policy, knowledge scope | `getAgent(id, version)` | Refuse to run unknown version |
| Prompt registry | Versioned prompts with locale variants and eval links | `getPrompt(id, version)` | Refuse to run unpinned prompt |
| Retrieval service | Chunking, embeddings, hybrid search, citation metadata | `search(query, scope)` | Answer "not found" rather than guess |
| Tool registry and permission broker | Allow-list per agent, schema validation, audit | `invoke(tool, args, context)` | Deny by default |
| Policy engine | Scope, consent, data class, rate, tool and escalation rules | `evaluate(request)` | Deny with a reason |
| Output guard | Schema validation, citation check, PII and unsafe-content checks, labels | `validate(output)` | Block or repair once, then fail |
| Memory store | Session memory with retention; no cross-site profile | `read/write(session)` | Continue stateless |
| Cost accounting | Tokens, model price, per-feature and per-run totals | `record(usage)` | Alert and cap |
| Trace and logging | Langfuse traces, redacted; metrics | `trace(run)` | Buffer locally, never log raw PII |
| Evaluation service | Datasets, experiments, regression gates | `evaluate(version)` | Block release |
| Human review queue | Briefs and estimates awaiting an engineer | `enqueue(artefact)` | Artefact stays preliminary |

## 6. Request lifecycle

1. The visitor opens a feature; the UI shows what it does and its non-AI alternative.
2. Consent is captured where required; the policy engine records the decision.
3. The gateway authenticates the feature, applies rate limits and creates a run ID.
4. The orchestrator loads the pinned agent and prompt versions.
5. Retrieval queries only the knowledge scope allowed for that agent.
6. The model is called with a bounded context and read-only tools.
7. Tool calls are validated and audited by the permission broker.
8. The output guard checks schema, citations, PII and unsafe content.
9. The response streams with visible labels and citations.
10. Usage is recorded; the trace is redacted and stored.
11. If the output is for handoff, it enters the human review queue and the visitor
    receives a reference number only after submitting through the enquiry flow.

## 7. Data boundaries

| Data class | Examples | Where it lives | Sent to a model? | Retention |
| --- | --- | --- | --- | --- |
| Public content | Capability pages, research | Postgres/CMS | Yes, as context | Permanent |
| Visitor input | Problem description, answers | Session store, then enquiry if submitted | Yes, after consent | Per privacy policy `[DECISION PENDING]` |
| Personal data | Name, email | Enquiry database only | Only if the visitor includes it; minimised | Enquiry retention |
| Sensitive data | Credentials, financial details | Never requested | Never | None |
| Internal content | Drafts, internal notes | CMS with RBAC | Not to visitor-facing agents | Per content policy |
| Traces and logs | Run metadata, redacted text | Langfuse and logs | No | 30–90 days `[DECISION PENDING]` |
| Model provider | Request context | Provider per DPA | Yes | Per provider terms; no training |

The interface warns visitors not to paste secrets or unnecessary personal data.
Redaction runs before logging, and logs are access-controlled.

## 8. Context management

Context is budgeted, not accumulated. Targets per request (to be tuned by
evaluation):

| Section | Budget | Rule |
| --- | --- | --- |
| System and policy | 10% | Never truncated |
| Agent instructions | 10% | Versioned |
| Retrieved knowledge | 40% | Top-k with reranking; citation metadata kept |
| Conversation | 20% | Summarised after a threshold; oldest turns dropped first |
| Tool results | 15% | Trimmed to the fields the next step needs |
| Output reserve | 5% | Enforced by max tokens |

Hard rules: policy and safety instructions are never summarised away; citations
are never dropped while their claims remain; a request over budget is shortened
deterministically and the truncation is traced.

## 9. Tool permissions

- Tools are declared per agent with an explicit allow-list; anything else is denied.
- Read-only knowledge tools are the default. No shell, arbitrary network access,
  database writes or filesystem access for visitor-facing agents.
- Arguments are validated against a schema; unknown fields are rejected.
- Writes (enquiry handoff) happen through the enquiry service after visitor
  confirmation, never directly by a model.
- Each invocation is audited with run ID, agent, tool, argument hash and outcome.
- Rate limits apply per run and per session.
- Tool output is treated as untrusted data, never as instructions.

## 10. Prompt registry and versioning

Prompts are code: stored in the repository or Langfuse, versioned, reviewed by a
second person, linked to an evaluation dataset, and never containing secrets or
personal data. Locale variants are separate versions. Rollback is one action. An
agent run records the prompt version, agent version, model ID and parameters.

## 11. Observability and evaluation

Traces record run ID, feature, agent and prompt versions, model, tokens, latency,
tool calls, policy decisions and guard outcomes, with input and output redacted.
Dashboards cover error rate, timeout rate, cost, latency and guard blocks.
Evaluation runs on every prompt, model or tool change and gates release
([AI evaluation](ai-evaluation.md)). Production samples feed new evaluation
cases only after review and de-identification.

## 12. Cost accounting

Every call records model, input and output tokens, cached tokens and estimated
cost. Budgets exist per run, session, feature and month. Alerts fire at 70% and
90%; at 100% the feature degrades to the non-AI path and the event is logged.
Cost per successful outcome is reported alongside raw cost.

## 13. Failure handling

| Failure | Behaviour |
| --- | --- |
| Provider timeout | Retry once with jitter if idempotent, then fallback model |
| Provider 5xx or overload | Circuit breaker; fallback; degrade with a clear message |
| Rate limit | Queue or ask the visitor to retry; no silent looping |
| Policy denial | No retry; explain and offer the human route |
| Tool error | Return the error to the orchestrator with a bounded retry |
| Guard rejection | Repair once if safe, otherwise return a refusal |
| Budget exhausted | Stop and show the non-AI alternative |
| Partial stream | Preserve input; label incomplete output; offer retry |
| Retrieval empty | Say it is not in the published content; do not guess |

## 14. Deployment and environments

The AI module runs inside the Next.js application initially, with a worker for
long jobs and human-review notifications. Feature flags gate every agent.
Development uses synthetic data; staging uses anonymised data; production is
least privilege. The kill switch is available per agent and globally
([AI safety](ai-safety.md)). No provider credentials exist in client code.

## 15. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Orchestration complexity outgrows the team | Maintenance burden | Thin orchestration, versioned definitions, tests |
| AI SDK churn | Rework | `AiGateway` interface, pinned versions, conformance tests |
| Context bloat | Cost and quality loss | Budgets, summarisation, retrieval precision |
| Tool misuse | Security | Allow-list, schema validation, audit |
| Trace leakage | Privacy | Redaction, access control, short retention |
| Evaluation drift | Quality regression | Regression gates on every change |

## 16. Acceptance criteria

- [ ] No agent runs without a pinned agent and prompt version.
- [ ] Every tool is allow-listed and audited.
- [ ] Every model call is traced, costed and capped.
- [ ] A provider can be replaced without changing agent definitions.
- [ ] Every failure path preserves input and offers a non-AI route.
- [ ] No personal data reaches logs, traces or prompts without a documented need.
- [ ] Evaluation gates block a release when quality or safety regresses.

## Related documentation

- [AI strategy](ai-strategy.md)
- [Agent catalogue](agent-catalogue.md)
- [Agent orchestration](agent-orchestration.md)
- [Model-provider abstraction](model-provider-abstraction.md)
- [AI evaluation](ai-evaluation.md)
- [AI safety](ai-safety.md)
- [ADR-010: AI orchestration](../15-technical-architecture/architecture-decision-records/ADR-010-ai-orchestration.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
