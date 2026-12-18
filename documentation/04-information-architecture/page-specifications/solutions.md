# Solutions Page Specification

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, SEO, analytics, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-001, REQ-IA-002, REQ-BUS-001, REQ-BUS-005, REQ-SEO-005

---

## 1. Purpose

Defines `/solutions/`, the problem-first bridge between a business tension and
the engineering depth of the site. It is not a service list; it is a way to
recognise your problem and choose a route.

## 2. Scope

Covers English and Sinhala content, structure, interactions, SEO and analytics.
Industries, Products and Projects have their own hubs and are linked, not
duplicated. Actual solution names are editorial proposals; no proprietary
product or methodology is implied.

## 3. Page identity

| Field | Value |
| --- | --- |
| Page ID | PG-005 |
| URLs | `/solutions/` (EN) · `/si/solutions/` (SI) |
| Type / mode | Hub · Standard |
| Priority / phase | Must · Phase 1 |
| Indexability / control | Index · Hybrid |

## 4. Purpose

Help a visitor say "that is my situation" and then follow a credible path:
industry context, relevant division, an assessment, or a human conversation.

## 5. Target audience

Business owners and managing directors · operations leaders · enterprise
decision-makers pursuing transformation · CTOs who want the architecture behind
the promise · industry seekers · Sinhala readers.

## 6. User intent

"Do they solve problems like mine?" · "Where do I start?" · "Is this generic
consulting or real engineering?" · "What would the first step be?"

## 7. Main message

BEYO.ND starts from the problem, maps the system, and assembles the disciplines
needed to produce something buildable.

## 8. Content hierarchy

| Priority | Content |
| --- | --- |
| P0 | H1 + one-paragraph framing + primary CTA |
| P0 | Problem patterns (6–8) as entry points |
| P1 | Each pattern maps to divisions, industries and a next step |
| P1 | "Ways to start": consultation, structured enquiry, AI-assisted assessment (preliminary), non-AI form |
| P1 | Products, projects and research only when genuinely relevant and published |
| P2 | How engagements are scoped (discovery → proposal → delivery), with honest unknowns |
| P2 | Insights rail |
| P1 | CTA band |

## 9. Page sections

| # | Section | Content | Control |
| --- | --- | --- | --- |
| 1 | Hero | H1 "Solutions for complex problems", framing, CTA | CMS |
| 2 | Problem patterns | Cards: fragmentation, manual operations, integration, visibility, risk, legacy modernisation, data readiness, scaling | CMS |
| 3 | Pattern detail (expandable or linked) | Symptoms, capabilities, industries, first step | CMS |
| 4 | Ways to start | Four routes with effort and AI disclosure | CMS + code |
| 5 | Relevant work | Products/projects/research with lifecycle status | CMS refs |
| 6 | How scoping works | Discovery questions, what is needed, what is not promised | CMS |
| 7 | Insights rail | Topic-cluster articles | CMS |
| 8 | CTA band | Contact + consultation | CMS |

## 10. Navigation

Breadcrumb Home / Solutions. Contextual links to Industries, Engineering,
Products, Projects, consultation and contact. In-page anchor list for problem
patterns on desktop; collapsible on mobile. The mega-menu mirrors the same six
featured industries; order comes from CMS.

## 11. Interactions

- Problem cards expand in place (disclosure) or link to an anchored section; no hover-only detail.
- "Ways to start" states what each route costs in time/effort as a range or "unknown until you tell us", never a fabricated duration.
- AI-assisted assessment is clearly labelled and links to its non-AI alternative.
- Enquiry links may prefill the selected problem or industry without exposing personal data in the URL.

## 12. 3D experiences

**None.** A spatial metaphor here would duplicate the Interactive Ecosystem and slow a decision page. The HTML problem map is the intended representation. If a 3D summary is ever added, it must follow the same fallback rules and add meaning beyond the list.

## 13. Character interactions

**None in Phase 1.** In Phase 3, ORIN may answer "which division fits?" in text-first mode with disclosure, dismissal and a handoff to a human. It is never the only route and never speaks without consent.

## 14. Calls to action

"Start a conversation" → `/contact/` (primary) · "Book a consultation" →
`/consultation/` · "Try the business assessment" → `/ai/business-assessment/`
(clearly preliminary) · "Prefer no AI? Send a standard enquiry" → `/contact/`.

## 15. Responsive behaviour

Problem patterns: one column on mobile, two at `md`, three or four at `lg`.
Disclosures become accordions. The "ways to start" table becomes stacked cards
with visible labels. Sticky in-page nav only at `lg`+. Sinhala typography and 320 px
support apply.

## 16. Accessibility

Disclosure buttons expose expanded state; cards have one accessible name; no
icon-only meaning; focus moves to the expanded section; tables have headers and
captions; all routes are keyboard operable; AI and non-AI routes are distinguishable
in text, not only colour.

## 17. SEO

| Item | Specification |
| --- | --- |
| Title pattern | `Solutions for Complex Business Problems \| BEYO.ND` |
| Meta description | 140–160 characters on problem-first engineering and the first step |
| Schema | `CollectionPage` + `BreadcrumbList`; `FAQPage` only if a visible FAQ exists |
| Canonical / hreflang | Self-canonical; `en`, `si`, `x-default` |
| Notes | Avoid generic "digital transformation" copy; each pattern needs distinct language |

## 18. Analytics events

`page_view` · `problem_pattern_open` {pattern_id} · `start_route_click` {route, has_prefill} ·
`cta_click` {cta_id, location} · `ai_alternative_click` {tool} · `insight_click` {article_id} ·
`language_switch`.

## 19. Dependencies

Approved problem-pattern copy · division references · industry references ·
published portfolio items (optional) · AI assessment page (Phase 4) · enquiry
prefill keys · Sinhala translation.

## 20. Acceptance criteria

- [ ] Six to eight patterns are distinct, plain-language and link to real divisions.
- [ ] Every route leads somewhere that exists; no link points to an unbuilt page.
- [ ] AI is optional and labelled; the non-AI route is equally visible.
- [ ] No solution is described as proprietary or proven without evidence.
- [ ] The page does not duplicate the Industries hub.
- [ ] Both locales are structurally equivalent.

## Open questions

- Which problem patterns are priorities for the Sri Lankan market versus international buyers? `[OWNER INPUT REQUIRED]`
- Should patterns be a CMS collection with their own detail URLs later? Currently anchors only.
- Is "Solutions" the right label for both audiences, or should the heading be problem-led? Recommended: keep the label, lead with problems.

## Related documentation

- [Home page](home.md) · [Industries pages](industries.md) · [Products pages](products.md) · [Projects pages](projects.md)
- [Business Intelligence page](business-intelligence.md) · [AI Experiences pages](ai-experiences.md)
- [Industry strategy](../../01-business-strategy/industry-strategy.md)
- [UX strategy](../../05-user-experience/ux-strategy.md)
