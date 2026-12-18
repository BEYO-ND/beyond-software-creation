# Systems Thinking Experience

**Status:** Proposed
**Owner:** Experience design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, 3D engineering, front-end, AI, content, accessibility and QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-EXP-001, REQ-EXP-003, REQ-EXP-005, REQ-3D-003, REQ-3D-004, REQ-3D-005, REQ-3D-007, REQ-UX-006

---

## 1. Purpose

Specifies the Systems Thinking experience: an explorable model of a business as
a system. A visitor can see departments, workflows, data movement, software,
integrations, bottlenecks, and automation or AI opportunities – and leave with a
shareable summary of what they explored.

## 2. Scope

**In scope:** the information model, visitor journeys, interaction model, the
`systems-thinking` 3D scene, the DOM mirror, guided scenarios, the exported
summary, performance and privacy constraints.

**Out of scope:** final scene art and asset budgets
([3D environments](../07-three-dimensional-experience/3d-environments.md)),
page-level SEO, the AI explanation prompt, and the wider Universe navigation.
No implementation exists; this is a specification.

## 3. Experience summary

The visitor chooses an illustrative industry template or starts from a blank
canvas. They can follow a guided scenario or explore freely. Layers can be
toggled: **People**, **Data**, **Software**, **Integrations**, **Bottlenecks** and
**Opportunities**. Selecting a node opens a panel with a plain-language
description, its relationships and links to related BEYO.ND capability pages. A
summary can be exported at the end.

## 4. Information model

| Entity | Key fields | Notes |
| --- | --- | --- |
| Department | `id`, name, purpose, roles, related workflows | Organisational grouping, generic |
| Workflow | `id`, name, trigger, outcome, steps, owner department | End-to-end process |
| Step | `id`, name, actor role, input, output, manual/automated | Atomic unit |
| Data object | `id`, name, sensitivity class, source, consumers | e.g. order, invoice, patient record |
| Software system | `id`, name, category, owner, data held | Generic categories, never vendor claims |
| Integration | `id`, source, target, direction, frequency, mode (API/file/manual) | Shows coupling |
| Bottleneck | `id`, location, symptom, likely causes, questions to ask | Hypothesis, not diagnosis |
| Opportunity | `id`, type (automation, integration, analytics, AI), preconditions, risk | Clearly speculative |
| Industry template | `id`, name, disclaimer, node set | Illustrative, not client-derived |

All templates are fictional and generic. They are reviewed by an engineer for
plausibility and never described as representing a BEYO.ND client.

## 5. Visitor journeys

1. **Guided learner:** arrives from Home or `/ecosystem/`, picks a template,
   follows six stops, inspects one bottleneck, exports a summary.
2. **Technical evaluator:** explores freely, filters by layer, compares two
   workflows, follows links to capability pages, contacts BEYO.ND.
3. **Returning explorer:** deep-links to a node (`#node=workflow-order-to-cash`),
   reads the panel, toggles a layer, leaves without entering 3D.
4. **Assistive-technology visitor:** uses the DOM map and node panels only; the
   information is identical.

## 6. Interaction model

| Interaction | Behaviour |
| --- | --- |
| Mode switch | Guided / Explore / Immersive; preserves the selected node |
| Select | Pointer click, Enter, or list activation; hover is never required |
| Camera | Orbit, pan, zoom; `R` resets; no auto-rotation |
| Layers | Six toggles; state announced; persists within the session |
| Search | Filters nodes by name and type; results in a list |
| Breadcrumb | Department → workflow → step |
| Panel | Title, summary, relationships, questions, capability links |
| Exit | Escape or a visible close returns focus to the DOM map |
| Keyboard map | Arrow traversal, Tab between regions, Enter select, Escape exit |

The DOM map precedes the canvas, and the canvas is not a tab stop while it is
`aria-hidden`. "View in full 3D" enters the interactive canvas; `Esc` exits and
restores focus.

## 7. 3D scene specification

- **Scene ID:** `systems-thinking` (one of the six scenes in
  [3D vision](../07-three-dimensional-experience/3d-vision.md)).
- **Visual language:** nodes as luminous points, workflows as flow ribbons,
  departments as soft volumes, bottlenecks as constricted shapes.
- **Legibility first:** labels are persistent for selected and focus nodes and
  intelligently hidden otherwise; labelling is not delegated to texture text.
- **Motion:** flow direction may animate slowly; reduced motion shows a static
  arrowed diagram with identical information.
- **Quality tiers:** the canonical `low`, `medium`, `high` and `ultra` tiers from
  [performance strategy](../07-three-dimensional-experience/performance-strategy.md).
  At `low`, the scene may render as a simplified 2D-in-3D layout; the labelled
  poster + DOM map is the separate no-canvas fallback.
- **Node budget:** a visible-node cap is defined with the 3D owner; the graph is
  filtered before rendering rather than culled invisibly.
- **Interaction parity:** every action available in the scene has a DOM control.
- **Failure:** if WebGL fails or FPS drops below the threshold, degrade tiers,
  never block the panel.

