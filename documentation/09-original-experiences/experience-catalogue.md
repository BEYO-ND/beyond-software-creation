# Experience Catalogue

**Status:** Proposed (concept inventory)
**Owner:** Experience design lead `[OWNER INPUT REQUIRED]`
**Audience:** owner, product, design, engineering, 3D, AI, accessibility and content teams
**Last updated:** 2026-12-18
**Related requirements:** REQ-EXP-001 … REQ-EXP-005, REQ-3D-003, REQ-3D-005, REQ-AI-001

---

## 1. Purpose

A single inventory of BEYO.ND's original interactive experiences: the three core
experiences required by REQ-EXP-001 and twelve additional concepts proposed under
REQ-EXP-002. Each entry records the problem, visitor value, an honest originality
assessment, the journey, interaction, visual and 3D needs, feasibility, AI,
performance, privacy, complexity, phase, dependencies and success signals.

## 2. Scope

**In scope:** concept-level specification sufficient to decide whether and when to
prototype. **Out of scope:** detailed page specifications, final scene art,
implemented prompts and measured results. No implementation exists; every entry is
a concept. The three core experiences have dedicated specifications:
[Systems Thinking](systems-thinking.md),
[Business Transformation Simulator](business-transformation-simulator.md) and
[Engineering Capability Universe](engineering-capability-universe.md).

## 3. How to read this catalogue

- **Status:** every concept is `Concept`. None is researched, prototyped or
  released.
- **Originality:** an honest assessment with stated uncertainty, not a verified
  competitive claim. No concept is described as unprecedented.
- **Phase:** a proposed position in the Phase 2–7 sequence, governed by the
  [experience roadmap](experience-roadmap.md).
- **Figures such as node caps** are design targets, not measured results.
- The evaluation method is in the [innovation strategy](innovation-strategy.md).

## 4. Summary

| ID | Experience | Family | Complexity | Phase (Proposed) |
| --- | --- | --- | --- | --- |
| EXP-01 | Systems Thinking | Core | High | 2 (scene) · 4 (AI) |
| EXP-02 | Business Transformation Simulator | Core | Medium | 3 |
| EXP-03 | Engineering Capability Universe | Core | Medium-high | 2 |
| EXP-04 | Dimension Dial | Exploration instrument | Medium | 3 |
| EXP-05 | Architecture X-Ray | Explanation | Medium | 3 |
| EXP-06 | Constraint Compass | Diagnostic | Low-medium | 4 |
| EXP-07 | Integration Gravity Map | Visualisation | Medium | 4 |
| EXP-08 | Legacy Time Machine | Explanation | Medium | 4 |
| EXP-09 | Security Exposure Mirror | Awareness | Medium | 4 |
| EXP-10 | Sinhala Type Lab | Craft | Low-medium | 3 |
| EXP-11 | Research Constellation | Knowledge | Medium | 5 |
| EXP-12 | Decision Theatre | Decision support | Medium | 4 |
| EXP-13 | Signal Garden | Generative visual | High | 5 |
| EXP-14 | Product Pulse | Honest demo | Medium | 5 |
| EXP-15 | Memory Walk | Guidance | Medium | 5 |

## 5. Core experiences

### EXP-01 · Systems Thinking

**Problem · value · originality.** Business owners see symptoms – delay, rework, spreadsheet sprawl – but not the interacting departments, data and software behind them. A guided, explorable map builds a shared vocabulary and shows where automation or integration could help. *Originality:* Moderate – node-graph exploration is common; the BEYO.ND-specific contribution is the layering of business systems with guided industry scenarios. Confidence is low until a dated competitor review exists.
**Journey · interaction.** Land → choose an industry scenario or a blank map → follow six guided stops → inspect a bottleneck → toggle layers (people, data, software, integrations, opportunities) → export a summary → discuss with an engineer. Orbit, zoom, select by pointer or keyboard, filter, search, reset and exit to the DOM map at any time; nothing requires hovering.
**Visual · 3D · feasibility.** Luminous nodes and flow ribbons in the Structured Light language, with bottlenecks marked by shape and label, not colour alone. The `systems-thinking` scene uses instanced nodes, LOD and a reduced-motion still view; the no-3D fallback shows a labelled poster plus the DOM map. Feasible: high for the map and content model, medium for a legible 3D graph.
**AI · performance · privacy.** AI is optional and explains a selected node from CMS content only. Performance targets a visible-node cap (e.g. 120), label occlusion rules and a lazy canvas. No business data is required; optional notes stay in the session and are never sent to a provider without consent.
**Complexity · phase · dependencies · success signals.** High · Phase 2 scene, Phase 4 AI · capability and industry taxonomy, CMS relations, 3D pipeline, accessibility bridge · visitors can trace one workflow end to end, node-to-page click-through, summary exports.

