# Content Hierarchy

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]` · IA lead
**Audience:** content, design, CMS implementers, SEO, analytics, engineering
**Last updated:** 2026-12-18
**Related requirements:** REQ-CMS-002, REQ-I18N-004, REQ-PRT-001, REQ-PRT-002, REQ-PRT-004, REQ-SEO-004

---

## 1. Purpose

Defines what content exists on the BEYO.ND website, how it is typed, related,
tagged, translated, published and retired. The sitemap arranges URLs; this
document arranges meaning.

## 2. Scope

Covers public editorial content and its metadata. It does not define the CMS UI,
RBAC or audit logs (administration documentation), nor form submission storage
(enquiry and CRM documentation). Enquiries appear only as a private content type
at the boundary.

## 3. Design principles

1. **One entity, one record, many views.** A division or industry is entered once and referenced everywhere, never copy-pasted.
2. **Structured before free text.** Relations, statuses and taxonomy are fields, not sentences.
3. **Status is content.** Lifecycle status travels with every card, detail page and search result.
4. **Bilingual from birth.** Every record belongs to a translation group from creation, even if Sinhala arrives later.
5. **Private by default.** Unpublished, confidential and client content is not reachable without an explicit publication decision.

## 4. Content types

| ID | Type | Examples | Public | Primary template |
| --- | --- | --- | --- | --- |
| CT-01 | Page | Home, Philosophy, Contact | Yes | Static page |
| CT-02 | Engineering Division | Enterprise Software (proposed) | Yes | TPL-001 |
| CT-03 | Capability | A named engineering ability inside a division | Yes (as section) | TPL-001 |
| CT-04 | Industry | Healthcare, Hospitality & tourism | Yes | TPL-002 |
| CT-05 | Product | BEYO.ND product or platform | Yes when published | TPL-003 |
| CT-06 | Project | Engineered solution or experiment | Yes when published | TPL-004 |
| CT-07 | Case Study | Permissioned outcome story | Yes when approved | TPL-005 |
| CT-08 | Research Project | Active or completed research thread | Yes | PG-010 |
| CT-09 | Publication | Paper, report or technical note | Yes | TPL-007 |
| CT-10 | Insight Article | Engineering article, explainer | Yes | TPL-006 |
| CT-11 | Announcement | Company or release news | Yes | TPL-006 variant |
| CT-12 | Experience | Systems Thinking, Capability Universe | Yes | PG-012 or page |
| CT-13 | AI Tool Definition | Assessment, Concept Generator, Estimator, Discovery | Yes | PG-017 to PG-020 |
| CT-14 | Media Asset | Image, video, PDF, 3D asset | Via parent | – |
| CT-15 | Glossary Term | Dimension, Capability, Preliminary | Yes (contextual) | Inline / tooltip |
| CT-16 | Legal Document | Privacy, Terms | Yes | PG-026, PG-027 |
| CT-17 | Enquiry | Submitted project request | **No** | Private CRM |
| CT-18 | Redirect | Legacy or renamed URL mapping | – | Redirect map |

Definitions for every term live in the glossary. Portfolio items (CT-05 to
CT-08) always carry one lifecycle status: Concept, Research, Prototype, In
Development or Released.

## 5. Taxonomy

| ID | Vocabulary | Values source | Multi-select | Public | Notes |
| --- | --- | --- | --- | --- | --- |
| TX-01 | Engineering Division | CT-02 records | Yes | Yes | Primary division + related divisions |
| TX-02 | Capability | CT-03 records | Yes | Yes | Max 5 per product/project card |
| TX-03 | Industry | CT-04 records | Yes | Yes | Extensible via CMS |
| TX-04 | Product | CT-05 records | Yes | Yes | Reference, not text |
| TX-05 | Research Theme | Controlled list | Yes | Yes | Owned by research lead |
| TX-06 | Publication Type | Paper, report, note, dataset | No | Yes | Controlled list |
| TX-07 | Insight Topic | Controlled list | Yes | Yes | Max 3 per article |
| TX-08 | Experience Category | Simulation, exploration, conversation, visualisation | Yes | Yes | For CT-12 |
| TX-09 | Audience | Business, technical, researcher, client, public | Yes | No | Internal routing and analytics only |
| TX-10 | Technology | Controlled list | Yes | Optional | Shown only when it adds meaning |
| TX-11 | Lifecycle Status | Concept, Research, Prototype, In Development, Released | No | Yes | Mandatory for CT-05 to CT-08 |
| TX-12 | Region Relevance | Sri Lanka, international, both | Yes | Optional | Supports equal market treatment |

Rules: public tags come from controlled vocabularies only; free-text keywords
stay internal as search synonyms; every term has English and Sinhala labels with
a stable English slug; terms are retired, never deleted while referenced.

## 6. Relationships

| From | Relation | To | Cardinality | Enforcement |
| --- | --- | --- | --- | --- |
| Division | owns | Capability | 1:N | A capability has one primary division |
| Division | relevant to | Industry | M:N | Referenced from both sides |
| Capability | applies in | Industry | M:N | Optional |
| Product | built from | Capability | M:N | At least one for published products |
| Product | owned by | Division | N:1 | Required |
| Project | framed in | Industry | M:N | Optional but recommended |
| Project | delivered by | Division | M:N | At least one |
| Project | relates to | Product | M:N | Optional |
| Case Study | publishes | Project | N:1 | Requires permission record |
| Research Project | explores | Division, Industry | M:N | At least one division |
| Research Project | produces | Publication | 1:N | Optional |
| Publication | authored in | Research Project | N:1 | Optional |
| Insight Article | tagged | Insight Topic, Division, Industry | M:N | Max 3 topics |
| Insight Article | references | Product, Project, Publication | M:N | Optional |
| Experience | explores | Division, Industry | M:N | Optional |
| AI Tool | implements | Capability | M:N | Required |
| Media Asset | used by | Any public type | M:N | Alt text per locale |

```mermaid
erDiagram
  TRANSLATION_GROUP ||--o{ CONTENT_ITEM : groups
  ENGINEERING_DIVISION ||--o{ CAPABILITY : owns
  ENGINEERING_DIVISION }o--o{ INDUSTRY : relevant_to
  CAPABILITY }o--o{ INDUSTRY : applies_in
  PRODUCT }o--o{ CAPABILITY : built_from
  PROJECT }o--o{ INDUSTRY : framed_in
  PROJECT }o--o{ ENGINEERING_DIVISION : delivered_by
  PROJECT ||--o{ CASE_STUDY : may_publish
  RESEARCH_PROJECT ||--o{ PUBLICATION : produces
  INSIGHT_ARTICLE }o--o{ INSIGHT_TOPIC : tagged
  EXPERIENCE }o--o{ ENGINEERING_DIVISION : explores
  MEDIA_ASSET }o--o{ CONTENT_ITEM : illustrates
```

## 7. Tagging rules

- Apply the smallest useful set: relevance over quantity.
- Every tag on a published page must resolve to a published or explicitly planned entity; dangling references block publication.
- Tags drive related-content rails (3–5 items), search filters and topic clusters.
- Synonyms (for example "hotel" for "hospitality") live in the taxonomy record for search, not as extra tags.
- No tags for clients, people, awards or unapproved claims.
- Re-tagging is a content change with an audit entry, not a silent edit.

## 8. Metadata model

| Group | Fields | Required |
| --- | --- | --- |
| Identity | `id` (UUID), `contentType`, `slug`, `locale`, `translationGroupId`, `version` | Yes |
| Editorial | `title`, `summary`, `hero`, `body`, `authorRole` (never a fake person), `reviewer`, `publishedAt`, `updatedAt`, `reviewDueAt` | Yes |
| SEO | `seoTitle` (≤ 60), `seoDescription` (140–160), `ogImage`, `robots`, `schemaType`, `canonicalOverride` (exception only) | Yes |
| Relations | `parent`, `breadcrumbParent`, taxonomy references, related content | Per type |
| Status | `editorialState`, `lifecycleStatus` (portfolio), `confidentiality`, `publicationPermission`, `takedownReason` | Per type |
| Media | `heroAsset`, `ogAsset`, `altText` per locale, `caption`, `credit` | When media exists |
| Trust | `citations[]`, `aiAssisted` (true/false + disclosure), `legalReviewDate`, `accessibilityCheck` | Where applicable |
| Redirects | `redirectFrom[]` | When renamed |

Titles and descriptions are unique per page. No metadata field stores personal data about a visitor.

## 9. Translation relationships

1. Every item has one `translationGroupId`; each locale is a separate record with its own editorial state.
2. Per-locale state: `Missing` → `Machine draft` → `Human review` → `Approved` → `Published`; `Outdated` when the source changes materially.
3. Machine translation is never published as final (REQ-I18N-003). A native Sinhala reviewer is required.
4. `hreflang` alternates are emitted only for pairs that are both Published and Approved; `x-default` points to English.
5. Media is shared by reference; alt text, captions and transcripts are localised.
6. Numbers, dates and currency follow the locale; English technical terms in Sinhala text are wrapped in `lang="en"`.
7. Glossary terms and product names keep consistent translations across the site.
8. When the English source changes, the Sinhala record is flagged `Outdated`: it stays live with a "last reviewed" note unless the change is legally significant, in which case it is unpublished until reviewed.

## 10. Content lifecycle

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> InReview : editor completes
  InReview --> Approved : bilingual + SEO + a11y checks
  Approved --> Scheduled : date set
  Scheduled --> Published : time reached
  Published --> Updated : source changed
  Updated --> InReview : re-review
  Published --> Deprecated : superseded
  Deprecated --> Archived : retention reached
  InReview --> Draft : changes requested
  Published --> Unpublished : takedown with reason
  Unpublished --> Archived
  Archived --> [*]
```

| Gate | Applies to | Evidence |
| --- | --- | --- |
| Editorial review | All | Reviewer recorded |
| Native Sinhala review | All `/si/` pages | Reviewer recorded |
| Claims and facts check | All public claims | Owner approval for owner facts |
| Publication permission | Case studies, named projects, logos | Written permission record |
| Legal review | Legal, privacy, AI, security pages | Counsel sign-off `[OWNER INPUT REQUIRED]` |
| Accessibility check | All templates | axe + manual checklist |
| SEO check | All pages | Metadata, canonical, schema test |
| Security review | Forms, AI tools, uploads | Threat model reference |

Review cadence (proposed): Home 3 months · Divisions 6 · Industries 12 ·
Products 3 · Projects and case studies 12 (or at permission expiry) · Research 12 ·
Publications 24 · Insights 24 · AI tools 6 · Legal 12 or on law change ·
Security 6 · Accessibility 12 · Contact 6 · Portal entry 12.

Archived content leaves the sitemap, redirects or returns 410, and stays in the CMS for audit.

## 11. Open questions

- Localised Sinhala slugs versus shared English slugs (`[DECISION PENDING]`).
- Whether Announcements deserve their own section or remain under Insights.
- Final product and project names `[OWNER INPUT REQUIRED]`.
- Retention periods for archived content and media.

## Related documentation

- [Sitemap](sitemap.md)
- [Page inventory](page-inventory.md)
- [Navigation system](navigation-system.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
- [Industry strategy](../01-business-strategy/industry-strategy.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
