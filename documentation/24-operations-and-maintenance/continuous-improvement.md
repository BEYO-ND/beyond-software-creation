# Continuous Improvement

**Status:** Proposed
**Owner:** Owner / project lead `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-ANL-002, REQ-OPS-003, REQ-RM-001

---

## 1. Purpose

A disciplined loop for learning from the live product and improving it without
chasing vanity metrics or destabilising what works.

## 2. Principles

1. Evidence before opinion, but judgement after evidence.
2. Small reversible improvements beat big risky rewrites.
3. Privacy-first measurement only.
4. Accessibility and performance regressions are treated as bugs.
5. Research findings are documented, not remembered.
6. The owner sets direction; the team proposes.

## 3. Improvement inputs

| Source | Signal | Cadence |
| --- | --- | --- |
| Analytics | Traffic, journeys, funnels, feature interest | Monthly |
| Search Console | Queries, impressions, clicks, hreflang issues | Monthly |
| Enquiries | Volume, quality, source, response time | Weekly |
| Support | Recurring issues, accessibility barriers | Weekly |
| AI evaluations | Groundedness, refusal, helpfulness, safety | Per prompt/model change |
| Performance data | Core Web Vitals, 3D FPS, errors | Monthly |
| Security | Advisories, scan findings, incidents | Continuous |
| User research | Interviews, usability tests | Quarterly |
| Team retrospectives | Delivery friction | Per phase |
| Owner review | Business direction | Quarterly |

## 4. The loop

```
Observe → Frame the problem → Hypothesise → Design the smallest change
       → Build and test → Release behind a flag → Measure
       → Keep / iterate / revert → Document
```

Every substantial change has:

- A problem statement (not just a feature request).
- A success signal and a guardrail (for example, enquiry quality must not drop).
- An owner.
- A rollback path.
- Documentation updates.

## 5. Experiment policy

- Experiments never compromise privacy, accessibility or security.
- No dark-pattern experiments.
- A/B tests require enough traffic to be meaningful; until then use qualitative
  research and sequential releases.
- Results are stored with method, sample and limitations.
- AI prompt/model changes are experiments evaluated offline before release.

## 6. Backlog management

- Items are scored (value, confidence, effort, risk) in
  [feature priorities](../25-roadmap-and-delivery/feature-priorities.md).
- Bugs, accessibility, security and debt are never squeezed out by new features.
- Duplicates are merged; stale items are closed with a reason.
- Owner-required items are flagged and escalated.

## 7. Metrics review

Monthly review of the objectives in
[objectives and success metrics](../00-project-governance/objectives-and-success-metrics.md):

- What changed?
- What did we expect?
- What surprised us?
- What will we do next?
- What did we stop doing?

Targets are set only after a baseline exists.

## 8. Research intake

- Research questions enter from engineering, content, AI and business.
- Each question gets a short research brief and a source list.
- Findings go to `26-glossary-and-references/research-sources.md` or a dedicated research document.
- Prototypes are time-boxed and labelled.
- Failed experiments are documented.

## 9. Documentation upkeep

Every change updates affected docs in the same pull request:

- ADR if architecture changed.
- Decision register entry.
- Page spec if UX changed.
- Security/privacy docs if data flows changed.
- Roadmap if scope changed.

## 10. Quality KPI set (proposed)

- Accessibility: zero critical issues per release.
- Performance: all templates in budget.
- Security: zero open critical/high.
- Translation coverage: ≥ 95% for published pages.
- Enquiry response time within target.
- AI groundedness above the agreed threshold.
- Uptime against the owner-approved target.
- Documentation link health: 100%.

## 11. Phase retrospectives

At each phase gate:

- What was delivered vs planned?
- What risks materialised?
- What should be re-sequenced?
- What should be dropped?
- Owner decisions needed?

The master roadmap is updated from the retrospective.

## 12. Risks

| Risk | Mitigation |
| --- | --- |
| Metrics without meaning | Guardrails and qualitative context |
| Improvement churn | Small changes, flags, rollback |
| Ignoring accessibility | Release gates and audits |
| Research unused | Documented follow-up actions |
| Owner bottleneck | Batched decisions, clear options |

## 13. Acceptance criteria

- [ ] Review cadence agreed with the owner.
- [ ] Baseline captured after launch.
- [ ] Experiment policy adopted.
- [ ] Documentation update rule enforced in code review.

## Related documents

- [Analytics strategy](../20-analytics/analytics-strategy.md)
- [Feature priorities](../25-roadmap-and-delivery/feature-priorities.md)
- [Future innovation roadmap](../25-roadmap-and-delivery/future-innovation-roadmap.md)
- [Objectives and success metrics](../00-project-governance/objectives-and-success-metrics.md)
