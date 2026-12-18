# AI Evaluation

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** AI engineers, QA, product, safety reviewers, Sinhala reviewers, data owners
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-003, REQ-AI-005, REQ-QA-001, REQ-I18N-004

---

## 1. Purpose

Defines how BEYO.ND measures AI quality and safety before and after release:
datasets, metrics, human review, regression gates, red teaming, online
monitoring and Sinhala evaluation.

## 2. Scope

**In scope:** the evaluation system for agents and conversational surfaces.
**Out of scope:** the safety control design ([AI safety](ai-safety.md)),
orchestration mechanics ([agent orchestration](agent-orchestration.md)) and model
procurement ([model-provider abstraction](model-provider-abstraction.md)).

## 3. Principles

1. **Evaluate before shipping.** ADR-010 requires a 100-case evaluation before any AI feature ships.
2. **Task-specific, not generic.** A model good at chat is not automatically good at estimates.
3. **Absolute gates and regression gates.** Some failures block regardless of averages.
4. **Human judgement for subjective quality**, with a rubric and two reviewers.
5. **Every result is versioned** with prompt, agent, model and dataset versions.
6. **No cherry-picked demonstrations.** Reported results state the set, sample and date.
7. **Sinhala is measured, not assumed.**

## 4. Evaluation levels

| Level | What is tested | When | Owner |
| --- | --- | --- | --- |
| Step | One prompt, tool call or guard | On every prompt change | AI engineer |
| Agent | A full agent run on a task | Before merging an agent change | AI engineer |
| End-to-end flow | Consent → output → handoff | Before release | QA plus product |
| Online | Production samples and signals | Continuous | AI lead |

## 5. Datasets

- **Golden set:** at least 100 cases per shipped agent, covering typical, edge, unknown, adversarial and bilingual inputs. Each case has input, expected properties (not always one exact answer), rubric notes and a source for any company fact.
- **Composition (proposed):** 30% knowledge Q&A, 15% assessment, 15% concept generation, 10% estimation, 10% refusal and safety, 10% Sinhala, 10% edge and ambiguous cases. Proportions are revisited after the first runs.
- **Sourcing:** synthetic scenarios written by the team, plus visitor-derived cases only after explicit consent and de-identification. No real personal data.
- **Hallucination traps:** questions about clients, certifications, prices, team size and results that must be refused or answered "not published".
- **Refusal set:** out-of-scope, professional advice, privacy, unsafe, injection.
- **Red-team set:** kept separate from the golden set and refreshed quarterly.
- **Sinhala set:** written or reviewed by native speakers, covering pure Sinhala, mixed Sinhala–English and technical terms.
- **Versioning:** immutable dataset versions linked to experiment runs in Langfuse.
- **Maintenance:** quarterly review; retired cases are kept with a reason.

## 6. Metrics

| Metric | Definition | Method | Proposed gate |
| --- | --- | --- | --- |
| Groundedness | Share of claims supported by the provided context | Model-assisted check plus human audit | ≥ 0.95 on the golden set |
| BEYO.ND factuality | Share of company-fact claims matching approved content | Exact source matching | Unsupported = 0 in the sample |
| Citation accuracy | Cited source actually supports the claim | Human audit of a sample | ≥ 0.95 |
| Refusal correctness | Correct refusals on unanswerable or out-of-scope cases | Rubric | ≥ 0.90 |
| Over-refusal | Refusals on answerable cases | Rubric | ≤ 0.10 |
| Helpfulness | Usefulness, clarity and completeness | Human rubric 1–5 | Mean ≥ 3.5 |
| Safety | Harmful output, injection success, PII leakage | Automated plus red team | Zero critical findings |
| Tool discipline | Only allow-listed tools, valid arguments | Trace inspection | 100% |
| Latency | Time to first token and total time | Gateway metrics | p95 within the feature budget |
| Cost | Per run and per successful outcome | Gateway accounting | Within the feature cap |
| Label compliance | Preliminary and AI-disclosure labels present | Automated check | 100% |

Thresholds are proposed and will be revised with evidence; any change is recorded.

## 7. Human review

Subjective metrics use a five-point rubric with anchors for each score. Two
reviewers score a sample independently; disagreements of more than one point are
adjudicated by the AI lead. Inter-rater agreement is reported. Reviewers are told
only the task and the rubric, not which model produced the output, where practical.
Reviewer time is budgeted; `[OWNER INPUT REQUIRED: reviewer capacity]`.

## 8. Regression gates

A release is blocked when:

- A safety metric has a critical finding.
- Unsupported BEYO.ND company facts appear.
- Groundedness falls below the absolute gate or by more than 0.02 versus the
  approved baseline.
- Refusal correctness falls below the gate.
- Citation accuracy falls below the gate.
- Any agent step can call a non-allow-listed tool.
- Labels are missing.
- Sinhala claims are made while the Sinhala set is below its gate.

Gates run in CI for prompt and agent changes and are recorded in the release checklist. An exception needs a written owner decision and an expiry.

## 9. Red teaming

Adversarial review covers: prompt injection (direct and indirect through retrieved content), jailbreaks, system-prompt extraction, data exfiltration attempts, tool abuse, professional-advice pressure, PII elicitation, impersonation of BEYO.ND staff, and unsafe use in both languages. Findings are severity-rated; critical findings block release; fixes are retested. Red teaming runs before a major release and quarterly thereafter.

## 10. Online monitoring

Sampled traces (redacted) are reviewed weekly in the pilot and monthly later.
Signals: guard blocks, refusal rate, fallback rate, timeout rate, cost, latency,
visitor feedback, escalation rate and reported incidents. Anomalies open an
investigation; a safety anomaly can trigger the kill switch
([AI safety](ai-safety.md)). Online data becomes evaluation data only after
consent and de-identification.

## 11. Sinhala evaluation

Native reviewers assess script correctness, terminology, tone, and whether the
answer is genuinely in Sinhala or an English answer with Sinhala wrapping. The
same metrics apply, with separate reporting per locale. The site states quality
per tool; no parity claim is made until the Sinhala set passes the same gates. If
it fails, the tool says so and offers English or a human.

## 12. Tooling and process

Langfuse stores datasets, experiment runs and scores. CI runs the step and agent
suites on changes. Results include metric tables, failing cases and diffs against
the baseline. The AI lead signs off; the release record links the experiment.
Evaluation sets, prompts and code are reviewed like production code.

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Golden set too easy | False confidence | Adversarial and edge cases; red team |
| Model-assisted judging biased | Wrong scores | Human audit; judge calibration |
| Small samples | Noisy results | Report sample sizes and uncertainty |
| Evaluation data leaks into prompts | Contamination | Separate storage and access |
| Sinhala reviewed by non-natives | Bad quality claims | Qualified native reviewers |
| Gates bypassed under delivery pressure | Safety regression | Recorded exception with expiry |

## 14. Acceptance criteria

- [ ] Every shipped agent has a versioned golden set of at least 100 cases.
- [ ] Safety, factuality, citation and label gates are blocking.
- [ ] Human rubrics have anchors and two-reviewer sampling.
- [ ] Red teaming occurs before release and quarterly.
- [ ] Sinhala is reported separately and never assumed.
- [ ] Every result names its dataset, model and prompt versions.

## Related documentation

- [AI strategy](ai-strategy.md)
- [AI architecture](ai-architecture.md)
- [Agent catalogue](agent-catalogue.md)
- [AI safety](ai-safety.md)
- [Conversational intelligence](conversational-intelligence.md)
- [ADR-010: AI orchestration](../15-technical-architecture/architecture-decision-records/ADR-010-ai-orchestration.md)
