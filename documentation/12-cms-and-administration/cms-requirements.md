# CMS Requirements

**Status:** Proposed
**Owner:** Content lead `[OWNER INPUT REQUIRED]`
**Audience:** content, engineering, administration, QA, accessibility
**Last updated:** 2026-12-18
**Related requirements:** REQ-CMS-001, REQ-CMS-002, REQ-CMS-003, REQ-CMS-004, REQ-I18N-004, REQ-A11Y-001

---

## 1. Purpose

States what the content management system must do for BEYO.ND editors and
administrators. It is the requirement layer above the concrete collections in
[content models](content-models.md) and the state machine in
[publishing workflows](publishing-workflows.md).

## 2. Scope

Covers the editorial and administrative capabilities of Payload CMS 3 embedded
in the Next.js application, backed by PostgreSQL and S3-compatible storage.
It does not cover public page design or AI systems. The CMS decision is recorded
in [ADR-004](../15-technical-architecture/architecture-decision-records/ADR-004-cms.md).

## 3. Editorial needs

| Need | Requirement | Priority |
| --- | --- | --- |
| Safe editing | Structured fields, validation, no arbitrary HTML injection | Must |
| Clarity | Field help, character guidance, preview of public rendering | Must |
| Speed | Create and publish a routine page in under 15 minutes | Must |
| Control | Draft, review, approve, schedule and archive | Must |
| Reversibility | Version history with restore and diff | Must |
| Language | English and Sinhala as paired entries | Must |
| Media | Upload, crop, alt text and consent metadata | Must |

## 4. Content types

The CMS manages Pages, Engineering Divisions, Capabilities, Industries,
Products, Projects, Case Studies, Research, Publications, Insights,
Announcements, Experiences, AI Features, Media, Team (owner data only),
Testimonials (only when real), Settings, Navigation, SEO defaults, Redirects and
Translations. Each is defined in [content models](content-models.md). Advanced
3D scenes and interactive code components remain developer-controlled and are
referenced by key rather than edited visually (REQ-CMS-001).

## 5. Bilingual content

- Every localised collection uses Payload's localised fields with `en` and `si`; entries are linked by a translation group.
- One locale may be published while the other is pending, with a visible fallback notice on the public site.
- Sinhala cannot be machine-translated as final content (REQ-I18N-003); a status field tracks missing, draft, reviewed and published.
- Slugs, SEO metadata, media alt text and captions are localised and validated independently.

## 6. Workflows

Draft → review → approved → scheduled → published → archived, with role-gated
transitions, preview at each stage and an emergency unpublish path. Detailed
transitions live in [publishing workflows](publishing-workflows.md).

## 7. Roles

Granular RBAC with seven predefined roles plus custom roles, least privilege,
segregation of duties and MFA for privileged accounts (REQ-CMS-003/004). See [RBAC](rbac.md).

## 8. Scheduling

Editors can schedule publication and expiry with timezone awareness
(Asia/Colombo display, UTC storage); jobs are idempotent, retried and audited.
A page cannot publish before its permission or embargo date.

## 9. Preview

- Draft preview in both locales renders the real frontend, with shareable, expiring links for reviewers without an account.
- Preview URLs are `noindex` and blocked from search engines.
- Permissioned preview shows redacted fields exactly as they would be public.

## 10. Revisions

Every save creates a version with author and timestamp. Editors can compare
versions, restore a prior version as a new draft and label a release; published versions are never discarded.

## 11. Media

Editorial images, video and documents require alt text, consent metadata and
rights information. Transformations generate AVIF and WebP variants; private
files use signed URLs. 3D assets are excluded (see [media management](media-management.md)).

## 12. SEO

Localised titles, descriptions, canonical overrides, social preview images,
robots controls, structured-data type and redirects are editable per entry.
Defaults live in global SEO settings. Validation warns on missing or duplicated
metadata. The public site generates hreflang and sitemaps from published entries.

## 13. Search

Administrators can search by title, body, collection, status, locale and author.
The CMS search never exposes unpublished or restricted entries to unauthorised roles.

## 14. Performance

Routine admin interactions respond within one second on a normal connection.
Lists are paginated and indexed; large media is processed asynchronously with
progress feedback. The admin remains usable on a mid-range laptop and a tablet.

## 15. Accessibility (admin)

The administration interface targets WCAG 2.2 AA: keyboard operation, visible
focus, labelled form controls, error identification, no colour-only status,
zoom support and screen-reader announcements for workflow changes. Third-party
admin components are evaluated against the same bar.

## 16. Integrations

Email notifications, enquiry/CRM hand-off, analytics consent, translation
management, virus scanning and the S3/CDN pipeline integrate through documented
interfaces; provider failures must not block saving content.

## 17. Audit

Authentication, content changes, publication, permission changes, exports, deletions and admin access are logged immutably (see [audit logging](audit-logging.md)).

## 18. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Over-customised admin becomes unmaintainable | Upgrade pain | Prefer configuration over forks, pin versions |
| Editors bypass workflow through Super Administrator | Governance failure | Segregation of duties, audit review |
| Large media degrades admin | Poor adoption | Limits, async processing, external storage |
| Scheduled job failure | Late or missed publication | Retries, alerts, manual override with audit |

## 19. Acceptance criteria

- [ ] All listed collections exist with localised fields and access rules.
- [ ] A page can move draft to published only through the defined transitions.
- [ ] Preview matches public rendering in both locales, and versions can be compared and restored.
- [ ] MFA is enforced for privileged roles, and admin workflows pass keyboard and screen-reader checks.
- [ ] Audit events cover every publication and permission change.

## 20. Related documentation

- [Content models](content-models.md)
- [Publishing workflows](publishing-workflows.md)
- [RBAC](rbac.md)
- [Media management](media-management.md)
- [ADR-004: CMS](../15-technical-architecture/architecture-decision-records/ADR-004-cms.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