## 8. DOM fallback and accessibility mirror

The DOM map is the source of truth and precedes the canvas in reading order.

- A heading per department, with workflows as nested sections and steps as lists.
- Each node exposes name, type, summary and relationship list.
- The selected-node panel is a labelled region; changes are announced with
  `aria-live="polite"`.
- The mode switch is a labelled group; state is not conveyed by colour alone.
- The guided tour has a transcript and next/back/skip controls.
- The summary export is plain text and keyboard reachable.
- 200% zoom, 320 px width and keyboard-only completion are tested.
- With JavaScript disabled, the node lists still render and deep links fall back
  to the full map page.

## 9. Guided scenarios

| Scenario | Template | Stops | Teaches |
| --- | --- | --- | --- |
| Order to cash | Retail operations | 6 | How an order moves across sales, stock, finance and delivery |
| Patient intake | Healthcare administration | 6 | Where data repeats and waits accumulate |
| Production planning | Light manufacturing | 7 | The interaction of schedule, stock and supplier data |
| Claims handling | Financial services | 6 | Handoffs, document data and review points |
| Logistics dispatch | Logistics | 6 | Integration latency and exception handling |

Each stop has a short script, a highlighted node, one question and an optional
"ask for an explanation" action. Scenarios are skippable, never auto-advance, and
carry the disclaimer: "Illustrative model, not an assessment of your business."

## 10. Output: systems map summary

The export is a text/Markdown document containing:

1. The template name and an explicit "illustrative" label.
2. Layers viewed and nodes visited, in order.
3. Bottlenecks inspected, with the questions they raised.
4. Opportunities seen, marked **hypothesis**.
5. The visitor's optional notes, if any (never sent unless the visitor chooses).
6. Links to related BEYO.ND capability pages.
7. Further steps: discuss the map with an engineer, or use the standard enquiry.

Export never includes analytics identifiers, and it is not emailed automatically.
Submitting it as part of an enquiry follows the normal
[contact](../04-information-architecture/page-specifications/contact.md) consent
flow with a reference number.

## 11. Content truth rules

- Templates are generic and fictional; they must not resemble a named client.
- Opportunities are hypotheses with preconditions, never promises of savings.
- Bottleneck notes describe symptoms and questions, never a diagnosis of a
  visitor's business.
- No BEYO.ND statistic, client name or result appears in the experience.
- AI explanations use approved CMS content and cite the nodes they draw on.

## 12. Performance implications

- The canvas is click-to-load and lazy; the DOM map is immediate.
- Graph data is precomputed and served as JSON with a size budget.
- Instanced rendering, shared materials and texture atlases are used.
- Labels use DOM overlays only where the budget allows; otherwise sprite text
  with accessible alternatives.
- Quality tiers respond to device memory, save-data, reduced motion and measured FPS.
- A full 3D session must meet the 3D budget owned by the
  [performance strategy](../07-three-dimensional-experience/performance-strategy.md).

## 13. Privacy

No account and no personal data are required. Selections and notes are kept in
the session only; nothing is stored server-side unless submitted as an enquiry.
Analytics records aggregate events (node selected, mode switched) without
identity. Any AI explanation requires the standard AI consent and sends only the
selected node text and question, never free-text business details.

## 14. Dependencies

Capability and industry taxonomy · CMS content model for systems and workflows ·
3D asset pipeline and budgets · HTML map component · deep-link scheme · AI
explanation agent ([agent catalogue](../10-ai-ecosystem/agent-catalogue.md)) ·
Sinhala translation of scenario scripts · analytics taxonomy · accessibility
testing with assistive technology.

## 15. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| The model becomes a generic flow-chart | Low value | BEYO.ND-specific layers and questions |
| A template resembles a real client | Confidentiality harm | Fictional review and approval |
| 3D illegible on mobile | Abandonment | DOM-first, tiered scene, label budget |
| Opportunities read as guarantees | Misleading | Hypothesis labels and preconditions |
| Graph content goes stale | Confusion | CMS ownership and review cadence |

## 16. Acceptance criteria

- [ ] The complete experience works with no WebGL and no JavaScript beyond links.
- [ ] Every node and relationship in 3D exists in the DOM map.
- [ ] The 3D scene loads only after an explicit action and exits in one action.
- [ ] Reduced-motion users receive a still scene with equal navigation.
- [ ] Every template is labelled illustrative and reviewed by an engineer.
- [ ] The exported summary contains no personal data and no fabricated results.
- [ ] AI explanations are optional, consented, grounded and labelled.
- [ ] Performance and accessibility gates pass on the documented device matrix.

## Related documentation

- [Engineering Capability Universe](engineering-capability-universe.md)
- [Experience catalogue](experience-catalogue.md)
- [3D vision](../07-three-dimensional-experience/3d-vision.md)
- [Accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md)
- [Interactive Ecosystem page specification](../04-information-architecture/page-specifications/interactive-ecosystem.md)
- [AI architecture](../10-ai-ecosystem/ai-architecture.md)