### EXP-02 · Business Transformation Simulator

**Problem · value · originality.** Transformation choices – manual versus automation, disconnected versus integrated, traditional reporting versus BI – are argued abstractly, often with borrowed numbers. The simulator compares scenarios with explicit assumptions and shows which assumption drives the outcome. *Originality:* Moderate – calculators are common; the assumption-first, clearly simulated, no-customer-results design is the differentiator. Confidence is low.
**Journey · interaction.** Choose a scenario → read what the model does and does not claim → adjust assumptions → compare two configurations → read sensitivity → review disclaimers → discuss with a person. Sliders have numeric inputs, reset and keyboard support; defaults are visible, never hidden.
**Visual · 3D · feasibility.** Before/after split and diverging bars, not a fake dashboard; every chart has a table equivalent. No 3D – a canvas would reduce clarity. Feasibility is high with a deterministic TypeScript model and published formulas.
**AI · performance · privacy.** AI may explain assumptions in plain language but never invents numbers beyond the model. Performance is light. No personal or financial data is required; entered figures stay client-side by default.
**Complexity · phase · dependencies · success signals.** Medium · Phase 3 · engineer-reviewed methodology note, content owner, disclaimers, bilingual copy · comparison completion, comprehension check, consultation click-through. Full specification: [Business Transformation Simulator](business-transformation-simulator.md).

### EXP-03 · Engineering Capability Universe

**Problem · value · originality.** A service list hides how disciplines connect and what depth exists behind a capability. A spatial overview helps a visitor find the relevant division and understand relationships. *Originality:* Moderate – capability maps and 3D graphs exist; the BEYO.ND taxonomy, honest depth and accessible mirror are the differentiators. Confidence is low.
**Journey · interaction.** Enter from `/ecosystem/` → explore division clusters → filter by industry → open a capability panel → jump to the page → contact. Orbit, zoom, search, filter, keyboard traversal, Enter to open and Escape to leave; the exit and DOM map are always visible.
**Visual · 3D · feasibility.** Division clusters as lattices with capability nodes and faint industry filaments; depth by scale, not colour alone. The `capability-universe` scene uses LOD, instancing, a label budget and low–ultra quality tiers. Feasibility is high for the map, medium for 3D at scale.
**AI · performance · privacy.** AI may explain a capability from approved content. Performance needs capped nodes, lazy loading and quality tiers. No personal data is collected.
**Complexity · phase · dependencies · success signals.** Medium-high · Phase 2 · division taxonomy, CMS relations, 3D pipeline, HTML mirror · capability coverage in sessions, path to enquiry, no rise in lost sessions. Full specification: [Engineering Capability Universe](engineering-capability-universe.md).

## 6. Additional concepts

### EXP-04 · Dimension Dial

