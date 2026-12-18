# Insights and Publications Pages Specification

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]`
**Audience:** design, engineering, content, SEO, analytics, accessibility, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-001, REQ-IA-002, REQ-SEO-003, REQ-SEO-004, REQ-CMS-002

---

## 1. Purpose

Specifies the Insights index (`/insights/`, PG-014), the Insight Article template
(TPL-006), the Publications index (`/publications/`, PG-015) and the Publication
detail template (TPL-007). These are the long-form evidence surfaces that connect
engineering, industries, research and products.

## 2. Scope

Covers editorial articles, announcements and research publications in English and
Sinhala. Author identities are owner facts `[OWNER INPUT REQUIRED: named authors]`;
until supplied, content is attributed to a role ("BEYO.ND Engineering") and never
to an invented person. Comments, newsletters and gated downloads are out of scope.

## 3. Page identities

| Field | PG-014 Insights | TPL-006 Article | PG-015 Publications | TPL-007 Publication |
| --- | --- | --- | --- | --- |
| URLs | `/insights/` · `/si/insights/` | `/insights/{article}/` · `/si/insights/{article}/` | `/publications/` · `/si/publications/` | `/publications/{publication}/` · `/si/publications/{publication}/` |
| Type / mode | Hub · Standard | Detail · Standard | Hub · Standard | Detail · Standard |
| Priority / phase | Must · Phase 1 | Must · Phase 1 | Must · Phase 1 | Must · Phase 1 |
| Indexability / control | Index · Hybrid | Index · Hybrid | Index · Hybrid | Index · Hybrid |
| Instances | One | CMS | One | CMS |

## 4. Purpose

**Insights:** give both business and technical readers useful thinking at a glance and a reason to return. **Article:** let the reader finish without friction, then go deeper. **Publications:** make research outputs readable and citable. **Publication detail:** provide abstract, authors, date and a stable citation before any download.

## 5. Target audience

Business decision-makers · technical evaluators · researchers · existing clients · journalists · Sinhala readers. Articles are tagged by audience but the same content is public to all.

## 6. User intent

"What are they thinking about now?" · "Can they explain this without jargon?" ·
"Is there evidence?" · "Can I cite this?" · "Is it available in Sinhala?"

## 7. Main message

BEYO.ND publishes what it learns: engineering reasoning, research notes and honest
experiments, in a form that is readable first and citable second.

## 8. Content hierarchy

| Priority | Insights index | Article | Publications index | Publication detail |
| --- | --- | --- | --- | --- |
| P0 | H1 + framing | H1, summary, author role, date | H1 + framing | H1, authors, date |
| P0 | Featured article | Body (680–720 px measure) | Publication list | Abstract |
| P1 | Topic filters | TOC (desktop) | Type/year filters | Citation + PDF |
| P1 | Latest grid | Related content | Research link | Related research |
| P1 | Series / announcements | Correction / update note | RSS | Related publications |
| P2 | Publications teaser | CTA | CTA | CTA |
| P2 | RSS | Language availability | | |

## 9. Page sections

| # | Insights | Control | # | Article | Control |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero + framing | CMS | 1 | Breadcrumb + title block | CMS |
| 2 | Featured | CMS | 2 | Summary + metadata | CMS |
| 3 | Topic filter | Taxonomy | 3 | TOC + body | CMS + code |
| 4 | Latest grid | CMS | 4 | Figures, tables, code, citations | CMS |
| 5 | Announcements | CMS | 5 | Share + cite | Code |
| 6 | Publications teaser | CMS refs | 6 | Correction / last reviewed | CMS |
| 7 | RSS + CTA | Code + CMS | 7 | Related | CMS refs |
| | | | 8 | CTA band | CMS |

Publications index: year/type filters, list with title, authors, date, format badges, research area, RSS. Publication detail: abstract, metadata, authors (roles/names only when supplied), download (PDF with accessible HTML first), citation block with copy, DOI only if real, licence `[OWNER INPUT REQUIRED]`, related research, CTA.

## 10. Navigation

Breadcrumb Home / Insights / {Article}; Home / Publications / {Publication}.
Topic tags filter within the index and cross-link to industries, divisions and
products. Articles link to related publications and vice versa. TOC is generated
from H2/H3 with `aria-current` on scroll. Footer global.

## 11. Interactions

- Filters update the URL when canonical; otherwise `noindex, follow`.
- Reading progress is not shown as a gimmick; a quiet TOC indicator is allowed.
- Share uses native share plus copy-link; no third-party tracking scripts by default.
- Citation copy button announces success and offers a plain-text fallback.
- PDFs open in a new tab with a warning; the HTML abstract is always available.
- Code blocks have copy buttons and accessible labels.
- Images are zoomable with keyboard and have captions.

## 12. 3D experiences

**None** on all four pages. Diagrams are SVG or static images with text
alternatives. An article may embed a link to a 3D experiment, but the article
never requires it and the link is clearly optional.

## 13. Character interactions

**None.** ORIN does not read articles aloud in Phase 1. If audio narration is added later, it must be opt-in, with a transcript and voice-consent rules, and the article must remain fully readable without it.

## 14. Calls to action

Insights: "Read the latest" · "Subscribe via RSS" · "Start a conversation".
Article: "Discuss this article" → `/contact/` · "Read related research".
Publications: "Read a publication" · "Explore research".
Publication: "Download PDF" · "Cite this" · "Discuss this research".

## 15. Responsive behaviour

Index grids 1 / 2 / 3 columns. Article measure 680–720 px at `lg`; margin rail collapses below `md`; tables scroll intentionally; code blocks scroll horizontally with a visible affordance. Long Sinhala articles use the tested font stack and 1.7–1.9 line height. 320 px safe.

## 16. Accessibility

One H1; heading hierarchy; skip link; TOC as navigation with current state; figures with alt text and captions; tables with headers; code with language labels; PDF has an accessible HTML equivalent; reading order is the source order; 200% zoom; contrast; language attributes in Sinhala articles.

## 17. SEO

| Item | Indexes | Templates |
| --- | --- | --- |
| Title pattern | `Insights & Engineering Writing \| BEYO.ND` · `Publications & Research Papers \| BEYO.ND` | `{Article title} \| BEYO.ND` · `{Publication title} – Publication \| BEYO.ND` |
| Meta description | Topics covered and who they help | Summary from the record; 140–160 characters |
| Schema | `CollectionPage` + `ItemList` + `BreadcrumbList` | `Article`/`BlogPosting` with real author and dates; `ScholarlyArticle` only for genuine scholarly publications |
| Canonical / hreflang | Self-canonical; paginated pages self-canonical | Self-canonical when published; `en`, `si`, `x-default` |
| Notes | RSS feed linked; no thin tag pages | No `AggregateRating`, no paywall markup, DOI only if real |

## 18. Analytics events

`page_view` · `article_view` {article, topics} · `reading_depth` {article, 25|50|75|100} ·
`topic_filter` {topic, result_count} · `share_click` {method} · `citation_copy` {publication} ·
`publication_download` {publication, format} · `related_click` {source, target} ·
`rss_click` · `cta_click` {cta_id, location} · `language_switch`.

## 19. Dependencies

Approved articles and publications · author roles or identities · taxonomy ·
media with alt text · PDF generation and accessibility check · citation metadata ·
RSS · Sinhala translation (article translation is per-item, not automatic) ·
review cadence (24 months).

## 20. Acceptance Criteria

- [ ] Every article has a visible author role or approved author, date and reading time.
- [ ] No article is machine-tagged with an audience claim it does not serve.
- [ ] Publications are readable as HTML before PDF.
- [ ] Citation data matches the PDF exactly.
- [ ] Tag pages are not thin duplicates; tags filter the index.
- [ ] Both locales exist or the fallback is labelled.
- [ ] No invented DOI, journal, licence or peer-review claim.

## 21. Field contracts

**Article:** `title`, `slug`, `summary`, `topics[]` (max 3), `authorRole` or
`author`, `publishedAt`, `updatedAt`, `readingTime`, `body`, `citations[]`,
`related[]`, `seoTitle`, `seoDescription`, `translationGroupId`, `locale`.
**Publication:** the above plus `publicationType`, `authors[]`, `doi` (optional),
`pdfAsset`, `citationText`, `license`, `researchProject`, `peerReviewStatus`
(only if true).

## Open questions

- Are named authors allowed publicly? `[OWNER INPUT REQUIRED]`
- Which licence applies to publications? `[OWNER INPUT REQUIRED: licence]`
- Should announcements have a separate index? Currently a filter within Insights.
- Is a newsletter planned? It is excluded until the owner provides a provider and consent flow.

## Related documentation

- [Research & Development](research-and-development.md) · [Products pages](products.md) · [Industries pages](industries.md)
- [Content hierarchy](../content-hierarchy.md) · [Page inventory](../page-inventory.md)
- [Documentation conventions](../../26-glossary-and-references/documentation-conventions.md)
- [Master requirements](../../MASTER_REQUIREMENTS.md)
