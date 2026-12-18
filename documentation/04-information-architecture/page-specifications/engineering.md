# Engineering Pages Specification

**Status:** Proposed
**Owner:** Engineering lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, SEO, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-001, REQ-IA-002, REQ-BUS-004, REQ-ARC-001, REQ-3D-004, REQ-3D-005

---

## 1. Purpose

Specifies the Engineering overview (`/engineering/`, PG-004) and the Engineering
Division template (TPL-001). Together they explain what BEYO.ND engineers, how
disciplines relate, and what a visitor can expect from one division without
turning the site into a service catalogue.

## 2. Scope

Covers the overview and the division detail template for English and Sinhala.
The proposed division set is an IA proposal; names, count and grouping are
`[OWNER INPUT REQUIRED: official division set]`. The Capability Universe scene
belongs to the 3D experience documentation; this file defines its entry point and
fallback.

## 3. Page identities

| Field | PG-004 Engineering overview | TPL-001 Engineering Division |
| --- | --- | --- |
| URLs | `/engineering/` · `/si/engineering/` | `/engineering/{division}/` · `/si/engineering/{division}/` |
| Type / mode | Hub · Standard | Detail template · Standard |
| Priority / phase | Must · Phase 1 | Must · Phase 1 |
| Indexability / control | Index · Hybrid | Index · Hybrid |
| Instances | One | Eight proposed divisions |

Proposed division slugs (subject to owner confirmation): `enterprise-platforms`,
`digital-products`, `intelligence-automation`, `cloud-infrastructure`,
`data-connected-systems`, `integration-engineering`, `cybersecurity`,
`research-emerging-technology`. The full capability framework is in
[Engineering Divisions](../engineering-divisions.md).

## 4. Purpose

**Overview:** make the engineering model legible in one screen and route both
technical and business visitors into the right depth.
**Division:** let a visitor judge whether this discipline can solve their class
of problem, without pretending there is client work behind it.

## 5. Target audience

CTOs, architects and technical evaluators (depth) · business owners and
operations leaders (outcomes) · industry seekers (relevance) · researchers
(method) · Sinhala readers (parity).

## 6. User intent

"What do they actually engineer?" · "Which discipline fits my problem?" · "How do
these disciplines connect?" · "Is there substance behind the name?"

## 7. Main message

Complex problems are solved by connecting disciplines, not by buying a list of
services. Every division returns something buildable: an architecture, a plan or
a working system.

## 8. Content hierarchy

| Priority | Overview | Division |
| --- | --- | --- |
| P0 | H1, one-paragraph model, CTA | H1, one-line outcome, status-free summary |
| P0 | Division index | What it solves (problem → system) |
| P1 | How disciplines connect | Capabilities list with anchors |
| P1 | Cross-cutting practices (security, accessibility, performance, data, AI) | Method and deliverables |
| P1 | Research & Laboratory link | Related industries |
| P2 | Capability Universe entry (3D) · Insights | Related work (published only) · FAQ + trust note |
| P1 | CTA | CTA |

## 9. Page sections

| # | Overview section | Control | # | Division section | Control |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero + CTA | CMS | 1 | Breadcrumb + hero | CMS |
| 2 | Engineering model (problem → constraints → system → evidence) | CMS | 2 | Outcome statement | CMS |
| 3 | Division grid (8 cards, one-line outcome) | CMS refs | 3 | Problem patterns (3–6) | CMS |
| 4 | How disciplines connect (HTML map) | Code + CMS | 4 | Capabilities (ordered, anchored) | CMS |
| 5 | Cross-cutting practices | CMS | 5 | Method and deliverables | CMS |
| 6 | Research, Laboratory, Ecosystem links | CMS refs | 6 | Related industries and published work | CMS refs |
| 7 | Capability Universe entry (opt-in 3D) | Code | 7 | FAQ | CMS |
| 8 | Insights rail + CTA band | CMS | 8 | Trust note + CTA | CMS |

## 10. Navigation

Breadcrumbs: Home / Engineering on the overview; Home / Engineering / {Division}
on detail. Overview cards and the HTML connection map link to divisions. Division
pages use in-page anchors for capabilities and a "back to Engineering" link.
Related industries, products and research are contextual links, never fake tabs.
Footer is global.

## 11. Interactions