**Problem · value · originality.** Spatial interfaces disorient visitors, who lose their place and exit. A labelled instrument shows where you are and previews where a move will take you before you commit. *Originality:* Moderate-high as an instrument metaphor; rotary navigation exists in games and data tools, so only the transparent, accessible "where am I" framing is distinctive. Confidence is low.
**Journey · interaction · visual · 3D.** Open in the Universe → see the current position → rotate a preview → commit or cancel → return. Drag or arrow keys, labelled segments, announced value, reset. An aperture ring with a preview ghost and restrained motion; a HUD overlay rather than a scene, with the DOM control as source of truth.
**Feasibility · AI · performance · privacy.** Medium – it must not become a second navigation system. No AI. Light if DOM/SVG, avoiding per-frame React state. Position within the site is not personal data and is not remembered across sessions.
**Complexity · phase · dependencies · success signals.** Medium · Phase 3 · spatial navigation specification, accessibility testing, Universe scene · fewer unintended exits and visitors reporting that they know where they are.

### EXP-05 · Architecture X-Ray

**Problem · value · originality.** Architecture diagrams are dense single pictures. Peeling a conceptual architecture layer by layer connects each layer to its responsibility and limits. *Originality:* Moderate – exploded diagrams are common in engineering communication; the guided, honest conceptual framing is the contribution. Confidence is low.
**Journey · interaction · visual · 3D.** Choose a reference architecture → explode → select a layer → read responsibility, data, failure modes and limits → see the related capability. Explode slider, layer list, keyboard selection and an accordion fallback. Translucent shells with one focused layer and persistent labels; 3D is an enhancement only.
**Feasibility · AI · performance · privacy.** High. AI may explain a layer in plain language grounded in the text and must never call it validated. Modest performance, simple geometry, no personal data.
**Complexity · phase · dependencies · success signals.** Medium · Phase 3 · reference architecture content, public ADR summaries · layer comprehension, time on page, follow-up questions.

### EXP-06 · Constraint Compass

**Problem · value · originality.** Owners describe symptoms; the underlying constraint – people, process, technology, data, budget or compliance – is unclear. A short diagnostic produces a constraint profile and better questions. *Originality:* Moderate-high – questionnaires exist, but a compass that shows uncertainty and refuses to over-score could differentiate. Confidence is low.
**Journey · interaction · visual · 3D.** Start → 8–12 questions → review answers → see the profile → read what it does not mean → discuss. Chips plus optional free text, back, progress, no forced email. A compass rose with textual equivalents; no 3D.
**Feasibility · AI · performance · privacy.** High. AI may turn free text into hypotheses, labelled preliminary; scoring stays deterministic and rule-based. Light. No personal data required, and free text is consented before AI processing.
**Complexity · phase · dependencies · success signals.** Low-medium · Phase 4 · question bank, scoring rules, engineer review, disclaimers · completion rate and handoff quality.

### EXP-07 · Integration Gravity Map

**Problem · value · originality.** Integration is invisible until something breaks; teams then discover coupling under pressure. Seeing which systems pull on which data, and where single points of dependency sit, builds intuition early. *Originality:* Moderate-high – integration maps exist, so the gravity metaphor and business-readable framing need verification. Confidence is low.
**Journey · interaction · visual · 3D.** Pick an example stack (CRM, ERP, commerce, logistics) → see wells and orbits → select a system → inspect dependencies → read failure narratives. Filter by system type, focus, keyboard and a list view. Gravity wells with orbit strength by width and label; 3D is optional and a 2D force layout may communicate better – decide after a prototype.
**Feasibility · AI · performance · privacy.** Medium. AI explains a dependency in grounded language. Layout is precomputed. No personal data.
**Complexity · phase · dependencies · success signals.** Medium · Phase 4 · integration taxonomy, example-stack content · understanding of coupling and integration enquiries.

### EXP-08 · Legacy Time Machine

**Problem · value · originality.** Modernisation is hard to picture: stakeholders see a current mess and a vague future. Moving through eras shows why each layer accumulated and what staged change could alter. *Originality:* Moderate – before/after comparisons are common; a temporal, honest narrative with trade-offs may differentiate. Confidence is low.
**Journey · interaction · visual · 3D.** Choose an era → inspect stack layers → read drivers and pain → compare a target option → read sequencing caveats. Timeline scrubber, layer list, keyboard and text alternative. Geological strata; the target is one option, not a promise. No 3D, or light only.
**Feasibility · AI · performance · privacy.** High. AI summarises trade-offs and never invents client history. Light. No personal data.
**Complexity · phase · dependencies · success signals.** Medium · Phase 4 · engineering content, modernisation methodology · comprehension of sequencing and consultation requests.

