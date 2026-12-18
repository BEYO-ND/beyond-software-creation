# Content Operations

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]`
**Audience:** editors, translators, marketing, product, research
**Last updated:** 2026-12-18
**Related requirements:** REQ-CMS-002, REQ-I18N-004, REQ-SEO-004

---

## 1. Purpose

How BEYO.ND content is planned, written, translated, reviewed, published,
measured and retired in both English and Sinhala without losing quality or
factual integrity.

## 2. Scope

Editorial content in the CMS: pages, insights, publications, research,
products, projects, industry pages, announcements, media and metadata. Brand
assets are covered by the brand inventory; legal text by privacy requirements.

## 3. Roles

| Role | Responsibility |
| --- | --- |
| Content owner | Editorial direction and final approval `[OWNER INPUT REQUIRED]` |
| Author | Drafts in English |
| Technical reviewer | Verifies engineering claims |
| Fact checker | Confirms company facts against the owner register |
| Translator | Produces Sinhala drafts |
| Sinhala reviewer | Native quality review; mandatory before publish |
| Publisher | Schedules and publishes |
| SEO reviewer | Metadata and internal links |

Until named, `[OWNER INPUT REQUIRED]` applies.

## 4. Content lifecycle

```
Idea → Brief → Draft (EN) → Technical/fact review → Copy edit
     → Translation (SI) → Sinhala review → SEO metadata
     → Approval → Scheduled → Published → Measured → Updated/Archived
```

Rules:

- No content is published in Sinhala without native review.
- Machine translation may appear only as a draft.
- Claims about the company require evidence or owner approval.
- Portfolio items require publication permission (see
  [confidentiality](../11-portfolio-and-products/confidentiality-rules.md)).
- AI-generated content is reviewed by a human before publishing.

## 5. Content briefs

Every substantial piece starts with a brief:

- Audience and intent.
- Primary message and CTA.
- Outline and internal links.
- Required facts and sources.
- SEO target (topic, not keyword stuffing).
- Translation notes (terms that stay in English).
- Success measure.

## 6. Publishing cadence

Proposed, pending owner confirmation:

| Type | Cadence |
| --- | --- |
| Engineering insight | 2–4 per month |
| Research note | Monthly |
| Publication | When approved |
| Product update | When released |
| Announcement | As needed |
| Industry page update | Quarterly |

Cadence is a quality guardrail, not a quota: nothing is published merely to
fill the calendar.

## 7. Bilingual operations

- English is the source language.
- Sinhala is a first-class reading experience, not a word-for-word mirror.
- Content equivalence is tracked per document (`si` status: missing, draft,
  reviewed, published, outdated).
- Language-specific metadata and URLs are maintained.
- Sinhala reviewers own terminology and tone; the glossary records agreed terms.
- Fallback: if Sinhala is missing, the page may show an English-notice only if
  the page is configured to allow it; otherwise it is not published in `/si/`
  navigation.

Details: [translation workflows](../17-internationalization/translation-workflows.md).

## 8. Media operations

- Alt text is mandatory for meaningful images; empty alt for decorative.
- Consent records accompany people's photographs.
- EXIF is stripped on upload.
- File names are descriptive.
- Video needs captions and transcripts.
- 3D/media assets are versioned.

## 9. SEO operations

- Each page has a unique title and description per locale.
- Canonical and alternates are correct.
- Internal links are purposeful.
- Structured data is valid.
- Redirect map is maintained for removed pages.
- Search monitoring is reviewed monthly.

## 10. Quality checklist (pre-publish)

- [ ] Factually accurate, no invented claims.
- [ ] Audience and intent clear.
- [ ] Headings hierarchical.
- [ ] Links work and are descriptive.
- [ ] Alt text/captions present.
- [ ] Metadata unique and within length.
- [ ] English and Sinhala reviewed (if publishing `si`).
- [ ] Privacy reviewed if personal data is mentioned.
- [ ] Owner approval for sensitive claims.
- [ ] Analytics goal identified.

## 11. Archival and corrections

- Content is archived, not silently deleted; archive URLs redirect where useful.
- Corrections are dated and visible for substantive changes.
- Deprecated technical statements get an editor's note.
- A takedown request from a client is actioned within the agreed window
  `[OWNER INPUT REQUIRED]`.

## 12. Emergency unpublish

1. Publisher or admin unpublishes.
2. Page returns 410/302 to a relevant hub (documented per case).
3. Sitemap updates automatically.
4. Owner is notified.
5. Reason is recorded in the audit log and incident tracker.

## 13. Measurement

- Plausible page and event data.
- Search Console queries.
- Translation coverage.
- Content freshness (age since update).
- Enquiry attribution where privacy permits.

## 14. Risks

| Risk | Mitigation |
| --- | --- |
| Sinhala falls behind English | Equivalence dashboard, publication gate |
| Thin SEO content | Editorial brief and review |
| Unverified claims | Fact-check against owner register |
| Stale technical content | Review dates, archive policy |
| Editorial bottleneck | Multiple trained publishers |

## 15. Acceptance criteria

- [ ] Roles filled.
- [ ] Briefs and checklists adopted.
- [ ] Translation status is visible in the CMS.
- [ ] First 90-day cadence reviewed with the owner.

## Related documents

- [CMS requirements](../12-cms-and-administration/cms-requirements.md)
- [Publishing workflows](../12-cms-and-administration/publishing-workflows.md)
- [Content strategy](../18-seo-and-discoverability/content-strategy.md)
- [Translation workflows](../17-internationalization/translation-workflows.md)
