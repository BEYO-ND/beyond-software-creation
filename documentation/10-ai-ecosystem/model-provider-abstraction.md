# Model-Provider Abstraction

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** AI engineers, architects, security, privacy, procurement, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-002, REQ-ARC-001, REQ-ARC-003, REQ-INF-005, REQ-PRV-005

---

## 1. Purpose

Defines how BEYO.ND uses language, embedding and speech models without locking
into one provider: the provider interface, capability model, routing, fallback,
cost and latency tracking, data-residency considerations, per-model evaluation,
configuration and exit.

## 2. Scope

**In scope:** the abstraction between agents and model providers. **Out of scope:**
the specific providers chosen (none are chosen), prompt design, orchestration
([agent orchestration](agent-orchestration.md)) and infrastructure.

## 3. Principles

1. **Agents request capabilities, not model names.** An agent asks for a capability class; configuration maps it to candidates.
2. **Evaluated, not assumed.** A model is eligible only after passing the evaluation suite for the task.
3. **No silent substitution.** Every routing and fallback decision is traced and, where quality could differ, disclosed.
4. **Same constraints on every candidate.** Data residency, retention and tool support are hard filters, not preferences.
5. **Configuration over code.** Adding or removing a provider does not change agent definitions.
6. **Exit is planned.** Every provider has a deprovision and migration path.

## 4. Interface

An illustrative TypeScript sketch (documentation only, not implemented):

```ts
type CapabilityClass =
  | "fast-small" | "balanced" | "reasoning-strong"
  | "long-context" | "embedding" | "speech";

interface ModelProvider {
  readonly id: string;                 // e.g. "provider-a"
  readonly region: string;
  capabilities(): ProviderCapabilities;
  generate(req: NormalisedRequest): Promise<NormalisedResponse>;
  stream(req: NormalisedRequest): AsyncIterable<NormalisedChunk>;
  embed(req: EmbeddingRequest): Promise<EmbeddingResponse>;
  health(): Promise<ProviderHealth>;
}

interface AiGateway {
  run(req: GatewayRequest): Promise<GatewayResult>;   // routing, policy, guard, trace
}
```

Normalised request and response types cover messages, tool definitions, structured
output schema, temperature, maximum tokens, locale hints and metadata. Provider
quirks stay inside adapters.

## 5. Capability model

| Capability | Needed by | Hard requirement |
| --- | --- | --- |
| Chat completion | All agents | Yes |
| Streaming | All conversational surfaces | Yes |
| Tool calling | Orchestrated agents | Yes for tool-using agents |
| Structured output | Briefs, estimates | Yes for pipeline artefacts |
| Long context | Research, long briefs | Only where measured |
| Embeddings | Retrieval | Yes |
| Vision | Not required initially | No |
| Speech-to-text / text-to-speech | Character voice (future) | Separate evaluation |
| Data residency options | All providers | Region must be declared |
| Zero or short retention | All providers | Required for visitor data |
| Prompt caching | Cost optimisation | Optional |

## 6. Registry and configuration

- A provider registry lists adapters, regions, supported capabilities and status.
- A model table maps a model ID to capability classes, context size, price
  reference, residency and evaluation status.
- Agents reference capability classes and a task tag, never a model ID.
- Per-feature overrides (for example, a stronger model for estimation) are
  configuration with an owner and an expiry review.
- Secrets live in the environment's secret manager, never in code or prompts.
- Configuration is versioned; every run records the resolved model.

## 7. Routing policy

Routing is deterministic and recorded:

1. **Requirements:** task tag, locale, context size, tools, structured output,
   streaming, data class.
2. **Hard filters:** capability support, residency, retention terms, provider
   health, context limit, budget availability.
3. **Soft ranking:** task evaluation score, cost per 1,000 tokens, p95 latency,
   current load. Weights are documented and reviewed.
4. **Stickiness:** a run stays on one model unless a fallback is required, so
   outputs are coherent.
5. **Recording:** candidates, filters, scores, chosen model, reason.
6. **No visitor-based routing:** decisions never use identity or profiling.

The existence of routing is disclosed in the privacy notice at a high level; the
weights are internal configuration.