### EXP-09 · Security Exposure Mirror

**Problem · value · originality.** Security messaging veers between fear marketing and impenetrable jargon. A calm, guided view of typical exposure areas and the control families that narrow them informs without alarming. *Originality:* High in tone, but the topic is crowded; the differentiator is restraint and honesty, not novelty. Confidence is low.
**Journey · interaction · visual · 3D.** Choose a scenario → see exposure areas → toggle control families → see what narrows → read limits → talk to an engineer. Toggles, scenario cards, keyboard; no scan and no place to enter secrets. A mirror surface that clears as controls are understood, with no red alarms; no 3D.
**Feasibility · AI · performance · privacy.** Medium, because of review burden. AI explains concepts only and must refuse audit or assurance claims. Light. No data collected, with an explicit warning never to paste credentials.
**Complexity · phase · dependencies · success signals.** Medium · Phase 4 · security lead review, legal disclaimers · informed enquiries and zero misuse as an audit tool.

### EXP-10 · Sinhala Type Lab

**Problem · value · originality.** Sinhala web typography is often an afterthought, harming readability and bilingual parity. Comparing Sinhala/Latin pairings, sizes and leading on accessible specimens improves the whole site. *Originality:* Moderate-high in focus – type testers exist, but a bilingual pairing lab for this context is less common. Confidence is low.
**Journey · interaction · visual · 3D.** Pick a pairing → adjust size and leading → see a specimen → read guidance → copy tokens. Controls with numeric inputs, reset, side-by-side and keyboard support. A quiet typographic specimen; no 3D.
**Feasibility · AI · performance · privacy.** High, with font licensing as the main risk. No AI. Subsetted, lazy-loaded fonts. No personal data.
**Complexity · phase · dependencies · success signals.** Low-medium · Phase 3 · licensed Sinhala fonts `[RESEARCH REQUIRED]`, native Sinhala review · guidance adopted into the design system.

### EXP-11 · Research Constellation

**Problem · value · originality.** Research and publications are hard to scan and relate. A topic graph shows clusters, connections and reading paths. *Originality:* Moderate – topic graphs are common, and honesty about sparse research at launch matters. Confidence is low.
**Journey · interaction · visual · 3D.** Explore stars → filter topic → open a publication card → read → follow related links. Zoom, search, filter and a keyboard list equivalent. Labelled clusters with no fake density; 3D is optional and the list is complete.
**Feasibility · AI · performance · privacy.** Medium. AI summarises a publication with citations and never invents findings. Precomputed layout. No personal data.
**Complexity · phase · dependencies · success signals.** Medium · Phase 5 · publication content model, CMS · publication reads and return visits.

### EXP-12 · Decision Theatre

**Problem · value · originality.** Decisions are argued from preference while criteria and uncertainty stay hidden. Comparing options against explicit criteria and weights prepares a better human conversation. *Originality:* Moderate-high – comparison matrices are common; the theatrical framing plus explicit uncertainty could differ. Confidence is low.
**Journey · interaction · visual · 3D.** Choose a decision template → set criteria and weights → add options → compare → read sensitivity → export. Weight sliders, option cards, a "why this ranks" explanation and reset. A stage with spotlit options, with the table always available; no 3D.
**Feasibility · AI · performance · privacy.** High. AI may draft options or arguments, clearly labelled; ranking stays deterministic and explainable. Light. No sensitive decision data required, session-only by default.
**Complexity · phase · dependencies · success signals.** Medium · Phase 4 · decision templates, methodology note · use before consultations and better-prepared briefs.

### EXP-13 · Signal Garden

