# Interactive Ecosystem Page Specification

**Status:** Proposed
**Owner:** Experience design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, 3D engineering, front-end, content, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-3D-001, REQ-3D-003, REQ-3D-004, REQ-3D-005, REQ-3D-006, REQ-3D-007, REQ-EXP-001

---

## 1. Purpose

Defines `/ecosystem/` (PG-012), the page where the BEYO.ND engineering ecosystem can be explored as a connected system. It is the flagship demonstration of "beyond dimensions": the 3D Universe is one way to see the structure, and the HTML map is an equal way to understand it.

## 2. Scope

Covers the page, its modes, entry points, HTML fallback, accessibility, SEO and analytics. Scene art direction, rendering architecture and asset budgets belong to the 3D experience documentation; Character behaviour belongs to the digital character documentation but its presence here is specified below.

## 3. Page identity

| Field | Value |
| --- | --- |
| Page ID | PG-012 |
| URLs | `/ecosystem/` (EN) · `/si/ecosystem/` (SI) |
| Type / mode | Interactive experience · Standard default, Immersive opt-in, Guided variant |
| Priority / phase | Should · Phase 2 |
| Indexability / control | Index · Hybrid (code-controlled scene, CMS-controlled content) |

## 4. Purpose

Let a technical evaluator or business visitor see how divisions, capabilities and industries connect, and reach any node's page in one or two steps.

## 5. Target audience

Technical evaluators · business decision-makers who think visually · researchers · partners · visitors who entered the Universe from Home or Engineering.

## 6. User intent

"How do these disciplines fit together?" · "What applies to my industry?" ·
"Where is the thing I saw in the menu?" · "Can I explore this without getting stuck?"

## 7. Main message

The ecosystem is a system, not a service list: each node is a discipline, a capability or an industry, and the links show how BEYO.ND combines them.

## 8. Content hierarchy

| Priority | Content | Note |
| --- | --- | --- |
| P0 | H1, one-paragraph explanation, "Start with the HTML map" | No intro gate |
| P0 | HTML node map (divisions, capabilities, industries) | Complete information |
| P0 | Visible mode switch and exit | Always reachable |
| P1 | 3D Universe (opt-in) | Enhancement only |
| P1 | Node detail panel | Same fields as the DOM list |
| P1 | Guided tour (short, skippable) | Optional |
| P2 | Character guide (optional) | Text-first |
| P2 | Related research, products, insights | If published |
| P1 | CTA | Human conversation |

## 9. Page sections

| # | Section | Content | Control |
| --- | --- | --- | --- |
| 1 | Hero | H1, explanation, "Explore the map" and "Enter 3D" (if available) | CMS |
| 2 | Mode bar | Standard / Guided / Immersive, quality hint, exit | Code |
| 3 | HTML map | Grouped nodes with counts and relationship lists | Code + CMS |
| 4 | 3D canvas region | Lazy, opt-in, poster first | Code |
| 5 | Node panel | Title, summary, related nodes, link to page | Code + CMS |
| 6 | Guided tour | 5–7 stops, next/back/skip, transcript | Code + CMS |
| 7 | Character guide | Optional "Ask ORIN to explain this node" | Code + CMS |
| 8 | Related content | Research, products, insights | CMS |
| 9 | CTA band | Contact | CMS |

## 10. Navigation

Breadcrumb Home / Ecosystem. The page is reachable from Home, Engineering and the Intelligence mega-menu. Nodes link to division, industry, product and research pages. A "back to HTML map" control is always present in immersive mode. Deep links use a readable hash (`#node=cybersecurity`) that works without 3D and opens the node panel.

## 11. Interactions

- Mode switch preserves the selected node and scroll position.
- 3D controls: drag/orbit, pinch/scroll zoom, arrow keys, Enter to select, Escape to exit, `R` reset, `?` help. The canvas is one tab stop.
- Node selection updates a DOM live region with the node name and description.
- Guided tour can be paused, skipped and exited; progress is text ("Step 2 of 6").
- Character opens only on request, is muted by default, and offers text.
- No interaction requires hovering.

## 12. 3D experiences

