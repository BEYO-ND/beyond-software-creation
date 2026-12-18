# Demonstration Strategy

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineering, design, content, QA, accessibility, privacy
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRT-002, REQ-EXP-005, REQ-UX-006, REQ-PERF-001, REQ-A11Y-003, REQ-PRV-001

---

## 1. Purpose

Defines how portfolio and product demonstrations are built, labelled and
limited. A demo is evidence of a capability, not a substitute for a shipped
product. It must never imply availability, use real client data, or become the
only way to understand the work.

## 2. Scope

Covers interactive demos, sandboxes, recorded walkthroughs and 3D captures on
portfolio and product pages. It excludes full AI experiences (see the AI
ecosystem documents) and the 3D universe itself, though the same accessibility
and performance principles apply.

## 3. Demo types

| Type | Use | Evidence level | Minimum fallback |
| --- | --- | --- | --- |
| Interactive product demo | Released or Prototype products | Behaviour of a real build | Static annotated screens |
| Sandbox | Let visitors try a bounded workflow | Synthetic environment | Guided walkthrough |
| Architecture explorer | Explain a generic system | Illustrative | Mermaid diagram and text |
| Recorded walkthrough | Show motion or a complex flow | Recorded real build | Transcript and stills |
| 3D capture | Show a spatial demo | Recorded or interactive | Images, captions and specification table |

## 4. Sandbox rules

1. Synthetic data only, generated for the demo and visibly labelled.
2. No connection to production, client or CRM systems.
3. No visitor personal data required to try the demo; optional forms state purpose.
4. Session state is ephemeral and resets on a published cadence.
5. Rate limits, abuse controls and resource caps apply.
6. AI-powered sandboxes are bounded, logged and clearly labelled **preliminary**.
7. Content that could be mistaken for a real client result carries a watermark
   or persistent label.
8. Demos can be withdrawn without breaking the surrounding page.

## 5. Performance budgets

| Metric | Budget | Notes |
| --- | --- | --- |
| Demo initial JS | 150 KB gzip or less | Lazy-load after user intent |
| LCP contribution | No degradation of page LCP | Demo loads on interaction |
| INP | Under 200 ms for primary controls | Measured on mid-tier mobile |
| CLS | Under 0.1 | Reserved container |
| 3D demo frame rate | 30 fps floor on the baseline device tier | Adaptive quality |
| Memory | Under 200 MB on mid-tier mobile | Disposal on exit |
| Time to interactive demo | 3 s or less on the reference connection | Loading state always visible |

Budgets are proposals enforced in CI and reviewed against
[non-functional requirements](../03-product-requirements/non-functional-requirements.md).
A demo that fails budget is not shipped; it is replaced by a capture.

## 6. Fallbacks

Every demo has a non-JS or low-power path: a static annotated image, a written
walkthrough, a transcript or a downloadable artefact. The fallback carries the
same information, not a "your browser is not supported" dead end. WebGL absence,
reduced motion, data-saver mode and screen-reader use are all tested paths.

## 7. Lifecycle status display

The demo container shows the item's lifecycle badge and a specific demo label:
"Prototype demo", "Concept demonstration – illustrative", "Released product demo"
or "Recorded demo". When the parent item's status changes, the demo label is
reviewed in the same workflow. A demo never displays a stronger status than the
item it belongs to.

## 8. Telemetry and privacy

Collect only what is needed to know whether the demo works: `demo_start`,
`demo_complete`, coarse interaction counts, error codes and performance
metrics. No free-text content, no keystroke capture, no cross-site profiling.
Consent applies where analytics is non-essential. Demo data is deleted with the
session and never used for model training. A plain-language note explains what
is measured before the demo starts.

## 9. Accessibility

- Keyboard operable, with visible focus and a logical order.
- Instructions available in text before the canvas or widget.
- Canvas content has an ARIA description and an accessible alternative.
- Captions and transcripts for recorded media.
- Reduced-motion mode replaces camera movement with static views.
- Colour is never the only carrier of state.
- The WCAG 2.2 AA target applies to the demo, not only the page around it.

## 10. Capture strategy for 3D demos

Prefer a short, captioned MP4/WebM plus a poster image, a text description and a
specification table. Capture at a stable frame rate, avoid rapid camera moves,
provide a transcript of any narration, and keep file weight within the media
budget. Interactive 3D is offered only as progressive enhancement with an
explicit exit control and a static fallback. Captures are made from the real
build; no composited imagery implies features that do not exist.

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Demo mistaken for live product | Trust and expectations | Persistent label, no purchase affordance |
| Real client data leaks into demo | NDA breach | Synthetic-data review, sandbox isolation |
| Heavy demo harms Core Web Vitals | Performance regression | Lazy loading, budgets, CI gates |
| 3D inaccessible | Excludes visitors | Mandatory fallback and reduced-motion path |
| Demo rots after code change | Misleading evidence | Version pin, review cadence, withdrawal process |

## 12. Acceptance criteria

- [ ] Every demo is labelled with type and lifecycle status.
- [ ] No demo contains real client or personal data.
- [ ] A static or textual fallback conveys the same information.
- [ ] Performance budgets are enforced before publication.
- [ ] Telemetry is minimal, explained and privacy reviewed.
- [ ] Keyboard, screen-reader and reduced-motion paths pass testing.
- [ ] 3D demos have a capture, transcript and specification table.

## 13. Related documentation

- [Portfolio strategy](portfolio-strategy.md)
- [Product presentation](product-presentation.md)
- [Project presentation](project-presentation.md)
- [Accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md)
- [3D performance strategy](../07-three-dimensional-experience/performance-strategy.md)
- [Asset pipeline](../07-three-dimensional-experience/asset-pipeline.md)
- [Non-functional requirements](../03-product-requirements/non-functional-requirements.md)