**Problem · value · originality.** Data and research signals are abstract and forgettable. A calm generative garden encodes published signals and invites inspection. *Originality:* Moderate-high in execution – generative gardens exist, so the honest differentiator is data-source discipline. Confidence is low.
**Journey · interaction · visual · 3D.** Enter → adjust season or theme → inspect a plant → see its source and meaning. Pointer and keyboard exploration, legend, an "explain this" panel and pause animation. Procedural flora in the brand's light language; WebGL2 optional, with the DOM legend and entries complete.
**Feasibility · AI · performance · privacy.** Medium-high with strict frame and asset budgets. No AI required. High performance risk, so tiers are mandatory. Aggregate published data only; no visitor data.
**Complexity · phase · dependencies · success signals.** High · Phase 5 · a published data set, 3D pipeline, performance review · dwell and comprehension without regressions.

### EXP-14 · Product Pulse

**Problem · value · originality.** Product claims are static and often overstate what exists. Short, labelled demonstrations show what exists, with lifecycle status and limits. *Originality:* Moderate – product demos are common; the honesty layer is the differentiator. Confidence is low.
**Journey · interaction · visual · 3D.** Choose a product → step through a demo → read status → ask a question → discuss. Step controls, pause, captions and transcript. Product UI frames with annotations and no fake dashboards; no 3D.
**Feasibility · AI · performance · privacy.** Medium, because it depends on real products existing. AI Q&A is limited to approved facts. Lazy embeds and captioned video. No real customer data in demos.
**Complexity · phase · dependencies · success signals.** Medium · Phase 5 · shipped products and owner-approved demos · qualified product enquiries.

### EXP-15 · Memory Walk

**Problem · value · originality.** Long exploratory sessions lose the thread. A short recap of explored nodes, generated from the session and fully controlled by the visitor, restores it. *Originality:* Moderate-high if restrained – session summaries exist; a Character-guided recap is distinctive but risks feeling intrusive. Confidence is low.
**Journey · interaction · visual · 3D.** Trigger after a set number of nodes or on exit → recap cards → revisit or dismiss → clear. Skip, clear, never modal-blocking, keyboard operable, no persistence without consent. A path through visited nodes with an optional Character stage; DOM cards are complete.
**Feasibility · AI · performance · privacy.** Medium, with careful memory rules. AI summarises the session only and builds no personal profile. Light. Session-only by default, no cross-site memory, clear control.
**Complexity · phase · dependencies · success signals.** Medium · Phase 5 · Character, memory/retention decision, analytics · revisits and an acceptable dismiss rate.

## 7. What moves a concept forward

A concept advances only when: its content exists or is approved; a dated
originality note exists; accessibility and privacy gates pass at concept level; a
scorecard is recorded; and the owner approves a prototype in the
[roadmap](experience-roadmap.md). At the time of writing none has done so.

## 8. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Fifteen concepts, none finished | Credibility and cost | Roadmap gates; prototype only what is sequenced |
| Originality asserted without research | Reputational | Dated desk research; uncertainty stated |
| 3D expected for every experience | Performance | 3D only where it communicates better |
| AI creeping into experiences where it adds nothing | Cost and risk | AI must be justified per concept |
| Content dependency underestimated | Empty experiences | Content readiness is an entry gate |

## 9. Acceptance criteria

- [ ] Every concept records all required fields (verified against REQ-EXP-003).
- [ ] The three core experiences have dedicated specifications.
- [ ] At least ten additional concepts are documented.
- [ ] Every originality statement carries uncertainty and none claims novelty as fact.
- [ ] No concept presents a simulated or generated output as a customer result.
- [ ] The roadmap assigns a phase or an explicit hold to every concept.

## Related documentation

- [Innovation strategy](innovation-strategy.md)
- [Originality research](originality-research.md)
- [Experience roadmap](experience-roadmap.md)
- [Systems Thinking](systems-thinking.md) · [Business Transformation Simulator](business-transformation-simulator.md) · [Engineering Capability Universe](engineering-capability-universe.md)
- [AI strategy](../10-ai-ecosystem/ai-strategy.md)
- [3D vision](../07-three-dimensional-experience/3d-vision.md)
- [Interactive Ecosystem page specification](../04-information-architecture/page-specifications/interactive-ecosystem.md)
