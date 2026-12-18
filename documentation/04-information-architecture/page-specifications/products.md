# Products Pages Specification

**Status:** Proposed
**Owner:** Portfolio lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, SEO, analytics, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRT-001, REQ-PRT-002, REQ-PRT-003, REQ-CRM-001, REQ-EXP-005

---

## 1. Purpose

Specifies the Products listing (`/products/`, PG-007) and Product detail template
(`/products/{product}/`, TPL-003). Every product or experiment is shown with a
transparent lifecycle status; nothing is presented as shipped when it is not.

## 2. Scope

Covers products owned by BEYO.ND, in any lifecycle state, for English and Sinhala.
Product names, descriptions and release states are owner-supplied
`[OWNER INPUT REQUIRED: product catalogue]`. Pricing, checkout and accounts are
out of scope. Client projects live in [projects.md](projects.md).

## 3. Page identities

| Field | PG-007 Products listing | TPL-003 Product detail |
| --- | --- | --- |
| URLs | `/products/` · `/si/products/` | `/products/{product}/` · `/si/products/{product}/` |
| Type / mode | Hub · Standard | Detail template · Standard |
| Priority / phase | Must · Phase 1 | Must · Phase 1+ |
| Indexability / control | Index · Hybrid | Index when published · Hybrid |
| Instances | One | CMS-managed |

Lifecycle vocabulary: **Concept · Research · Prototype · In Development · Released**. It is mandatory and visible on every card and detail page.

## 4. Purpose

**Listing:** show what exists, what is being explored and what is not available, with filters that never hide status.
**Detail:** let a visitor understand the problem, the concept, the evidence, the limits and how to register interest without mistaking a concept for a product.

## 5. Target audience

Product and portfolio explorers · technical evaluators · business owners looking for a fit · researchers · returning visitors · Sinhala readers.

## 6. User intent

"What has BEYO.ND made?" · "Is this real or an idea?" · "Would this help me?" ·
"Can I try it?" · "How do I show interest without spam?"

## 7. Main message

BEYO.ND builds products and experiments in the open about their state: a Concept is labelled a Concept, and a Released product says what it does and does not do.

## 8. Content hierarchy

| Priority | Listing | Detail |
| --- | --- | --- |
| P0 | H1, framing, status legend | H1, lifecycle badge, one-line problem |
| P0 | Published items with status | Status explanation + what it does |
| P1 | Status filters | Who it is for / not for |
| P1 | Interest CTA | Limits, assumptions and availability |
| P2 | Related research/insights | Media/demo (labelled) |
| P2 | Empty states per filter | Roadmap (directional, not a promise) |
| P1 | CTA | Register interest / discuss / non-AI form |

## 9. Page sections

| # | Listing section | Control | # | Detail section | Control |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero + status legend | CMS | 1 | Breadcrumb + hero + status | CMS |
| 2 | Filter bar (status, discipline, industry) | Code + taxonomy | 2 | Problem and concept | CMS |
| 3 | Product grid with badges | CMS refs | 3 | What it does / does not do | CMS |
| 4 | Research & experiments rail | CMS refs | 4 | Who it is for | CMS |
| 5 | "How we label products" explainer | CMS | 5 | Media or demo (labelled) | CMS + code |
| 6 | Interest CTA | CMS | 6 | Limits and assumptions | CMS |
| 7 | Insights rail | CMS | 7 | Roadmap (directional) | CMS |
| | | | 8 | Related research, products, divisions | CMS refs |
| | | | 9 | Register interest + CTA | Code + CMS |

## 10. Navigation

Breadcrumb Home / Products / {Product}. Listing filters update the URL only when the view is canonical; otherwise they are `noindex, follow`. Detail pages link to the owning division, related industries, research and the interest form. Back to Products is visible. Footer global.

## 11. Interactions

- Status badges are text plus shape/icon, never colour alone; the legend is always available.
- Filters are multi-select with a clear-all and an announced result count; with JS off, all items remain visible.
- The demo, if present, is labelled "Demo" or "Simulation" and has a text description.
- Register interest is a short form (email + optional context) with consent and a non-AI alternative; it never implies a purchase.
- Roadmap items are marked directional and never dated without owner approval.

## 12. 3D experiences

**None by default.** A product-specific 3D viewer may be added only for a Released product with a real asset, and must include a static image, a specification table, keyboard controls, reduced-motion still and an exit. A Concept never gets a 3D viewer that implies availability. No 3D is required to understand any product.

