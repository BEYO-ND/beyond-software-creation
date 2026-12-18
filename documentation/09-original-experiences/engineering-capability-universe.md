# Engineering Capability Universe

**Status:** Proposed
**Owner:** Experience design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, 3D engineering, front-end, content, accessibility and QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-EXP-001, REQ-3D-003, REQ-3D-004, REQ-3D-005, REQ-3D-006, REQ-3D-007, REQ-A11Y-003

---

## 1. Purpose

Specifies the spatial map of BEYO.ND Engineering Divisions and Capabilities: how
it is laid out, navigated and read; how relationships are shown; how detail is
revealed; how the accessible mirror works; and which performance tiers apply.

## 2. Scope

**In scope:** the content model, spatial layout, navigation, LOD, content panels,
DOM mirror, performance tiers and responsive behaviour for the
`capability-universe` scene.

**Out of scope:** final 3D art and asset budgets
([asset pipeline](../07-three-dimensional-experience/asset-pipeline.md)),
industry page content, CMS administration, and the Systems Thinking experience
([systems thinking](systems-thinking.md)). No implementation exists.

## 3. Relationship to the ecosystem page

The Universe is the primary immersive view of `/ecosystem/` (PG-012). It shows
three node types: **Engineering Division**, **Capability** and **Industry**. The
HTML node map is always present and complete; the canvas is an opt-in enhancement.
Deep links use a readable hash such as `#node=cybersecurity`.

## 4. Content model

| Type | Fields | Source |
| --- | --- | --- |
| Engineering Division | `id`, name, one-line purpose, summary, capability IDs, industry links | CMS |
| Capability | `id`, name, division, summary, problems addressed, related capabilities, industry IDs, page URL | CMS |
| Industry | `id`, name, summary, division and capability links | CMS |
| Relationship | `id`, source, target, type (`belongs-to`, `relates-to`, `applies-to`), label | CMS relations |
| Panel content | Title, summary, relationship list, link, last reviewed | CMS |

Only published content appears. A node without a page is not rendered; the
Universe never invents a capability to balance the visual.

## 5. Spatial layout

- Divisions form a ring or shallow shell of **clusters**.
- Capabilities sit inside their division cluster, sized by content depth, not by
  an invented importance score.
- Industries orbit as a faint outer field, connected where they apply.
- Distance encodes relationship grouping, never quality or rank.
- The layout is deterministic for a given content version so deep links and
  screenshots stay meaningful.
- Empty space is intentional and keeps labels readable.

## 6. Visual encoding

| Meaning | Encoding | Redundancy |
| --- | --- | --- |
| Node type | Shape and label prefix | Icon plus text, never colour alone |
| Division membership | Cluster grouping and shared hull | Label in panel |
| Selected node | Outline, scale and focus ring | Announced in the live region |
| Related node | Connecting line with label on focus | Relationship list in the panel |
| Depth | Scale and opacity only within limits | Breadcrumb and list order |
| Industry | Small satellite nodes | Filter list |

Materials and lighting follow the Structured Light language in the
[visual language](../02-brand-identity/visual-language.md); the palette remains
provisional until the official logo is supplied.

## 7. Navigation and interaction

| Input | Action |
| --- | --- |
| Drag / pinch | Orbit and zoom |
| Arrow keys | Move focus between nodes within a cluster |
| Enter / Space | Open the node panel |
| Escape | Close panel, then exit immersive mode |
| `R` | Reset the camera to the overview |
| `?` | Show the keyboard and interaction help |
| Search | Jump to a node by name |
| Filters | Division, industry, content availability |
| Breadcrumb | Universe → Division → Capability |

The canvas is one tab stop with an accessible name, description and instructions.
No interaction requires hovering. A visible "Back to HTML map" control is always
available, and mode changes preserve the selected node and language.

## 8. Levels of detail

Two LOD systems operate together:

**Semantic LOD** – what is shown as the camera distance changes:

| Level | Shown | Panel |
| --- | --- | --- |
| L0 | Division clusters and counts | Overview |
| L1 | Division labels and major capabilities | Division summary |
| L2 | Capability labels | Capability summary |
| L3 | Selected node and immediate relations | Full panel |

**Geometric LOD** – how it is drawn: instanced points for distant nodes,
simplified meshes at mid distance, full materials only for the focused node and
its neighbours. Labels are DOM overlays where possible for crisp typography and
screen-reader access.

