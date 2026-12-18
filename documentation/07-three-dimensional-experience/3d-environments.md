# 3D Environments

**Status:** Proposed
**Owner:** 3D Experience Lead (role) · Art direction
**Audience:** 3D artists, designers, scene engineers, content editors
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-003, REQ-3D-006, REQ-EXP-001, REQ-UX-001

---

## 1. Purpose

Specifies the six environments of the BEYO.ND Universe: what each one is for,
what it contains, how a Visitor interacts with it, and what its fallback shows.
The shared art direction comes from [visual language](../02-brand-identity/visual-language.md);
the runtime architecture from [3D universe architecture](3d-universe-architecture.md).

## 2. Scope

Six scenes are in scope: Entry/Hub, Capability Universe, Systems Thinking,
Research Lab, Product Gallery and Character Stage. The Character's own visual
design is specified in the [character design specification](../08-digital-character/character-design-specification.md).

## 3. Shared Environment Rules

- Palette: void background, luminous cyan/teal accents, violet undertone
  (provisional, pending the official logo).
- Lighting: ambient plus at most two dynamic lights.
- Composition: one focal structure per view, generous negative space.
- Scale: abstract and diagrammatic, not a physical building.
- Content: every labelled object corresponds to a CMS record or approved
  static copy; no invented entities.
- Fallback: poster plus a text list of the scene's nodes with links.
- No scene contains weapons, fake client logos, fake dashboards or human
  figures.

## 4. Scene Summary

| Scene | Feeling | Content source | Default tier ceiling |
| --- | --- | --- | --- |
| Entry / Hub | Arrival, calm orientation | Static config | `high` |
| Capability Universe | Depth, connection | Capabilities | `ultra` |
| Systems Thinking | Clarity, causality | Experience config | `high` |
| Research Lab | Curiosity, honesty | Research records | `high` |
| Product Gallery | Craft, restraint | Products, projects | `high` |
| Character Stage | Presence, warmth | Character + AI config | `medium` |

"Tier ceiling" means the scene may run lower but never requests more than this
by default; `ultra` remains available on capable devices.

## 5. Entry / Hub

**Question answered:** "Where am I, and what can I explore?"

Composition:

- A dark chamber with a central floating lattice node.
- Five aperture portals arranged asymmetrically around it, labelled in DOM
  chrome: Capabilities, Systems, Research, Products, Character.
- A faint floor grid suggesting dimension without simulating a building.
- Ambient particle drift, low density.

Interaction: orbit, focus a portal, select to preview, confirm to travel.
The Character is not present unless the Visitor enters the Character Stage.

Fallback: a labelled list of the five destinations with one-line descriptions.

## 6. Capability Universe

**Question answered:** "What does BEYO.ND actually do, and how does it fit
together?"

Composition:

- Engineering Divisions appear as luminous clusters.
- Capabilities are nodes with connecting filaments showing relationships.
- A central axis anchors orientation; clusters expand gently with depth.
- Node labels appear on focus only; no floating text soup.

Interaction: zoom from division to node, focus for a DOM detail panel, follow a
relation to another node. Filter controls live in DOM chrome.

Content rules: only documented capabilities appear; no client names,
certifications or statistics. Relationship edges are editorial and reviewed.

Fallback: a semantic nested list of divisions and capabilities with links.

## 7. Systems Thinking

**Question answered:** "How does BEYO.ND think about a complex system?"

Composition:

- A small, legible system diagram: nodes (for example, Data, Workflow,
  Automation, Interface, Governance) connected by directional flows.
- One illustrative scenario with adjustable levers, clearly labelled
  **simulation**.
- Visual response: flow intensity and node load change as levers move.

Interaction: select a node, move a lever, reset. No scoring and no claims of
real client outcomes. Assumption text is always visible in the DOM panel.

Fallback: the diagram as an accessible table plus lever descriptions.

## 8. Research Lab

**Question answered:** "What is BEYO.ND exploring, and how mature is it?"

Composition:

- A quiet laboratory-like field of suspended specimens: each research item is
  an abstract object on a plinth of light.
- Maturity badges are DOM labels: `Concept`, `Research`, `Prototype`,
  `In Development`, `Released`.
- Experimental atmospheres are dimmer; nothing looks "finished" by default.

Interaction: focus a specimen, read the DOM panel, open the research page.
No results are implied where none exist.

Fallback: grouped list by maturity status with summaries.

## 9. Product Gallery

**Question answered:** "What has BEYO.ND built or is building?"

Composition:

- A restrained gallery of plinths, each carrying an abstract artefact derived
  from the product's category, never a fake screenshot.
- Status and category in DOM labels.
- Empty or concept-only states are shown honestly ("Concept").
- No fabricated screenshots, logos or testimonials.

Interaction: focus, preview, open the HTML listing or detail page.
Confidential items are either absent or explicitly marked confidential.

Fallback: the product/project listing with the same statuses.

## 10. Character Stage

**Question answered:** "Can I meet ORIN, and on what terms?"

Composition:

- A sparse stage: one soft ground plane, a warm central light, ORIN as the
  single figure.
- No scenery competes with the Character.
- A DOM consent panel precedes any activation.

Interaction: explicit Start; text mode by default on constrained devices;
voice only after microphone consent. Controls: pause, mute, disable animation,
close, language switch, transcript. ORIN never auto-starts.

Fallback: a static ORIN poster plus a fully functional text panel.

## 11. Procedural and Static Content

- Node layouts are seeded from content IDs, so a scene is stable across visits.
- Decorative fields (stars, filaments) are procedural but non-semantic.
- All semantic objects are authored and reviewed, never generated at runtime.
- Scene configuration is versioned JSON reviewed like code.

## 12. Scene Budgets

| Scene | Draw calls (`medium`) | Triangles (`medium`) | Texture memory (`medium`) |
| --- | --- | --- | --- |
| Hub | ≤ 60 | ≤ 180k | ≤ 64 MB |
| Capability Universe | ≤ 100 | ≤ 350k | ≤ 128 MB |
| Systems Thinking | ≤ 70 | ≤ 200k | ≤ 64 MB |
| Research Lab | ≤ 80 | ≤ 250k | ≤ 96 MB |
| Product Gallery | ≤ 80 | ≤ 250k | ≤ 96 MB |
| Character Stage | ≤ 50 | ≤ 160k | ≤ 64 MB |

Tier multipliers and degradation rules are in
[performance strategy](performance-strategy.md).

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Content stored twice (3D and HTML) | Drift | Single CMS source, generated scene config |
| Nodes become unreadable clutter | Confusion | Focus labels only, density caps |
| Simulation mistaken for results | Trust damage | Persistent "simulation" labels and assumptions |
| Character stage feels pushy | Abandonment | Opt-in, closable, text-first |

## 14. Acceptance Criteria

- [ ] Each scene has a stated question, composition, interaction and fallback.
- [ ] Every semantic object maps to a CMS record or approved static copy.
- [ ] No scene shows invented products, clients or outcomes.
- [ ] Simulation content is labelled and explains assumptions.
- [ ] Scene budgets are within the documented envelopes.
- [ ] Character Stage requires explicit activation.

## Related documentation

- [3D vision](3d-vision.md)
- [3D universe architecture](3d-universe-architecture.md)
- [Spatial navigation](spatial-navigation.md)
- [Interaction specifications](interaction-specifications.md)
- [Rendering strategy](rendering-strategy.md)
- [Accessibility fallbacks](accessibility-fallbacks.md)
- [Character stage: character concept](../08-digital-character/character-concept.md)
- [Visual language](../02-brand-identity/visual-language.md)
