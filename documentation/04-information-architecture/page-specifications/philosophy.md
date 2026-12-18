# Philosophy Page Specification

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-002, REQ-BRD-003, REQ-BUS-002, REQ-EXP-004, REQ-A11Y-002

---

## 1. Purpose

Defines `/philosophy/`, the page that makes "BEYOND DIMENSIONS" concrete: why
BEYO.ND crosses disciplines, how problems are framed, and what a visitor should
expect at the end of an exploration. It is the argument behind the rest of the
site.

## 2. Scope

Covers content, structure, interactions, the optional dimensional visual, SEO,
analytics and acceptance for English and Sinhala. The brand expression itself
belongs to [brand philosophy](../../02-brand-identity/brand-philosophy.md); this
page turns it into a web page.

## 3. Page identity

| Field | Value |
| --- | --- |
| Page ID | PG-002 |
| URLs | `/philosophy/` (EN) · `/si/philosophy/` (SI) |
| Type / mode | Static editorial · Standard |
| Priority / phase | Must · Phase 1 |
| Indexability / control | Index · Hybrid |

## 4. Purpose

Answer "what does BEYO.ND actually believe, and does it change how they work?"
in plain language, with one memorable metaphor and evidence of practice.

## 5. Target audience

Business decision-makers testing whether the company thinks clearly; technical
evaluators testing depth; researchers and partners; Sinhala readers who need the
idea, not a literal translation.

## 6. User intent

"What does 'N-dimensional' mean?" · "Is this substance or branding?" · "How does
this affect the work I would get?"

## 7. Main message

A dimension is a limit of perspective. BEYO.ND works across them: see beyond
the obvious, connect across disciplines, and return with something buildable.

## 8. Content hierarchy

| Priority | Content | Note |
| --- | --- | --- |
| P0 | H1 and one-paragraph definition | Plain language first |
| P0 | The three movements | Core structure |
| P1 | The dot as coordinate/node/lens | Explains the brand mark without redrawing it |
| P1 | How the philosophy changes delivery (problem framing, cross-discipline teams, buildable outputs) | Evidence, not abstraction |
| P1 | The two environments: cinematic dark and architectural light | Visual expression |
| P2 | Research and experiment links | Connects philosophy to practice |
| P2 | Glossary of Dimension, Capability, Simulation, Preliminary | Supports comprehension |
| P1 | CTA | See engineering / start a conversation |

## 9. Page sections

| # | Section | Content | Control |
| --- | --- | --- | --- |
| 1 | Hero | H1 "Beyond dimensions" + definition paragraph | CMS |
| 2 | What a dimension is | Short metaphor with an accessible diagram | CMS + code diagram |
| 3 | Three movements | Three numbered blocks with a business example each | CMS |
| 4 | The dot | Coordinate, node, lens; never recreates the official logo | CMS |
| 5 | From philosophy to practice | Problem framing → connected disciplines → buildable output | CMS |
| 6 | Two environments | Contrast of cinematic space and architectural light, described in text | CMS |
| 7 | Research thread | Link to R&D and one publication if published | CMS references |
| 8 | Glossary strip | Four defined terms | CMS |
| 9 | CTA band | Engineering and enquiry | CMS |

## 10. Navigation

Breadcrumb Home / Philosophy. In-page table of contents on desktop (sticky) when
three or more H2 sections are present; collapsible on mobile. Related links to
Engineering, Research and About. Footer global.

## 11. Interactions

- The dimensional diagram has a text alternative and an "explain this" disclosure; no hover-only meaning.
- Accordions for the glossary; open state announced.
- No auto-playing animation of the metaphor; a "play" control exists for the optional visual.
- Mode switch offers Standard; Immersive only if a 3D scene exists for this page.

## 12. 3D experiences

**Optional, Phase 2; none in Phase 1.** If a dimensional-layers scene is built, it is a click-to-load canvas with a static layered SVG poster, a DOM list of the same layers, keyboard controls, reduced-motion still, and a visible exit. The CSS/SVG layered diagram is the default and carries the full meaning without WebGL. No 3D is required to understand the philosophy.

## 13. Character interactions

**Optional, Phase 3; none in Phase 1.** If ORIN is enabled, it can explain one movement in text-first mode, is paused and muted by default, discloses its AI nature, and can be dismissed. No voice without consent; no Character on the page if performance gates fail.

## 14. Calls to action

"See how we engineer" → `/engineering/` · "Read our research" → `/research/` ·
"Start a conversation" → `/contact/` (primary, closing band).

## 15. Responsive behaviour

Single reading column (680–720 px) on desktop with a margin-note rail; margin
notes become inline disclosures below `md`. Numbered movements stack on mobile.
Diagrams scale without horizontal scroll; Sinhala line height is increased. No
content is removed at `xs`.

## 16. Accessibility

Definition list semantics for the glossary; diagrams have long descriptions;
motion is opt-in; heading order is strict; numerals are text, not images;
Sinhala terms carry `lang="si"` and English technical terms `lang="en"`.

## 17. SEO

| Item | Specification |
| --- | --- |
| Title pattern | `Engineering Philosophy – Beyond Dimensions \| BEYO.ND` |
| Meta description | 140–160 characters on the dimension metaphor and practical consequence |
| Schema | `WebPage` + `BreadcrumbList`; no organisation claims beyond the home page |
| Canonical / hreflang | Self-canonical per locale; `en`, `si`, `x-default` → English |
| Notes | Avoid keyword stuffing of "N-dimensional"; define terms once |

## 18. Analytics events

`page_view` · `section_view` {section_id} · `accordion_toggle` {id} ·
`cta_click` {cta_id, location} · `diagram_explain` {diagram_id} · `language_switch`.

## 19. Dependencies

Approved brand philosophy text · dimensional diagram (SVG) · glossary terms ·
Sinhala translation with native review · optional 3D scene (Phase 2).

## 20. Acceptance criteria

- [ ] A non-technical reader can explain "beyond dimensions" after reading.
- [ ] The page contains no claim of "unprecedented" or similar without research.
- [ ] The diagram is understandable without hover, colour or 3D.
- [ ] The official logo is never recreated or approximated by the dot graphic.
- [ ] Sinhala version conveys the same argument, not a literal translation.

## Open questions

- Is a dimensional-layers 3D scene justified, or is the SVG enough? Recommended: SVG first, measure engagement.
- Should the philosophy page host the long-form brand essay? `[OWNER INPUT REQUIRED]`

## Related documentation

- [Home page](home.md) · [About page](about.md) · [Engineering overview](engineering.md)
- [Brand philosophy](../../02-brand-identity/brand-philosophy.md)
- [UX strategy](../../05-user-experience/ux-strategy.md)
- [Glossary conventions](../../26-glossary-and-references/documentation-conventions.md)
