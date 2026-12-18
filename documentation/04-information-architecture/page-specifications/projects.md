# Projects and Case Studies Pages Specification

**Status:** Proposed
**Owner:** Portfolio lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, SEO, analytics, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRT-001, REQ-PRT-002, REQ-PRT-003, REQ-PRT-004, REQ-EXP-005

---

## 1. Purpose

Specifies the Projects listing (`/projects/`, PG-008), the Case Studies index
(`/projects/case-studies/`, PG-009), the Project detail template (TPL-004) and the
Case Study detail template (TPL-005). It enforces a transparent separation of
Engineered Solutions, BEYO.ND Products and Research & Experiments, and prevents
invented clients or results.

## 2. Scope

Covers portfolio presentation for English and Sinhala. All project and case-study
content is owner-supplied `[OWNER INPUT REQUIRED: project catalogue]`. Named
clients, testimonials, logos and results appear only with written approval. The
sibling Hospitality Plus work is excluded unless explicitly approved per
[documentation conventions](../../26-glossary-and-references/documentation-conventions.md).

## 3. Page identities

| Field | PG-008 Projects | PG-009 Case Studies | TPL-004 Project | TPL-005 Case Study |
| --- | --- | --- | --- | --- |
| URLs | `/projects/` · `/si/projects/` | `/projects/case-studies/` · `/si/projects/case-studies/` | `/projects/{project}/` · `/si/projects/{project}/` | `/projects/case-studies/{case-study}/` · `/si/projects/case-studies/{case-study}/` |
| Type / mode | Hub · Standard | Hub · Standard | Detail · Standard | Detail · Standard |
| Priority / phase | Must · Phase 1 | Should · Phase 1 | Must · Phase 1 | Should · Phase 1 |
| Indexability / control | Index · Hybrid | Index · Hybrid | Index when published · Hybrid | Index when approved · Hybrid |
| Instances | One | One | CMS | CMS |

Lifecycle status is mandatory on every item: **Concept · Research · Prototype ·
In Development · Released**. Case studies additionally require a publication
permission record.

## 4. Purpose

**Projects:** show the breadth of work honestly, with status and type visible.
**Case studies:** publish only approved, permissioned stories with real outcomes.
**Detail templates:** explain the problem, the approach, the architecture-level decisions, the status and what is (not) verified.

## 5. Target audience

Business decision-makers assessing credibility · technical evaluators checking depth · product explorers · researchers · journalists · returning clients · Sinhala readers.

## 6. User intent

"What have they built?" · "Is this live or an experiment?" · "Did they work with
someone like us?" · "What was the actual outcome, without hype?"

## 7. Main message

Every item is labelled by type and lifecycle. BEYO.ND shows work in progress as work in progress, and publishes client stories only with permission.

## 8. Content hierarchy

| Priority | Projects listing | Project detail | Case studies index | Case study detail |
| --- | --- | --- | --- | --- |
| P0 | H1, type/status legend, items | H1, status, one-line problem | H1 + permission statement | H1, client (if approved), status |
| P0 | Three portfolio groups | Approach and architecture | Approved items only | Context and challenge |
| P1 | Filters (type, status, industry, division) | What was built / not built | Empty state if none | Approach and what changed |
| P1 | Honest empty states | Evidence and limits | Permission explanation | Outcomes with source of truth |
| P2 | Related research/products | Stack references, lessons | Related projects | Testimonial only if approved |
| P2 | Insights rail | Related items | CTA | Confidentiality limits + CTA |

## 9. Page sections

| # | Projects section | Control | # | Project detail section | Control |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero + legend | CMS | 1 | Breadcrumb + hero + status | CMS |
| 2 | Filter bar | Code + taxonomy | 2 | Problem and context (anonymised if needed) | CMS |
| 3 | Engineered Solutions group | CMS refs | 3 | Approach and architecture | CMS |
| 4 | Products in the field (link to Products) | CMS refs | 4 | What was delivered / what was not | CMS |
| 5 | Research & Experiments group | CMS refs | 5 | Evidence, limits and lessons | CMS |
| 6 | Case study teaser | CMS | 6 | Stack and capability references | CMS refs |
| 7 | How we label work | CMS | 7 | Related research/products/insights | CMS refs |
| 8 | CTA band | CMS | 8 | CTA band | CMS |

## 10. Navigation

Breadcrumb Home / Projects / {Project}; case studies read Home / Projects / Case
Studies / {Name}. The listing groups are anchors, not fake tabs. Each detail links
back to its group and to related divisions and industries. Case study pages link
to the permission policy in the privacy statement. Footer global.

## 11. Interactions