**Primary immersive experience, Phase 2.** The scene visualises divisions, capabilities and industries as a navigable graph. Requirements: WebGL2 baseline with WebGPU progressive enhancement; quality tiers low–ultra; the no-3D fallback shows a static labelled poster and the HTML map; click-to-load only, never on page load; an honest asset size/time hint; progressive loading with a cancellable state; reduced motion gives a still scene with the same nodes; every node and relationship exists in the DOM; the canvas has an accessible name, description and instructions; exit is always visible. Performance budget is owned by the 3D documentation and enforced in CI.

## 13. Character interactions

**Optional, Phase 3.** ORIN may guide the tour or explain a selected node in English or Sinhala. It is text-first, paused and muted by default, discloses that it is a digital being and AI assistant, never blocks the canvas, keeps a transcript, and can be closed with Escape. It never sees or stores a node selection beyond the session without consent. A no-Character path is complete.

## 14. Calls to action

"Explore the HTML map" (default) · "Enter 3D" (opt-in) · "Take the guided tour" ·
"Discuss this capability" → `/contact/` (primary) · "Read related research".

## 15. Responsive behaviour

`xs`–`sm`: HTML map first; 3D button present but honest about cost; no auto-load; node panel becomes a bottom sheet with focus management. `md`: two-column map. `lg`+: split view with canvas and side panel. Quality tiers adapt; `prefers-reduced-motion`, save-data and low memory force T0. Sinhala typography and 320 px support apply.

## 16. Accessibility

The DOM map is the source of truth and comes first in reading order. The canvas is `aria-hidden` for assistive technology when the DOM equivalent is available, or has a full description if exposed. Focus never enters the canvas unintentionally. Node changes are announced. The mode switch is a labelled group. The guided tour has transcripts. Colour is not the only way to distinguish node types. 200% zoom and keyboard-only completion are tested.

## 17. SEO

| Item | Specification |
| --- | --- |
| Title pattern | `Interactive Engineering Ecosystem \| BEYO.ND` |
| Meta description | 140–160 characters: what can be explored and that an HTML version exists |
| Schema | `WebPage` + `BreadcrumbList`; no `SoftwareApplication` claim |
| Canonical / hreflang | Self-canonical; `en`, `si`, `x-default` |
| Notes | All node content is server-rendered HTML; the canvas adds no unique text; deep-link hashes are not separate canonical pages |

## 18. Analytics events

`page_view` · `mode_switch` {from, to} · `universe_enter` {entry_point, quality_tier} ·
`universe_exit` {duration_bucket, exit_method} · `node_select` {node, node_type, input_method, mode} ·
`guided_tour_start` / `guided_tour_step` {step} / `guided_tour_complete` ·
`character_open` {entry_point} · `character_explain` {node} · `cta_click` {cta_id, location} ·
`language_switch` · `webgl_fallback` {reason}.

No node selection is linked to an identity.

## 19. Dependencies

Universe scene and graph data from CMS relations · 3D asset pipeline and budgets ·
HTML map component · Character implementation · deep-link scheme · Sinhala translation ·
analytics taxonomy · accessibility testing with assistive technology.

## 20. Acceptance criteria

- [ ] The page is fully understandable with no WebGL and no JS beyond links.
- [ ] 3D loads only after an explicit action and can be exited in one action.
- [ ] Every node and relationship in 3D exists in the DOM.
- [ ] Reduced-motion users get a still scene with equal navigation.
- [ ] Mode switch preserves the selected node and language.
- [ ] The guided tour is skippable and transcribed.
- [ ] ORIN is optional, muted, dismissible and never auto-opens.
- [ ] Performance budget passes on mid-tier mobile when 3D is loaded.

## Open questions

- What is the final node vocabulary and maximum node count for Phase 2?
- Should the ecosystem include products and research as nodes, or only divisions, capabilities and industries? Recommended: divisions, capabilities, industries first.
- Is the guided tour authored or generated? Authored with review is recommended.
- What is the acceptable 3D bundle size on a 3G connection? `[RESEARCH REQUIRED: 3D performance on target devices]`

## Related documentation

- [Navigation system](../navigation-system.md) · [Sitemap](../sitemap.md)
- [Engineering pages](engineering.md) · [Industries pages](industries.md) · [Research & Development](research-and-development.md)
- [UX strategy](../../05-user-experience/ux-strategy.md) · [Interaction design](../../05-user-experience/interaction-design.md)
- [Responsive behaviour](../../05-user-experience/responsive-behaviour.md) · [Accessibility experience](../../05-user-experience/accessibility-experience.md)
