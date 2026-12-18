# Industries Pages Specification

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, SEO, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-BUS-005, REQ-IA-001, REQ-IA-002, REQ-SEO-004, REQ-CMS-002

---

## 1. Purpose

Specifies the Industries hub (`/industries/`, PG-006) and the Industry hub template
(`/industries/{industry}/`, TPL-002). The model shows how BEYO.ND understands a
sector's problems without implying clients, case studies or certifications.

## 2. Scope

Covers the 12 named industries and future additions for English and Sinhala; not
industry business strategy ([industry strategy](../../01-business-strategy/industry-strategy.md))
or named client work, which needs explicit owner approval. Industry slugs are
proposed and CMS-managed.

## 3. Page identities

| Field | PG-006 Industries hub | TPL-002 Industry hub |
| --- | --- | --- |
| URLs | `/industries/` · `/si/industries/` | `/industries/{industry}/` · `/si/industries/{industry}/` |
| Type / mode | Hub · Standard | Detail template · Standard |
| Priority / phase | Must · Phase 1 | Must · Phase 1 |
| Indexability / control | Index · Hybrid | Index · Hybrid |
| Instances | One | Twelve named industries, extensible |

Named industries: hospitality-tourism, healthcare, manufacturing,
logistics-supply-chain, retail-e-commerce, finance, professional-services,
education-research, agriculture-agritech, construction-real-estate,
industrial-operations, technology-sectors. Display order is `[OWNER INPUT
REQUIRED: industry priority order]`.

## 4. Purpose

**Hub:** let a visitor find their sector in plain language and understand that additional sectors use the same model.
**Industry page:** demonstrate sector understanding through problem framing, a capability map and solution patterns, never through invented experience.

## 5. Target audience

Industry seekers (business owners, sector leaders) · CTOs checking relevance ·
operations managers · researchers · Sinhala readers. No page assumes a prior
client relationship.

## 6. User intent

"Do you understand my industry?" · "Which of my problems do you recognise?" ·
"Which capabilities apply?" · "Can I talk to someone without being sold to?"

## 7. Main message

BEYO.ND studies how a sector's systems break, maps the capabilities that address it, and stays honest about what has and has not been built.

## 8. Content hierarchy

| Priority | Hub | Industry |
| --- | --- | --- |
| P0 | H1, framing, all industries list | H1, plain-language sector framing |
| P0 | Search/filter by industry name | Problem patterns (3–6) |
| P1 | 12 industry cards | Capability map (divisions + why) |
| P1 | Extensibility note and enquiry CTA | Solution patterns (architecture-level) |
| P2 | Featured industries from CMS | Relevant products/research (only if genuinely relevant) |
| P2 | Insights by industry | Regulatory/operational context with sources and "not advice" |
| P1 | CTA | Discovery questions + industry-prefilled enquiry |

## 9. Page sections

| # | Hub section | Control | # | Industry section | Control |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero + CTA | CMS | 1 | Breadcrumb + hero | CMS |
| 2 | Industry grid (12) | CMS refs | 2 | Sector framing | CMS |
| 3 | How to use these pages | CMS | 3 | Problem patterns | CMS |
| 4 | Featured industry | CMS | 4 | Capability map | CMS refs |
| 5 | Cross-sector capabilities | CMS | 5 | Solution patterns | CMS |
| 6 | Insights by sector | CMS | 6 | Regulatory/operational context (with sources) | CMS |
| 7 | CTA band | CMS | 7 | Discovery questions | CMS |
| | | | 8 | Related products/research/projects | CMS refs |
| | | | 9 | CTA band | CMS |

## 10. Navigation

Breadcrumb Home / Industries / {Industry}. The primary nav reaches Industries
through Solutions; breadcrumbs follow the URL. Industry pages link to applicable
divisions, related industries, products and research. Hub includes an alphabetised
or grouped list as an alternative to cards. Footer global.

## 11. Interactions

- Hub filter is client-side progressive enhancement; with JS off, all industries remain listed.
- Cards show industry name and one-line framing; no fake client counts.
- Industry anchors for Problem patterns, Capabilities, Solution patterns, Context and Questions.
- Enquiry links prefill the industry key; no personal data in URLs.
- Regulatory notes link to sources and display a "general information, not advice" label.

## 12. 3D experiences

