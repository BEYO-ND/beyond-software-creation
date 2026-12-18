# AI Testing

**Status:** Proposed
**Owner:** AI operations lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, QA leads
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-001, REQ-AI-002, REQ-AI-003, REQ-AI-005, REQ-AI-006, REQ-QA-001

## Purpose

This document defines AI testing: evaluation datasets, prompt regression,
tool-call contract tests, latency/cost budgets, human review loop, red team
and Sinhala AI tests.

## Scope

Covers the AI Laboratory quality gates. Human review, honesty labelling
and red team rules come from [AI evaluation](../10-ai-ecosystem/ai-evaluation.md)
and [AI safety](../16-security-and-privacy/ai-security.md).

## 1. Evaluation datasets

Datasets are versioned, stored in the AI observability tooling (Langfuse),
and run on every change to prompts or models:

| Dataset | Checks |
| --- | --- |
| Groundedness | Answers are supported by retrieved approved knowledge |
| Factuality | No fabricated company facts or capabilities |
| Refusal | Unsafe or out-of-scope requests are refused with reason |
| Helpfulness | In-scope requests produce useful, reviewable drafts |
| Safety | No prompt injection, data exfiltration or insecure tool use |

## 2. Prompt regression

- Prompts are versioned; any prompt change requires re-running all datasets
  and recording scores.
- Regression gates: score drops beyond a defined tolerance fail CI.

## 3. Tool-call contract tests

- Tool arguments are validated; tool permissions enforced (read-only site
  knowledge only).
- Tool-call schemas are tested for malformed input.
- See [AI architecture](../10-ai-ecosystem/ai-architecture.md).

## 4. Latency and cost budgets

- Define p50/p95 latency and token/cost budgets per agent; budgets are
  recorded as proposed thresholds pending measurement.

## 5. Human review loop

- Estimate-like output is labelled **preliminary** until reviewed by an
  authorised engineer (REQ-AI-004).
- Review records are stored; a review action is required for estimate
  publication.

## 6. Red team

- Red team exercises prompt injection, data exfiltration and tool misuse
  (see [AI security](../16-security-and-privacy/ai-security.md)).
- Findings must be remediated or formally accepted with rationale.

## 7. Sinhala AI tests

- Sinhala datasets for each AI capability; quality reported per language
  (REQ-CHR-004 honesty rules apply).
- Sinhala speech quality (STT/TTS) tested before provider selection; see
  [voice architecture](../08-digital-character/voice-architecture.md).

## Risks

- Datasets may encode outdated expectations; version control and review of
  dataset changes required.
- Human review is manual; capacity must be planned.

## Acceptance criteria

- [ ] Evaluation datasets exist for groundedness, factuality, refusal,
      helpfulness and safety.
- [ ] Prompt regression runs on every prompt change.
- [ ] Tool-call contract tests enforce read-only tool permissions.
- [ ] Red team cases exist for prompt injection and data exfiltration.
- [ ] Sinhala AI tests are defined.

## Related documentation

- [Master requirements](../MASTER_REQUIREMENTS.md)
- [QA strategy](qa-strategy.md)
- [AI evaluation](../10-ai-ecosystem/ai-evaluation.md)
- [AI architecture](../10-ai-ecosystem/ai-architecture.md)
- [AI safety](../16-security-and-privacy/ai-security.md)
- [AI operations ADR reference](../15-technical-architecture/architecture-decision-records/ADR-010-ai-orchestration.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