- Division cards are single-target links with focus parity.
- Capability deep links (`#capability-slug`) move focus to the target heading; FAQ disclosures are keyboard operable and announce state.
- The connection map is an SVG/DOM diagram with a list alternative, not a canvas; no counters, autoplay or "request a quote" modal.

## 12. 3D experiences

**Overview: optional Capability Universe entry (Phase 2).** Static poster + DOM list first; click-to-load canvas with low–ultra quality tiers, keyboard controls, reduced-motion still, visible exit and the same links in the DOM. The HTML map carries the full meaning. **Division: none** – a 3D node view adds cost without new information; revisit only with research evidence.

## 13. Character interactions

**Overview: optional, Phase 3.** ORIN may offer a text-first explanation of one division, paused and muted by default, dismissible, with disclosure and transcript. **Division: none.** The page is already structured; a Character would compete with the capability list.

## 14. Calls to action

Overview: "Discuss a problem" → `/contact/` (primary) · "Explore the ecosystem" →
`/ecosystem/` · "See research" → `/research/`.
Division: "Discuss this capability" → `/contact/?division={slug}` (primary) ·
"See related industries" · "Read research".

## 15. Responsive behaviour

Division grid: 1 column `xs`, 2 `md`, 3–4 `lg`. The overview model becomes a vertical stepper on mobile; capability anchors have sticky in-page nav on desktop only. Tables scroll intentionally; Sinhala line height and font stack apply; 320 px safe.

## 16. Accessibility

One H1; ordered capability list; the 3D canvas is one tab stop with a DOM mirror;
no colour-only differentiation; FAQ disclosures are keyboard operable; focus
visible; 200% zoom; `lang` attributes in Sinhala pages.

## 17. SEO

| Item | Overview | Division |
| --- | --- | --- |
| Title pattern | `Engineering Divisions & Capabilities \| BEYO.ND` | `{Division name} – Engineering \| BEYO.ND` |
| Meta description | What the engineering model is and how disciplines connect | What the division solves, for whom, and the next step |
| Schema | `CollectionPage` + `ItemList` + `BreadcrumbList` | `WebPage` + `BreadcrumbList` + `FAQPage` when FAQ is visible |
| Canonical / hreflang | Self-canonical; `en`, `si`, `x-default` | Self-canonical; `en`, `si`, `x-default` |
| Notes | No "services" price claims | No client or result claims; lifecycle status on related work |

## 18. Analytics events

`page_view` · `division_card_click` {division, position} · `capability_anchor_click`
{division, capability} · `universe_enter` / `universe_exit` {entry_point} · `faq_toggle`
{question_id} · `cta_click` {cta_id, location, prefilled_field} · `character_open` ·
`language_switch`.

## 19. Dependencies

Owner-confirmed division set · division copy and capabilities · industry and
portfolio references · capability icons (original or licensed) · Capability
Universe scene and poster · Sinhala translation · enquiry routing keys.

## 20. Acceptance criteria

- [ ] Division names are marked as proposed until the owner confirms them.
- [ ] Every division card and capability anchor resolves.
- [ ] No division page implies a client, certification or shipped result.
- [ ] The Capability Universe has a complete DOM equivalent and is never required; no 3D appears on the division template without a documented research case.
- [ ] Division pages are generated from CMS content without code changes, with the same structure and intent in both locales.

## 21. Division template field contract

| Field | Required | Notes |
| --- | --- | --- |
| `name`, `slug`, `summary`, `outcomeStatement` | Yes | Slug permanent; no superlatives |
| `problemPatterns[]` | Yes (3–6) | Plain language + affected roles |
| `capabilities[]` | Yes | Ordered; each has a title, description, anchor |
| `method[]` | Yes | Steps with deliverables |
| `relatedIndustries[]`, `relatedWork[]` | No | References only; published work with status |
| `faqs[]` | No | Visible answers only |
| `seoTitle`, `seoDescription`, `translationGroupId`, `locale` | Yes | Unique SEO; shared translation group |

## Open questions

- Final division set and names `[OWNER INPUT REQUIRED]`; should capabilities get detail pages later (current answer: no, anchors suffice)?

## Related documentation

- [Sitemap](../sitemap.md) · [Navigation system](../navigation-system.md) · [Industries pages](industries.md) · [Products pages](products.md)
- [Interactive Ecosystem](interactive-ecosystem.md) · [Industry strategy](../../01-business-strategy/industry-strategy.md)
- [Accessibility experience](../../05-user-experience/accessibility-experience.md)