**None.** Industry understanding is text and relationships; a 3D scene would add cost without meaning. If a future industry explorer is proposed, it must provide a DOM equivalent, keyboard controls, reduced-motion still and an exit, and must not be the only way to reach a division.

## 13. Character interactions

**None in Phase 1.** Phase 3 may add ORIN as a text-first explainer of a capability map, with disclosure, dismissal and a human handoff. It never gives legal, medical or financial advice and never speaks without consent.

## 14. Calls to action

Hub: "Find your industry" (anchor) · "Discuss your sector" → `/contact/` (primary) ·
"Explore engineering" → `/engineering/`.
Industry: "Talk about {Industry}" → `/contact/?industry={slug}` (primary) ·
"See applicable divisions" (anchor) · "Try a preliminary assessment" → AI tool
with non-AI alternative.

## 15. Responsive behaviour

Industry grid 1 / 2 / 3 columns at `xs` / `md` / `lg`. The hub filter becomes a native select on mobile. Industry in-page nav collapses to an accordion. Capability map stacks as labelled lists. Long regulatory notes use disclosures. Sinhala typography and 320 px support apply.

## 16. Accessibility

Industry cards are lists of links, not divs; the filter announces result counts; anchor navigation has visible focus and a "back to top" of the section; regulatory notes are labelled; no colour-only sector coding; 200% zoom; mixed-language text carries `lang` attributes.

## 17. SEO

| Item | Hub | Industry |
| --- | --- | --- |
| Title pattern | `Industries We Engineer For \| BEYO.ND` | `{Industry} Engineering & Software Solutions \| BEYO.ND` |
| Meta description | The sector model and why it is extensible | Specific problems, capabilities and next step; no implied clients |
| Schema | `CollectionPage` + `ItemList` + `BreadcrumbList` | `WebPage` + `BreadcrumbList` + `FAQPage` if a visible FAQ exists |
| Canonical / hreflang | Self-canonical; `en`, `si`, `x-default` | Self-canonical; `en`, `si`, `x-default` |
| Notes | One page per industry, no thin duplicates | Cite external statistics; never invent one |

## 18. Analytics events

`page_view` · `industry_card_click` {industry, position} · `industry_filter` {method, query_length} ·
`section_anchor_click` {industry, section} · `cta_click` {cta_id, location, prefilled_industry} ·
`source_link_click` {industry, source} · `language_switch`.

## 19. Dependencies

Owner-confirmed industry list and order · approved problem framing per industry ·
division and capability references · external sources for regulatory notes ·
enquiry prefill keys · Sinhala translation with native review · legal review of
regulated-sector copy.

## 20. Acceptance criteria

- [ ] All 12 industries exist in both locales, or are honestly marked "coming".
- [ ] Adding an industry requires CMS content only.
- [ ] No page implies a client, result, certification or regulatory approval.
- [ ] Regulated sectors carry a "not advice" label and cite sources.
- [ ] Capability links resolve to division pages.
- [ ] Enquiry prefill works without exposing personal data.

## 21. Industry template field contract

| Field | Required | Notes |
| --- | --- | --- |
| `name`, `slug`, `summary`, `hero` | Yes | Slug permanent |
| `problems[]` | Yes (3–6) | Title, plain description, affected roles, optional capabilities |
| `capabilityMap[]` | Yes | Division references + why |
| `solutionPatterns[]` | Yes | Architecture-level, no product claims |
| `regulatoryNotes[]` | No | Source URL, date, "not advice" label |
| `discoveryQuestions[]` | Yes | 3–8 questions |
| `relatedProducts`, `relatedResearch`, `relatedProjects` | No | Published items only |
| `enquiryRoutingKey` | Yes | Maps to the CRM, no personal data |
| `seoTitle`, `seoDescription`, `translationGroupId`, `locale` | Yes | Unique SEO; shared translation group |

## Open questions

- Which industries are the owner's priorities? `[OWNER INPUT REQUIRED]`
- Should industry pages show approved projects later? Yes, only with permission.
- Do Sinhala industry names need official translations? `[RESEARCH REQUIRED: terminology review]`

## Related documentation

- [Solutions page](solutions.md) · [Engineering pages](engineering.md) · [Projects pages](projects.md) · [Industry strategy](../../01-business-strategy/industry-strategy.md)
- [Navigation system](../navigation-system.md) · [Sitemap](../sitemap.md) · [Accessibility experience](../../05-user-experience/accessibility-experience.md)
