# ADR-004: Content Management System

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, content lead, owner
**Related:** [CMS requirements](../../12-cms-and-administration/cms-requirements.md), [Technology evaluation](../technology-evaluation.md)

---

## Context

Editorial teams must manage bilingual pages, products, projects, research,
insights, publications, announcements, industries, media and SEO metadata with
roles, approvals, scheduling and revision history. Advanced 3D and interactive
experiences remain developer-controlled.

## Decision

Use **Payload CMS 3**, embedded in the Next.js application, on PostgreSQL.

## Alternatives considered

| Option | Assessment |
| --- | --- |
| Sanity | Superb editor and real-time collaboration; hosted content lake, lock-in, per-seat cost |
| Strapi | Popular Node CMS; admin UX and upgrade path less aligned |
| Directus | SQL-first flexibility; less tightly integrated with Next.js |
| WordPress headless | Mature ecosystem, but PHP ops, plugin security surface |
| Git-based Markdown | Cheap and portable, but poor non-technical UX and weak RBAC/workflows |
| Custom CMS | Unjustified cost |

## Consequences

**Positive:** TypeScript schemas co-located with the app, own the data, granular
access control, localized fields, drafts/versions, admin UI customizable, no
per-seat SaaS fee, deployable with the same container.

**Negative:** operations are ours; smaller ecosystem; upgrades can be breaking.
Mitigation: pin versions, test upgrades on staging, keep content exportable
(JSON/Markdown).

## Cost, scaling, security, maintenance

- No licence fee (open source); hosting is shared with the app.
- Scales with the web tier and Postgres.
- Security: admin auth, MFA, least privilege, audit logs, no arbitrary HTML.
- Maintenance: quarterly upgrade review; database migrations versioned.
- Lock-in: low–medium; content is in our Postgres and exportable.

## Validation

Phase 1 prototype: model an Industry page and a Product with English/Sinhala
fields, RBAC, a draft-review-publish workflow and scheduled publication.

## Related documents

- [Administration architecture](../../12-cms-and-administration/administration-architecture.md)
- [Content models](../../12-cms-and-administration/content-models.md)
- [RBAC](../../12-cms-and-administration/rbac.md)
