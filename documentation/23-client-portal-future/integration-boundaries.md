# Portal Integration Boundaries

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** architects, engineers, QA leads
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-004, REQ-ARC-002, REQ-SEC-002, REQ-PRV-001

## Purpose

This document defines what the future portal may reuse from the public
site, what must be separate, the API contracts, data ownership, shared
auth flow and deployment boundary.

## Scope

Covers integration boundaries only for the future portal.

## 1. Reuse from the public site

The portal may reuse:

- Shared authentication *patterns and libraries* (Auth.js direction), not the
  CMS admin identity or its sessions.
- Design system components (presentational only).
- Technology patterns: Next.js App Router, TypeScript, PostgreSQL,
  S3-compatible object storage with private buckets and signed URLs.

The portal must not reuse:

- Public-site admin (Payload CMS admin) surfaces.
- Public-site data stores or public content without a documented
  boundary rule.
- Public-site marketing pages as portal content.

## 2. API contracts

- Public-site APIs are consumed only through documented contracts; new
  portal needs are served by portal-owned APIs.
- Contract tests cover every cross-boundary call (see
  [system architecture](../15-technical-architecture/system-architecture.md)).
- Provider integrations use adapter interfaces (email, messaging,
  CRM), never direct vendor calls.

## 3. Data ownership

| Data | Owner | Store |
| --- | --- | --- |
| Portal projects, milestones, documents, approvals, invoices, messages | Portal | Portal data stores |
| Public content, enquiries, uploads | Public site | Public stores |

Data classification rules apply to portal data (see
[data classification](../16-security-and-privacy/data-classification.md)).

## 4. Shared auth flow

- The portal has its own client identity flow (Auth.js direction,
  passkeys/TOTP). It does not reuse CMS admin identity or sessions; MFA is
  required for privileged actions.
- Consent and revocation rules apply to portal data as for all data.

## 5. Deployment boundary

- The portal is deployed separately from the public site; the domain and
  subdomain decision is `[DECISION PENDING: portal domain]`.
- The portal has its own network posture; it may reach public-site
  resources only through documented APIs.

## 6. Secrets and audit

- Secrets use the same secrets mechanism (injected at runtime, never in
  code).
- Audit logging applies to portal access and approvals.

## 7. Future

- External CRM, messaging and payment (when decided) follow the
  provider-abstraction and outbox patterns.

## Risks

- Accidental data sharing through shared stores is the main risk;
  enforced by integration tests.

## Acceptance criteria

- [ ] Reuse/separate table complete.
- [ ] API contract tests defined for cross-boundary calls.
- [ ] Data ownership table defined.
- [ ] Deployment boundary explicitly separated.

## Related documentation

- [Portal architecture](architecture.md)
- [Future portal vision](future-portal-vision.md)
- [Portal functional requirements](functional-requirements.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
- [Authentication](../15-technical-architecture/authentication.md)
- [Data classification](../16-security-and-privacy/data-classification.md)
- [Data retention](../16-security-and-privacy/data-retention.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