- Filters are multi-select, announce counts, and degrade to a full list without JS.
- Status badges combine text with a shape/icon and open the legend on activation.
- Confidential projects show an anonymised title ("Enterprise client, logistics") only if the owner approved even that level of disclosure; otherwise they are absent.
- Media galleries are keyboard operable, have captions and never autoplay.
- Outcome figures are displayed with their basis (measured, modelled, estimated) and source label.

## 12. 3D experiences

**None by default.** A Project detail may later add an opt-in architecture explorer or 3D moment for a specific project, with a DOM diagram, keyboard controls, reduced-motion still and exit. A Case Study never uses 3D to dramatise results. No 3D is required to understand any project.

## 13. Character interactions

**None.** Portfolio pages are evidence pages; ORIN does not narrate them. A Character demo belonging to a project is presented as that project's product with its own status and consent rules.

## 14. Calls to action

"Discuss a similar problem" → `/contact/` (primary) · "Read case studies" →
`/projects/case-studies/` · "Explore research" → `/research/` · "Register interest"
on product-linked items · non-AI enquiry link.

## 15. Responsive behaviour

Portfolio groups stack; filters become a sheet with applied count; media gallery is swipeable with buttons; long architecture sections use disclosures. Status legend stays visible at the top of the listing. Sinhala and 320 px support apply.

## 16. Accessibility

Status is never colour-only; group headings are real headings; filter results are a live region; media has captions and transcripts; diagrams have text alternatives; anonymised titles do not leak identity; focus order is logical; 200% zoom.

## 17. SEO

| Item | Projects listing | Detail templates |
| --- | --- | --- |
| Title pattern | `Projects, Case Studies & Experiments \| BEYO.ND` | `{Project name} – {Status} \| BEYO.ND` · `{Case study title} \| BEYO.ND` |
| Meta description | Honest overview of work types and statuses | Problem and approach; no unverified result |
| Schema | `CollectionPage` + `ItemList` + `BreadcrumbList` | `WebPage` + `BreadcrumbList`; `Article` for case studies when author/date are real |
| Canonical / hreflang | Self-canonical; filters `noindex` or canonical to base | Self-canonical when published/approved; `en`, `si`, `x-default` |
| Notes | No client names without permission | No `Review`, `AggregateRating` or invented outcome schema |

## 18. Analytics events

`page_view` · `project_filter` {filter, value, result_count} · `project_card_click` {project, status, group, position} ·
`case_study_view` {case_study} · `media_open` {project, media_type} · `status_legend_open` ·
`outcome_source_click` {case_study, source_type} · `cta_click` {cta_id, location} ·
`non_ai_alternative_click` · `language_switch`.

## 19. Dependencies

Owner-approved project catalogue · written publication permissions ·
confidentiality classifications · architecture diagrams (with text alternatives) ·
division and industry references · Sinhala translation · CRM routing keys.

## 20. Acceptance criteria

- [ ] Every card and detail page shows type and lifecycle status.
- [ ] No client, testimonial, logo, award or result appears without a permission record.
- [ ] Case studies with no approved content show an honest empty state, not teasers.
- [ ] Withdrawn permission removes the case study within the agreed window and leaves no cached copy in the sitemap.
- [ ] Anonymised items do not reveal identity through images, metadata or slug.
- [ ] Detail pages work without 3D or AI.
- [ ] Both locales exist or the fallback is labelled.

## 21. Field contracts

**Project (TPL-004):** `name`, `slug`, `lifecycleStatus`, `projectType`
(engineered-solution | experiment | internal), `summary`, `problem`, `context`,
`approach`, `delivered[]`, `notDelivered[]`, `evidence[]` (with basis), `lessons`,
`divisions[]`, `industries[]`, `stack[]` (optional), `relatedProducts[]`,
`confidentiality`, `media[]`, `seoTitle`, `seoDescription`, `translationGroupId`,
`locale`.

**Case Study (TPL-005):** the above plus `clientDisplay` (approved name or
anonymised), `permissionRecordId`, `permissionExpiry`, `outcomes[]` with
`basis` (measured | modelled | estimated) and `source`, `testimonial` (only if
approved), `reviewDate`, and a mandatory `limits` section.

## Open questions

- Which projects may be public, anonymised or private? `[OWNER INPUT REQUIRED]`
- What is the reference format for permission records?
- Should case studies expire automatically at `permissionExpiry`? Recommended: flag for review, unpublish on expiry unless renewed.
- Does the owner want a separate "Engineered Solutions" label instead of Projects?

## Related documentation

- [Products pages](products.md) · [Research & Development](research-and-development.md) · [Industries pages](industries.md)
- [Content hierarchy](../content-hierarchy.md) · [Page inventory](../page-inventory.md)
- [Scope and boundaries](../../00-project-governance/scope-and-boundaries.md)
- [Documentation conventions](../../26-glossary-and-references/documentation-conventions.md)