## 8. Fallback

| Error class | Retry | Fallback | Notes |
| --- | --- | --- | --- |
| Timeout | Once with jitter | Yes, same capability class | Preserve partial output |
| Provider 5xx / overload | Once | Yes | Circuit breaker after repeats |
| Rate limit | Backoff or queue | Maybe | No infinite loops |
| Invalid request | No | No | A bug; fail visibly |
| Content policy refusal | No | No | Treat as a refusal; do not route around safety |
| Residency constraint unmet | No | Only to a provider that satisfies it | Never relax data constraints for availability |

A fallback must satisfy every hard constraint of the original request. Switching
mid-stream is not silent: the UI marks the answer if it was completed by another
model, and the trace records it.

## 9. Cost and latency tracking

- Usage is normalised (input, output, cached, reasoning tokens) per call.
- A versioned price table, sourced from provider public pricing with a date,
  converts usage to estimated cost.
- Records are attributed to feature, agent, run and month; dashboards show cost
  per successful outcome and latency percentiles.
- Budgets are enforced at the gateway: warn at 70% and 90%, degrade at 100%.
- Estimates are labelled estimates; invoices are the source of truth.
- Prompt caching and shorter contexts are preferred over cheaper-but-worse models.

## 10. Data residency and retention

Each provider entry records processing region, storage region, retention period,
subprocessors and whether zero retention is available. Visitor data is sent only
to providers meeting the approved requirement
(`[DECISION PENDING: data residency requirement]`). Cross-border transfer is
assessed before use. Prompts and outputs are redacted before tracing. A provider
without acceptable terms is not eligible, regardless of quality.

## 11. Evaluation per model

Every candidate model runs the shared evaluation suite
([AI evaluation](ai-evaluation.md)): groundedness, factuality, refusal,
helpfulness, citation, injection resistance, latency and cost. Task-specific
suites (assessment, concept, estimation, Sinhala) must also pass. Results are
stored in Langfuse with the model version and date. Promotion requires a review;
deprecation is watched and planned for.

## 12. Operations

Feature flags per agent; a global and per-provider kill switch; canary runs before
full traffic; health checks with circuit breakers; rate limits per provider and
per feature; on-call ownership `[OWNER INPUT REQUIRED]`. A provider change is a
normal reviewed change with an evaluation attached.

## 13. Exit strategy

1. Announce deprecation; stop new traffic to the provider.
2. Switch configuration to an evaluated alternative; canary first.
3. Re-run task evaluations and prompt compatibility checks.
4. If the embedding model changes, plan re-embedding of the corpus and a
   retrieval evaluation before cutover.
5. Confirm data deletion with the provider and update the privacy notice.
6. Archive traces and price tables for audit; remove credentials.
7. Record the decision and lessons in the ADR or decision register.

The abstraction makes exit feasible; it does not make it free.

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Lowest-common-denominator abstraction | Quality loss | Capability flags; task-specific routing |
| Silent model substitution | Inconsistent answers | Pinning per run; trace; disclosure |
| Fallback violates residency | Legal risk | Hard filters on every candidate |
| Price table drifts | Wrong budgets | Dated table; invoice reconciliation |
| Evaluation gap | Bad model promoted | Shared suite plus task suites |
| Provider deprecation | Service disruption | Deprecation watch and exit plan |

## 15. Acceptance criteria

- [ ] Agents contain no hard-coded model IDs.
- [ ] Routing decisions are traced with reasons.
- [ ] Fallbacks satisfy the same data constraints as the original request.
- [ ] Every model has a dated evaluation before use.
- [ ] Cost and latency are attributed per run and feature.
- [ ] Data residency and retention are recorded per provider.
- [ ] An exit plan exists for every provider.

## Related documentation

- [AI architecture](ai-architecture.md)
- [AI strategy](ai-strategy.md)
- [AI evaluation](ai-evaluation.md)
- [AI safety](ai-safety.md)
- [ADR-010: AI orchestration](../15-technical-architecture/architecture-decision-records/ADR-010-ai-orchestration.md)
- [Technology evaluation](../15-technical-architecture/technology-evaluation.md)
