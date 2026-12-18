# Portfolio Content Model

**Status:** Proposed
**Owner:** Portfolio lead `[OWNER INPUT REQUIRED]`
**Audience:** content, engineering, CMS administrators, SEO, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRT-001, REQ-PRT-002, REQ-PRT-003, REQ-PRT-004, REQ-CMS-002

---

## 1. Purpose

Defines the portfolio data model so honesty, lifecycle status and publication
permission are enforced by the system, not remembered by an editor; it is the contract between editorial intent and the Payload CMS 3 schema on PostgreSQL.

## 2. Scope

Covers Project, Product, Research Experiment and Case Study items and their
shared fields. Detailed admin collections are listed in [CMS content models](../12-cms-and-administration/content-models.md);
page templates are described in [project presentation](project-presentation.md)
and [product presentation](product-presentation.md).

## 3. Design principles

1. **Permission is data, not an editorial promise.** A client-visible field is
   gated by a permission record with scope and expiry.
2. **Lifecycle is mandatory and validated.** No item exists without a status.
3. **Claims carry provenance.** Outcomes need a source and a basis.
4. **Localisation is paired.** English and Sinhala versions share one
   translation group.
5. **Advanced media is referenced and access is default-deny.** 3D scenes and
   demos are developer-controlled component keys; unset permission fields hide
   content.

## 4. Content types

| Type | Stream | Purpose | Client reference possible |
| --- | --- | --- | --- |
| Project | Engineered Solutions | A piece of engineering work | Yes, with permission |
| Product | BEYO.ND Products | An owned product or experience | No |
| Research Experiment | Research & Experiments | A study or prototype with findings | Rarely; permission required |
| Case Study | Engineered Solutions | A permissioned, outcome-bearing story tied to a project | Yes, with permission |

## 5. Field catalogue

| Group | Field | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| Identity | `title` | text (localised) | Yes | Max 80 characters |
| Identity | `slug` | slug | Yes | Unique per locale; never contains a client name unless approved |
| Identity | `summary` | textarea (localised) | Yes | 120–200 characters, no unverified claims |
| Classification | `stream` | enum | Yes | engineered-solutions, beyond-products, research-experiments |
| Classification | `itemType` | enum | Yes | project, product, research, case-study |
| Classification | `status` | enum | Yes | Concept, Research, Prototype, In Development, Released; change date drives review reminders |
| Narrative | `problem` | rich text (localised) | Yes | Plain-language business or user problem |
| Narrative | `approach` | rich text (localised) | Yes | Method, not just technology |
| Narrative | `whatWasBuilt` | rich text | Yes | Shipped, prototyped or conceptual |
| Narrative | `whatWasNotBuilt` | rich text | Yes | Explicit limits |
| Evidence | `outcomes[]` | array | No | `{statement, basis, sourceLabel, sourceUrl, approvedBy}` |
| Capabilities | `capabilities[]` | relationship | No | Published capability entries |
| Capabilities | `divisions[]` | relationship | No | Engineering Divisions |
| Technology | `technologies[]` | array | No | Name plus role; no client stack unless approved |
| Media | `architectureDiagrams[]` | array | No | `{key, altText, caption, isGeneric}` |
| Media | `demos[]` | array | No | `{key, demoType, statusLabel, transcript, fallbackImage}` |
| Media | `media[]` | relationship | No | Approved images and video with consent metadata |
| Client | `clientVisibility` | enum | Yes | named, anonymised, withheld |
| Client | `clientDisplayName` | text | Conditional | Required when visibility is named |
| Permission | `permissionRecordId` | text | Conditional | Required unless withheld |
| Permission | `permissionScope` | textarea | Conditional | What may be shown |
| Permission | `permissionExpiry` | date | Conditional | Automatic review flag |
| Relations | `relatedItems[]` | relationship | No | Projects, products, research, insights |
| SEO | `seoTitle`, `seoDescription` | text | Yes | Per locale; no status inflation |
| SEO | `schemaType` | enum | Yes | WebPage default; Product only when Released |
| Translation | `translationGroupId` | text | Yes | Shared across locales |
| Translation | `locale` | enum | Yes | en, si |
| Governance | `reviewDate` | date | Yes | Max 6 months ahead; a responsible internal role is assigned |

## 6. Schema sketch

```jsonc
{
  "slug": "order-throughput-platform",
  "translationGroupId": "tg_01HX...",
  "locale": "en",
  "itemType": "project",
  "stream": "engineered-solutions",
  "status": "In Development",
  "title": "Order throughput platform",
  "summary": "An order handling platform for a distribution workflow.",
  "problem": "Manual order handling created delays and duplicate records.",
  "approach": "Event-driven intake, idempotent processing, operator review queue.",
  "whatWasBuilt": "A working processing pipeline and an operator console.",
  "whatWasNotBuilt": "No customer billing integration; no production rollout claim.",
  "outcomes": [],
  "clientVisibility": "anonymised",
  "permissionRecordId": "PR-2026-014",
  "permissionScope": "Anonymised description and generic architecture only.",
  "permissionExpiry": "2027-12-31",
  "architectureDiagrams": [{ "key": "generic-event-pipeline", "altText": "Generic event pipeline diagram", "isGeneric": true }],
  "demos": [],
  "reviewDate": "2027-03-18"
}
```

## 7. Validation rules

| Rule | Enforcement | Message |
| --- | --- | --- |
| Status is one of five values | Schema enum + required | "Select a lifecycle status." |
| Named client requires valid permission | Conditional + publish validation | "A valid, unexpired permission record is required to name a client." |
| Released items state availability | Custom check | "Released items must describe availability and support." |
| Outcome claims require basis, source and a non-Concept status | Array + cross-field validation | "Every outcome needs a basis and source; Concepts cannot claim outcomes." |
| Demo and diagram keys exist in the component registry | Reference check | "Unknown demo key." |
| Alt text on every image and diagram | Required when media present | "Alt text is required." |

## 8. Localisation

Localised: `title`, `summary`, `problem`, `approach`, `whatWasBuilt`,
`whatWasNotBuilt`, SEO fields, captions and alt text. Shared: relationships,
`stream`, `status`, `permission*`, `translationGroupId`. Slugs may differ only
where transliteration requires it; missing Sinhala shows a visible language notice.

## 9. Versioning and review

Payload versions retain every change with author and timestamp. Publishing
creates a named version; a review job flags passed `reviewDate`s and expired permissions block re-publication.

## 10. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Permission fields bypassed by API | Unauthorised disclosure | Access control at field and query level, tests |
| Editors paste client data into free text | NDA breach | Guidance, review checklist, redaction workflow |
| Stale status or translation drift | Misleading claims | Review reminders, publish-time checks, paired workflow |

## 11. Acceptance criteria

- [ ] Every field in this document exists in the CMS with matching access rules, and publishing a named client without a permission record is impossible.
- [ ] An expired permission record blocks publication.
- [ ] Outcome entries cannot be saved without basis and source.
- [ ] Both locales are paired through one translation group.
- [ ] The public API never returns internal notes or withheld client fields.

## 12. Related documentation

- [Portfolio strategy](portfolio-strategy.md)
- [Project presentation](project-presentation.md)
- [Case study framework](case-study-framework.md)
- [Confidentiality rules](confidentiality-rules.md)
- [CMS content models](../12-cms-and-administration/content-models.md)
