# Business Transformation Simulator

**Status:** Proposed
**Owner:** Experience design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, front-end, content, business analysis, accessibility and QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-EXP-001, REQ-EXP-005, REQ-UX-006, REQ-PRV-001

---

## 1. Purpose

Specifies an interactive simulator that lets a visitor compare business-transformation
scenarios – manual versus automation, disconnected versus integrated, traditional
reporting versus business intelligence, manual versus AI-assisted decisions –
using explicit assumptions and clearly labelled simulated outputs.

## 2. Scope

**In scope:** scenario definitions, assumption inputs, the conceptual model,
output structure and labels, visualisation, methodology disclosure, guardrails,
accessibility and privacy.

**Out of scope:** real client data, financial advice, pricing, and any claim about
BEYO.ND client outcomes. The AI explanation layer belongs to the
[AI architecture](../10-ai-ecosystem/ai-architecture.md). No implementation exists.

## 3. What it is and is not

| It is | It is not |
| --- | --- |
| A teaching model about trade-offs | A forecast of a real organisation's results |
| A way to see which assumption dominates | A benchmark against other companies |
| A structured input to a conversation | A quotation, business case or investment recommendation |
| Clearly simulated, with visible formulas | A dashboard of verified metrics |

## 4. Scenarios

Each scenario has a baseline and a transformed configuration, with the same
underlying model so comparisons are fair.

| ID | Scenario | Baseline | Transformed | What is modelled | What is not modelled |
| --- | --- | --- | --- | --- | --- |
| SIM-01 | Manual vs automation | Staff complete steps by hand | Repetitive steps automated | Wait time, touch time, rework, error correction | Change management failure, vendor cost |
| SIM-02 | Disconnected vs integrated | Systems exchange by re-entry | Systems integrated by API | Duplicate entry, latency, data mismatch | Integration build effort in detail |
| SIM-03 | Traditional reporting vs BI | Periodic spreadsheet reports | Near-real-time analytical views | Reporting lag, reconciliation effort, decision latency | Data-quality politics |
| SIM-04 | Manual vs AI-assisted decisions | Human review of each case | AI drafts, human decides | Review time, queue depth, escalation rate | Model accuracy in a real domain |

AI-assisted decisions in SIM-04 always keep a human decision point. The model
never depicts autonomous decision-making as a default.

## 5. Assumption inputs

Inputs are grouped, have units, explain why they are asked, and start from visible
illustrative defaults – never hidden industry claims.

| Group | Example inputs | Unit | Notes |
| --- | --- | --- | --- |
| Volume | Cases or orders per period | count | Bounded, with a stated default |
| Time | Minutes per step, wait per handoff | minutes | Touch time and wait time separate |
| Quality | Error rate, rework share | % | Corrective effort derived |
| Systems | Number of systems, handoffs | count | Integration scenario only |
| Reporting | Report frequency, reconciliation hours | per period | Reporting scenario only |
| Decisions | Cases per reviewer, escalation share | count, % | AI scenario only |
| Adoption | Share of steps actually automated | % | Deliberately pessimistic default |

Defaults are marked **illustrative** and are not presented as industry
benchmarks. The visitor can replace every value.

## 6. Model and methodology disclosure

The model is deliberately simple, deterministic and inspectable:

- Effective capacity = available time ÷ touch time per unit.
- Queue and wait are approximated from demand versus capacity, not from a
  discrete-event simulation unless one is later validated.
- Rework adds volume: processed units = base units × (1 + rework share).
- Integration reduces duplicate entry and handoff latency, bounded by the share
  of handoffs actually integrated.
- Reporting lag reduces the value of information for decisions; the model shows
  lag, not decision quality.
- AI assistance reduces drafting time but adds review time and an escalation
  share; the net effect can be negative, and the model must be able to show that.

A "How this is calculated" panel states every formula in plain language and
mathematics, with the version of the model. A review by an authorised engineer is
required before publication (`[OWNER INPUT REQUIRED: reviewer]`).

## 7. Outputs and labels

Outputs are ranges from low/base/high assumptions, not single predictions:

