# ADR-010: AI Orchestration

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, AI lead, privacy reviewer, owner
**Related:** [AI architecture](../../10-ai-ecosystem/ai-architecture.md), [Model-provider abstraction](../../10-ai-ecosystem/model-provider-abstraction.md)

---

## Context

BEYO.ND plans multiple agents (business analysis, discovery, solution concept, estimation, knowledge, product discovery, guide, research). Requirements: no single-provider lock-in, streaming, typed tool calls, grounded on approved company facts, observable, evaluable, cost-controlled, and safe against prompt injection.

## Decision

Build a thin **AI orchestration layer in TypeScript**:

- **Vercel AI SDK** as the provider abstraction and streaming layer.
- Custom agent definitions (prompt, tools, policy, knowledge scope) in versioned configuration.
- **Retrieval-augmented generation** over approved BEYO.ND content using Postgres + pgvector.
- **Langfuse** for tracing, prompt versions, datasets and evaluations (self-host or cloud).
- Tool permissions enforced server-side; read-only knowledge tools by default; no arbitrary shell, network or database access for agents.
- Human review for any output that leaves the site (enquiry brief, estimate).
- Cost caps, timeouts, rate limits and fallback models per provider.

## Alternatives considered

| Option | Assessment |
| --- | --- |
| LangChain.js | Broad ecosystem, but abstraction churn and harder debugging; selective use only |
| Python LangGraph service | Strong graph orchestration; adds a second runtime for core web AI |
| Direct provider SDKs | Full control, but duplicates streaming/tooling and couples providers |
| Hosted agent platform (e.g. vendor workflow builder) | Fast start, high lock-in and data-handling questions |

## Consequences

**Positive:** provider flexibility, typed tools, streaming UX, observability, evaluation-first.
**Negative:** we own orchestration logic and prompt lifecycle; AI SDK evolves quickly.
Mitigation: isolate behind `AiGateway` interface, pin versions, conformance tests.

## Cost, scaling, security, maintenance

- Costs vary by model; per-feature budgets and usage dashboards required.
- Scaling is API-bound; queue long jobs to the worker.
- Security: prompt-injection defences, output sanitisation, no secrets in prompts, data minimisation, provider DPAs.
- Maintenance: monthly model/prompt review; evaluation suite on every prompt change.
- Lock-in: low at the model layer; moderate at the SDK layer, contained by the gateway interface.

## Validation

Phase 4 evaluation: groundedness, refusal, factuality and latency tests on a 100-case dataset before any AI feature ships.

## Related documents

- [Agent catalogue](../../10-ai-ecosystem/agent-catalogue.md)
- [AI evaluation](../../10-ai-ecosystem/ai-evaluation.md)
- [AI safety](../../10-ai-ecosystem/ai-safety.md)
- [AI security](../../16-security-and-privacy/ai-security.md)
