# Content Models

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]`
**Audience:** engineering, content, CMS administrators, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-CMS-001, REQ-CMS-002, REQ-I18N-004, REQ-BUS-005

---

## 1. Purpose

Defines the Payload CMS collections and globals, their key fields, relationships,
localisation and access rules. Portfolio-specific fields live in [portfolio content model](../11-portfolio-and-products/portfolio-content-model.md).

## 2. Scope

Covers editorial collections and globals stored in PostgreSQL. Media is described
in [media management](media-management.md), workflow in [publishing workflows](publishing-workflows.md)
and permissions in [RBAC](rbac.md). No production content exists; business content is owner-supplied.

## 3. Modelling principles

1. One purpose per collection; shared behaviour through reusable field groups.
2. Localised fields only where a human translates them.
3. Relationships over duplicated text, with publish-state filtering on read.
4. Default-deny access at collection, field and row level.
5. Validation lives in schema and workflow; every public collection carries SEO fields, a translation group and a review date.

## 4. Collection catalogue

| Collection | Purpose | Localised | Key relationships | Public read |
| --- | --- | --- | --- | --- |
| Pages | Static and composed pages | Yes | Media, SEO, Navigation | Published only |
| Engineering Divisions | Capability groupings | Yes | Capabilities, Projects | Published only |
| Capabilities | Documented engineering abilities | Yes | Divisions, Industries, Products | Published only |
| Industries | Sector experience pages | Yes | Capabilities, Projects | Published only |
| Products | Owned products and experiences | Yes | Media, Projects, Research | Published only |
| Projects | Portfolio projects | Yes | Divisions, Industries, Products | Published only |
| Case Studies | Permissioned client stories | Yes | Project, permission fields | Approved and published |
| Research | Research notes and experiments | Yes | Projects, Publications | Published only |
| Publications | Papers, reports, long-form documents | Yes | Research, Media | Published only |
| Insights | Articles and commentary | Yes | Capabilities, Industries | Published only |
| Announcements | News and company updates | Yes | Products, Publications | Published only |
| Experiences | Interactive concepts | Yes | AI Features, Media | Published only |
| AI Features | AI laboratory entries | Yes | Experiences, Capabilities | Published only |
| Media | Images, video, documents | Metadata localised | Used everywhere | Per file access |
| Team | Owner-supplied people data | Minimal | Divisions | Only if approved |
| Testimonials | Real, approved quotes only | Yes | Projects, Case Studies | Approved only |
| Redirects | URL redirect rules | No | Pages | Redirect only |
| Translations | Locale pairing and status | Yes | All localised collections | Internal |

## 5. Globals

| Global | Fields | Notes |
| --- | --- | --- |
| Settings | Company facts, contact details, social links, legal details | Owner facts only; unknown values stay empty with an owner marker |
| Navigation | Header, footer, utility menus, locale variants | Ordered links to published pages |
| SEO defaults | Title suffix, description, social image, robots defaults | Per-locale |
| Consent and legal | Privacy version, terms version, contact for data requests | Owner and legal input required |

## 6. Shared field groups

Every public entry includes identity/SEO fields (`title`, `slug` unique per locale,
`summary`, `seoTitle`, `seoDescription`, `canonicalOverride`, `robots`, `socialImage`),
workflow and translation fields (`status`, `publishedAt`, `reviewDate`, `versionLabel`,
`translationGroupId`, `locale`) plus private `internalNotes` and `permissionLevel`.

## 7. Collection details

- **Pages:** `pageType`, `layout[]` blocks (hero, rich text, card grid, CTA, portfolio rail, FAQ, media), `breadcrumbLabel`, `navigationRefs[]`; no arbitrary HTML.
- **Engineering Divisions:** `name`, `slug`, `summary`, `capabilities[]`, `relatedProjects[]`, `heroMedia`, `positioning`.
- **Capabilities:** `name`, `slug`, `division`, `problemSolved`, `method`, `relatedIndustries[]`, `evidenceItems[]` (published only).
- **Industries:** `name`, `slug`, `summary`, `capabilities[]`, `exampleProblems[]`, `relatedProjects[]` (permission-filtered).
- **Products:** per [product presentation](../11-portfolio-and-products/product-presentation.md): `lifecycleStatus`, `whatItDoes`, `whatItDoesNot`, `audience`, `notFor`, `availability`, `pricing` (owner-supplied only), `demoKey`, `documentationLinks[]`.
- **Projects:** per [portfolio content model](../11-portfolio-and-products/portfolio-content-model.md), including `clientVisibility`, `permissionRecordId`, `permissionExpiry`, `outcomes[]` with basis and source.
- **Case Studies:** Project plus `clientDisplay`, `permissionScope`, `testimonialRef`, `approvedVersionId`; publishing is blocked without a valid permission record.
- **Research and Publications:** `researchQuestion`, `method`, `findings`, `limitations`, `files[]`, `citation`, `doi` or external identifier only when real.
- **Insights and Announcements:** `body` (restricted rich text), `topics[]`, `relatedEntries[]`, `authorRef`, `publishedAt`, `expiryDate` for time-bound news.
- **Experiences and AI Features:** `conceptStatus`, `problem`, `interactionNotes`, `demoKey`, `aiBoundaries`, `humanReviewNotes`; advanced code remains referenced, not editable.
- **Media:** `file`, `mimeType`, `altText` (required for images), `caption`, `credit`, `rights`, `consentRecordId`, `containsPersonalData`, `private` flag; 3D assets are not stored here.
- **Team:** owner-supplied people only: `name`, `role`, `bio`, `photo`, `consentRecordId`; no invented leadership, empty until supplied.
- **Testimonials:** `quote`, `attribution`, `role`, `organisation`, `consentRecordId`, `relatedItem`; real, approved quotes only, ships empty.
- **Redirects:** `from`, `to`, `statusCode` (301/302), `expiresAt`.
- **Translations:** `translationGroupId`, `sourceLocale`, `targetLocale`, `state` (missing, draft, machine-draft, human-reviewed, published), `reviewer`.

## 8. Relationships

```mermaid
erDiagram
    DIVISIONS ||--o{ CAPABILITIES : groups
    CAPABILITIES }o--o{ INDUSTRIES : applies_to
    PROJECTS }o--o{ CAPABILITIES : demonstrates
    PROJECTS }o--o{ PRODUCTS : relates_to
    PROJECTS ||--o| CASE_STUDIES : may_become
    RESEARCH }o--o{ PROJECTS : informs
    PUBLICATIONS }o--o{ RESEARCH : publishes
    MEDIA }o--o{ PAGES : used_by
```

Relationship reads filter to published, permission-cleared entries for the public API; admin users see more according to role.

## 9. Localisation

- Localised: narrative text, titles, summaries, SEO fields, alt text, navigation labels and approved testimonial translations.
- Shared: relationships, status, dates, permission records, lifecycle, IDs. English is required first; Sinhala is tracked through Translations.
- Locale fallback is explicit and visible, never silent.

## 10. Validation rules

| Rule | Applies to |
| --- | --- |
| Slug matches `^[a-z0-9]+(?:-[a-z0-9]+)*$` and is unique per locale | All public collections |
| Lifecycle status required | Products, Projects, Research, Experiences |
| Permission record required for named clients | Projects, Case Studies, Testimonials |
| Alt text required for images | Media |
| Review date within six months | All public collections |
| No internal notes in public API output | All collections |
| Team and Testimonial entries require consent metadata | Team, Testimonials |

## 11. Access

Public read is limited to published entries; create and update are role-based and delete is administrator-only.
Permission fields, internal notes and consent records are admin-only, and locale/permission filters apply to API queries.
Rules are tested on both REST and GraphQL surfaces.

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Too many collections slow delivery | Scope creep | Phase collections; only Phase 1 sets are mandatory |
| Relationship leaks unpublished content | Premature disclosure | Publish-state filtering in access layer |
| Localised field misuse and owner data modelled early | Inconsistent content or rework | Translation validation; minimal Team global extended when supplied |

## 13. Acceptance criteria

- [ ] Every listed collection and global exists with documented fields.
- [ ] Public read access returns published, permission-cleared entries only.
- [ ] Localised and shared fields match this specification, and validation rules are enforced server-side.
- [ ] Media alt text and consent metadata are mandatory where specified.
- [ ] Testimonials and Team remain empty until real, approved data exists.

## 14. Related documentation

- [CMS requirements](cms-requirements.md)
- [Publishing workflows](publishing-workflows.md)
- [RBAC](rbac.md)
- [Portfolio content model](../11-portfolio-and-products/portfolio-content-model.md)
- [ADR-004: CMS](../15-technical-architecture/architecture-decision-records/ADR-004-cms.md)