## 13. Character interactions

**None.** ORIN does not pitch products. If a Character demo is itself a product, it is described as a product with its status, and the demo follows the consent and disclosure rules in its own specification.

## 14. Calls to action

Listing: "Register interest" on cards where appropriate · "Discuss a product idea" → `/contact/` · "Explore research" → `/research/`.
Detail: "Register interest" (primary for non-Released) · "Discuss this with an engineer" → `/contact/?source=product&product={slug}` · "Read related research" · non-AI form link.

## 15. Responsive behaviour

Grid 1 / 2 / 3 columns at `xs` / `md` / `lg`. Filters become a bottom sheet on mobile with a visible applied-count. Detail media is 16:9 or 1:1 with no layout shift. Tables scroll intentionally. Long status explanations use a disclosure. Sinhala and 320 px support apply.

## 16. Accessibility

Status has a text label and an accessible explanation; the filter result count is a live region; the demo has a transcript/description; form labels persist; no autoplay; media has alt text; focus order follows the content hierarchy; 200% zoom.

## 17. SEO

| Item | Listing | Detail |
| --- | --- | --- |
| Title pattern | `Products, Platforms & Experiments \| BEYO.ND` | `{Product name} – {Lifecycle status} \| BEYO.ND` |
| Meta description | Honest overview incl. non-released states | Problem, status and next step; no availability claims |
| Schema | `CollectionPage` + `ItemList` + `BreadcrumbList` | `WebPage` + `BreadcrumbList`; `Product` **only** for Released items with a real name, no offers or ratings |
| Canonical / hreflang | Self-canonical; filtered views canonicalise to the base or are `noindex` | Self-canonical when published; `en`, `si`, `x-default` |
| Notes | Never mark up a Concept as a Product | Unpublished items return 404, not a thin page |

## 18. Analytics events

`page_view` · `product_filter` {filter, value, result_count} · `product_card_click` {product, status, position} ·
`status_legend_open` · `demo_start` {product, demo_type} · `interest_start` / `interest_submit` {product, outcome} ·
`cta_click` {cta_id, location} · `non_ai_alternative_click` · `language_switch`.

## 19. Dependencies

Owner-supplied product catalogue and statuses · product media · division references ·
interest form + CRM routing · consent configuration · Sinhala translation ·
lifecycle review cadence (every 3 months).

## 20. Acceptance criteria

- [ ] Every item shows a lifecycle status in both locales.
- [ ] A Concept is never described or marked up as a purchasable product.
- [ ] Empty filter states are honest and offer a next step.
- [ ] The interest form has consent, a non-AI path and no purchase implication.
- [ ] Demos are labelled and described in text.
- [ ] No pricing, rating or availability is invented.
- [ ] Published products only appear in the sitemap when released or explicitly published.

## 21. Product detail field contract

| Field | Required | Notes |
| --- | --- | --- |
| `name`, `slug`, `lifecycleStatus` | Yes | Status reviewed every 3 months |
| `oneLineProblem`, `summary` | Yes | Plain language |
| `description`, `whatItDoes`, `whatItDoesNot` | Yes | Limits are mandatory |
| `audience`, `notFor` | Yes | Prevent mis-selling |
| `capabilities[]`, `divisions[]` | Yes | References |
| `media[]`, `demo` | No | Alt text, label, transcript |
| `roadmap[]` | No | Directional, no dates without approval |
| `relatedResearch`, `relatedProducts` | No | Published only |
| `interestEnabled` | Yes | Boolean + consent copy |
| `seoTitle`, `seoDescription`, `schemaType` | Yes | Product schema only when Released |
| `translationGroupId`, `locale` | Yes | Shared |

## Open questions

- What are the first products, and which are real enough to publish? `[OWNER INPUT REQUIRED]`
- Should unreleased products be publicly listed at all, or only research items?
- Is there a waitlist or interest list with a retention period? `[DECISION PENDING]`
- How long may an item stay "In Development" before a status review is mandatory?

## Related documentation

- [Projects pages](projects.md) · [Research & Development](research-and-development.md) · [Solutions page](solutions.md)
- [Content hierarchy](../content-hierarchy.md) · [Page inventory](../page-inventory.md)
- [User journeys](../../05-user-experience/user-journeys.md)
- [Master requirements](../../MASTER_REQUIREMENTS.md)
