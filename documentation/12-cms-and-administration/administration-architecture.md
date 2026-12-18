# Administration Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineering, content operations, security, administration
**Last updated:** 2026-12-18
**Related requirements:** REQ-CMS-001, REQ-CMS-003, REQ-CMS-004, REQ-SEC-002, REQ-INF-002

---

## 1. Purpose

Describes the administrative environment around the CMS: the surfaces administrators use, how Payload's admin is customised, how sessions and MFA are handled, how approval and operational queues work, and how environments are separated. The goal is a small, auditable administration surface rather than a second product.

## 2. Scope

Covers the Payload admin embedded in the Next.js application, supporting operational views, role management and environment strategy. It does not define individual collection fields ([content models](content-models.md)), workflow transitions ([publishing workflows](publishing-workflows.md)) or the permission matrix ([RBAC](rbac.md)).

## 3. Admin surfaces

| Surface | Purpose | Primary roles | Access path |
| --- | --- | --- | --- |
| Payload admin | Content, media, settings, users | All admin roles | `/admin` |
| Dashboard | Status, queues, expiring permissions | Administrators, content managers | Admin home |
| Approval queue | Entries awaiting review or sign-off | Reviewers, approvers | Dashboard view |
| Enquiry inbox | Read and triage contact/project enquiries | Marketing, administrators | Admin collection |
| Audit viewer | Read-only event history and export | Super Administrator, auditor role | Admin view |
| Media library | Upload, rights, consent, transformations | Content, media manager | Admin collection |
| Settings | Company facts, navigation, SEO defaults | Website Administrator | Globals |
| User management | Invite, roles, MFA reset, offboarding | Super Administrator | Admin collection |

Developer tooling (code, deployments, infrastructure) lives outside this surface and is not exposed through the CMS.

## 4. Payload admin customisation

- Configure collections, globals, access control and workflows in TypeScript within the application.
- Add custom views for the dashboard, approval queue and audit viewer through documented Payload extension points.
- Brand the admin minimally with the BEYO.ND name and accessible styling; the official logo is `[OWNER INPUT REQUIRED]`.
- Prefer configuration over patching core; record any fork in an ADR.
- Restrict rich text to approved elements; no arbitrary HTML or script fields.
- Keep the admin bundle separate from the public bundle.
- Test customisations against every Payload upgrade on staging.

## 5. Dashboards

The landing dashboard shows: entries in review, approvals overdue, scheduled publications, items with expiring permissions or review dates, recent failures, enquiry queue counts and security notices. Each card links to a filtered list. Dashboards respect role visibility and never display confidential body text.

## 6. Role management

Users are invited by Super Administrators, assigned one or more roles and, where needed, scoped collection access. Role changes require a second administrator's confirmation for privileged roles. Custom roles are composed from the permission taxonomy, never from ad-hoc database edits. Access reviews occur quarterly. See [RBAC](rbac.md).

## 7. MFA and authentication

- MFA is mandatory for every admin account; TOTP or passkeys are supported, SMS is not preferred.
- Privileged roles (Super Administrator, Website Administrator, Technical Administrator) require MFA re-verification for sensitive actions.
- MFA reset is an audited process with identity verification and a second administrator.
- CMS native authentication is used for the admin; the future client portal uses a separate identity system.
- Password policy follows current guidance: minimum length, breached-password screening, no forced rotation without cause.

## 8. Session policy

| Setting | Proposed value |
| --- | --- |
| Idle timeout | 30 minutes for admin sessions |
| Absolute session lifetime | 12 hours |
| Sensitive-action step-up | Re-authentication within the last 15 minutes |
| Session cookies | `HttpOnly`, `Secure`, `SameSite=Lax` or stricter |
| Concurrent sessions | Visible and revocable by the user |
| Remember-me | Not offered for privileged roles |
| Logout | Invalidates the server session, not only the cookie |

Session events (login, failure, logout, revocation) are logged.

## 9. Approval queues

Queues are filtered by collection, locale, role and state. Reviewers see the preview link, the diff from the previous approval and blocking comments. Batch approval is restricted to low-risk collections and never to case studies, permission changes or legal pages. Queue ageing alerts fire after an agreed service level `[DECISION PENDING: review SLA]`.

## 10. Operational tools

**Enquiries:** list, status, assignment, notes and notification history, with personal data minimised and retention applied. **Audit:** read-only search and export for authorised roles, with export events themselves audited. **Health:** scheduled job status, failed publications, S3 and email provider status. **Redirects and navigation:** managed as globals with preview.

## 11. Environment separation

| Environment | Data | Access | Purpose |
| --- | --- | --- | --- |
| Local | Synthetic seed data | Developer | Development |
| Preview | Non-production, anonymised | Team and reviewers | Per-branch review |
| Staging | Anonymised or synthetic | Engineering, QA, owner | Release verification |
| Production | Real content and enquiries | Least-privilege admins | Live site |

Each environment has its own database, S3 bucket, secrets and credentials. Production data is never copied to lower environments without anonymisation and owner approval. Configuration is promoted through code, not hand-edited in production.

## 12. Security posture

Admin traffic is protected by TLS, a restrictive content security policy, rate limiting, bot mitigation and network controls where practical. Least privilege, MFA, audit logging and dependency scanning apply to the admin as strictly as to the public site. The admin is never indexed by search engines and never linked from public pages. File uploads are validated and scanned. Secrets never appear in the database or logs.

## 13. Future expansions

A read-only client review area, translation management integration, richer CRM views, asset approval for 3D components and an administrative analytics summary are candidates. Any expansion must reuse the same authentication, RBAC and audit model rather than creating a parallel one.

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Admin compromise | Full content and data loss | MFA, least privilege, rate limiting, audit |
| Custom views drift from Payload releases | Upgrade breakage | Version pinning, staging tests, ADR for forks |
| Production data used in preview | Privacy breach | Anonymisation policy and environment controls |
| Approval queue bottlenecks | Delayed publishing | SLA monitoring, clear role coverage |
| Session theft | Unauthorised changes | Short sessions, secure cookies, step-up, revocation |

## 15. Acceptance criteria

- [ ] Admin access requires MFA for every account.
- [ ] Privileged actions require re-authentication and are audited.
- [ ] Sessions expire per policy and can be revoked.
- [ ] Environments use separate data stores, buckets and credentials.
- [ ] Production data does not appear in lower environments without approval.
- [ ] Custom views are tested against the pinned Payload version.
- [ ] The admin is inaccessible to search engines and unlinked publicly.

## 16. Related documentation

- [CMS requirements](cms-requirements.md)
- [Content models](content-models.md)
- [Publishing workflows](publishing-workflows.md)
- [RBAC](rbac.md)
- [Audit logging](audit-logging.md)
- [Media management](media-management.md)
- [ADR-004: CMS](../15-technical-architecture/architecture-decision-records/ADR-004-cms.md)
- [ADR-008: Authentication](../15-technical-architecture/architecture-decision-records/ADR-008-authentication.md)
- [Decision register](../00-project-governance/decision-register.md)