## 9. Content panels

The panel is the same component in DOM and immersive mode. It contains the title,
type, summary, relationship list with links, the page link, a "Discuss this
capability" CTA, and a last-reviewed note. Panels never cover the exit control.
On mobile they become a bottom sheet with managed focus. The panel is the only
place where full text lives; the scene never encodes essential information in
geometry alone.

## 10. Accessibility mirror

- A nested, heading-structured list: divisions, then capabilities, then
  industries, with relationship lists.
- The DOM map precedes the canvas in reading order.
- The canvas is `aria-hidden` when the mirror is present; otherwise it carries a
  complete description.
- Selection changes are announced (`aria-live="polite"`).
- Filters and the mode switch are labelled groups with text state.
- Deep links open the corresponding panel without needing 3D.
- Reduced motion users get a still scene with equal navigation.
- Keyboard-only completion and 200% zoom are tested.

## 11. Performance tiers

| Tier | Conditions | Experience |
| --- | --- | --- |
| Fallback (no 3D) | No WebGL, save-data, very low memory, reduced motion | Labelled poster and DOM map |
| `low` | Low-end mobile | Simplified layout, limited effects, low DPR |
| `medium` | Mid-tier mobile and laptop | Standard nodes, adaptive DPR |
| `high` | Capable desktop | Full materials and effects |
| `ultra` | High-end desktop with measured headroom | Full materials and effects within the ultra budget |

Tier selection considers WebGL2 support, device memory, save-data, reduced
motion and measured FPS. The canvas is click-to-load with an honest size hint.
Node count is capped and the graph is filtered before rendering. Budgets are owned
by the [performance strategy](../07-three-dimensional-experience/performance-strategy.md).

## 12. Responsive behaviour

- `xs`–`sm`: HTML map first; the 3D action is present but honest about cost; the
  panel is a bottom sheet.
- `md`: two-column map and panel.
- `lg`+: split view with the canvas and a side panel.
- Sinhala typography and 320 px support apply at every size.

## 13. Content truth and governance

- Every node maps to a published CMS page; no orphan nodes.
- Copy is reviewed by the owning division lead
  (`[OWNER INPUT REQUIRED: division leads]`).
- Capabilities describe documented abilities, never client results or
  certifications.
- Relationships are curated, not inferred by a model.
- A quarterly content review keeps the graph aligned with the site.

## 14. Analytics

Aggregate, identity-free events: `universe_enter`, `universe_exit`,
`mode_switch`, `node_select` (node, type, input method, mode), `filter_apply`,
`search_query` (category only), `cta_click`, `webgl_fallback` (reason). Node
selections are never linked to an identity or stored with a visitor profile.

## 15. Dependencies

Division and capability taxonomy · CMS relations · 3D asset pipeline and quality
manager · HTML map component · deep-link scheme · Sinhala translation ·
accessibility testing · analytics taxonomy.

## 16. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Graph grows beyond the performance budget | Slow or unusable 3D | Node cap, filtering, instancing |
| Labels unreadable in 3D | Comprehension loss | DOM overlay labels, LOD, list mirror |
| Content gaps create a lopsided map | Misleading impression | Only published nodes; counts shown honestly |
| 3D becomes the only rich view | Exclusion | Equal DOM map with the same relationships |
| Taxonomy changes churn the scene | Maintenance | Deterministic layout from content version |

## 17. Acceptance criteria

- [ ] Every node and relationship in 3D exists in the DOM map.
- [ ] The page is fully understandable with no WebGL and no JavaScript beyond links.
- [ ] 3D loads only on explicit action and can be exited in one action.
- [ ] Reduced-motion users get a still scene with equal navigation.
- [ ] Deep links open the correct panel without 3D.
- [ ] No unpublished, invented or client-derived node appears.
- [ ] The mid-tier mobile performance budget passes with 3D loaded.

## Related documentation

- [Systems Thinking](systems-thinking.md)
- [Experience catalogue](experience-catalogue.md)
- [3D vision](../07-three-dimensional-experience/3d-vision.md)
- [Spatial navigation](../07-three-dimensional-experience/spatial-navigation.md)
- [Accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md)
- [Interactive Ecosystem page specification](../04-information-architecture/page-specifications/interactive-ecosystem.md)