1. **Direction of change** (improves, mixed, worsens) per metric.
2. **Relative change band** (e.g. "wait time: 10–35% lower"), never a precise
   decimal.
3. **Driver ranking:** which three assumptions move the result most.
4. **Sensitivity view:** one assumption at a time across its plausible range.
5. **Trade-off notes:** what improves while something else worsens.
6. **Confidence statement:** qualitative – low/medium – driven by the number of
   unknowns, not a fabricated probability.

Every output carries: **"SIMULATION – illustrative only. Based entirely on your
assumptions. Not a forecast, not a BEYO.ND result, and not a quotation."**

No currency is shown unless the owner supplies an approved cost model
(`[DECISION PENDING: cost model and pricing inputs]`). No dates or payback
periods are promised.

## 8. Visualisation

- A before/after split with the same axis scale and labelled values.
- Diverging bars for relative change, with direction encoded by sign and label,
  not colour alone.
- A driver waterfall and a sensitivity plot, each with an equivalent data table.
- A one-sentence plain-language summary, generated from the model, not by a
  free-form model.
- Motion is limited to a short transition and respects reduced motion.
- No 3D: the data is two-dimensional and clarity wins.

## 9. Guardrails against misleading precision

1. Ranges are rounded to sensible precision (for example 5% steps), never decimals
   that imply measurement.
2. Inputs are clamped and validated; impossible values are explained.
3. Defaults are labelled illustrative and always editable.
4. The model states which effects it ignores.
5. The result panel warns when one assumption dominates.
6. No "you will save" language; no ROI headline; no shareable card without the
   simulation label.
7. No comparison with other visitors or "companies like you".
8. No hidden scoring or recommendation of BEYO.ND services.
9. The export includes assumptions, formulas, version and disclaimers.
10. An engineer's review is recorded with a date before any public change to the
    model.

## 10. No customer results

The simulator uses no client data and produces no client results. No BEYO.ND
customer, project, saving or outcome may appear in defaults, examples, copy or
imagery. If the owner later approves published results, they enter through the
portfolio process with written permission, not through this simulator.

## 11. Accessibility and responsive behaviour

Keyboard-operable sliders with numeric inputs, visible values, grouped fieldsets
with legends, a linked error summary, and table equivalents for every chart.
Progress and results are announced politely rather than on every keystroke. On
mobile, one assumption group per screen, with a sticky result summary that never
covers controls. 200% zoom and 320 px width are supported; the layout works
without JavaScript for reading the methodology and default scenario descriptions.

## 12. Performance and privacy

Computation is lightweight and can run client-side. Charts use a small,
accessible library, not a heavy 3D bundle. No personal data is required; entered
figures remain client-side by default. Saving or sending a configuration requires
explicit consent and a retention statement. Analytics records aggregate events
(`sim_scenario_select`, `sim_assumption_change` with no values,
`sim_export`) and never the entered figures.

## 13. Dependencies

Engineer-reviewed methodology · chart components in the design system · bilingual
copy · legal review of disclaimers · analytics taxonomy · accessibility testing ·
the AI explanation agent, if enabled.

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Visitors treat output as a forecast | Misleading | Labels, ranges, methodology panel |
| The model is too simple to be useful | Low value | Honest scope: teaches trade-offs, not outcomes |
| Defaults look like benchmarks | False authority | "Illustrative" on every default |
| Cost model implies pricing | Commercial risk | No currency until owner-approved |
| Sliders inaccessible | Exclusion | Numeric inputs and full keyboard support |

## 15. Acceptance criteria

- [ ] The methodology is public, versioned and engineer-reviewed.
- [ ] Every output is a range with a simulation label.
- [ ] No currency, payback period or customer result appears.
- [ ] The AI-assisted scenario always retains a human decision point.
- [ ] All charts have table equivalents.
- [ ] Entered figures are not measured or stored without consent.
- [ ] The experience is fully usable when AI is unavailable.

## Related documentation

- [Experience catalogue](experience-catalogue.md)
- [Systems Thinking](systems-thinking.md)
- [Innovation strategy](innovation-strategy.md)
- [Project estimation](../10-ai-ecosystem/project-estimation.md)
- [AI strategy](../10-ai-ecosystem/ai-strategy.md)
