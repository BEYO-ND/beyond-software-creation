# Content strategy

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** content authors, SEO specialists, product owners
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEO-001, REQ-SEO-004, REQ-CMS-002, REQ-SEO-005

## 1. Purpose

This document defines the content types and their SEO role: landing, industry, product, research, insights, publications and experiences, plus the topic cluster map and internal linking rules.

## 2. Scope

Covers content strategy for public pages in both languages. Translation rules are in `17-internationalization/translation-workflows.md`.

## 3. Content types and SEO role

| Content type | SEO role |
| --- | --- |
| Landing | Entry pages; navigation and intent |
| Industry | Cluster support; extensible via CMS |
| Product | Product pages with phase status and offers where valid |
| Research | Evidence for research cluster; datasets and articles |
| Insights | Analysis and interpretation content |
| Publications | Author/date metadata for Article structured data |
| Experiences | Original interactive concepts; non-3D fallback required |

## 4. Topic cluster map

- Engineering publications cluster: hub plus detail pages.
- Research cluster: hub plus research and dataset pages.
- Industry cluster: extensible industry list via CMS.
- Product cluster: product pages connected to company pages.
- Experience cluster: experiences linked from their domain pages.

## 5. Internal linking rules

- Every page links to its cluster hub.
- Hub links to detail pages; detail pages link back to hub.
- No orphaned pages; no links that depend on JavaScript.

## 6. Canonical per locale

- Canonical per locale as specified in `17-internationalization/multilingual-seo.md`.

## 7. Content equivalence tracking

- Content equivalence between languages is tracked in the CMS translation status (see `12-cms-and-administration/content-models.md`).
- Missing Sinhala falls back to English with a notice.

## 8. Risks

- Duplicate content across locales; mitigated by canonical and hreflang.
- Orphaned cluster pages; mitigated by internal linking rules.

## 9. Acceptance criteria

- [ ] Every content type has a defined SEO role.
- [ ] Topic clusters are mapped before content volume grows.

## 10. Related documentation

- `18-seo-and-discoverability/seo-strategy.md`
- `17-internationalization/multilingual-seo.md`
- `12-cms-and-administration/content-models.md`
- `04-information-architecture/page-inventory.md`

## 11. Additional requirements

- [ ] The topic cluster map is maintained as a living document as content is added.
- [ ] Content equivalence is tracked for every content type.
