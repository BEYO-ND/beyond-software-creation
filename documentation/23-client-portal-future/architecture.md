# Portal Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** architects, engineers
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-004, REQ-ARC-001, REQ-SEC-002, REQ-QA-001

## Purpose

This document defines the portal architecture boundaries, components,
technology reuse and security posture relative to the public site.

## Scope

Covers the future portal only: boundaries, components, technology reuse
and security. It assumes no implementation exists yet.

## 1. Architecture boundaries vs the public site

| Boundary | Public site | Portal |
| --- | --- | --- |
| Identity | No visitor accounts; anonymous access | Separate client identity (Auth.js direction, passkeys/TOTP). It never reuses CMS admin identity or sessions, though it may share library and design patterns |
| Data | Public content in public stores | Isolated data stores; no public-site data in portal without a documented boundary rule |
| Technology | Next.js, Payload CMS, PostgreSQL, S3 | Reuses Next.js, PostgreSQL, S3 patterns; Payload CMS admin is not reused |
| Deployment | Public site deployable | Separate deployment boundary; domain decision pending |

The architecture principle is modular separability: the public site, AI
services and future portal are separable (see
[system architecture](../15-technical-architecture/system-architecture.md)).

## 2. Components

| Component | Responsibility |
| --- | --- |
| App shell | Portal layout, navigation, auth gating |
| Project workspace | Projects, milestones, progress |
| Documents | Upload, storage, download with access control |
| Approvals | Approval workflow for pending items |
| Invoices | Invoice records and status (no payment provider assumed) |
| Messaging | Portal communication with staff |
| AI collaboration | AI-assisted help on projects, labelled output |

## 3. Technology reuse

- **Next.js** (App Router) for the portal application, consistent with the
  public site stack direction (see
  [ADR-001](../15-technical-architecture/architecture-decision-records/ADR-001-frontend-framework.md)).
- **PostgreSQL** as system of record, with the same data-classification
  rules as other confidential data.
- **S3-compatible object storage** for portal documents, with private
  buckets and signed URLs.
- TypeScript as the default application language.

## 4. Security

- MFA for privileged access (see
  [access control](../16-security-and-privacy/access-control.md)).
- Least privilege: portal-specific access rules; portal users do not
  inherit public-site admin rights.
- Consent and data minimisation per the privacy requirements
  (see [privacy policy requirements](../16-security-and-privacy/privacy-policy-requirements.md)).
- Secrets managed by the same secrets mechanism as the public site.

## 5. Future integrations

- Communication providers, following the provider-abstraction pattern
  (see [integration strategy](../14-integrations-and-communications/integration-strategy.md)).
- External CRM, if the public-site CRM abstraction is reused.

## Risks

- Sharing identity without a domain decision may create an unintended
  trust boundary.
- Data isolation is the highest-risk item and must be tested.

## Acceptance criteria

- [ ] Boundaries table defines separation rules.
- [ ] Components list matches the vision features.
- [ ] Security controls (MFA, least privilege, secrets) are listed.

## Related documentation

- [Future portal vision](future-portal-vision.md)
- [Portal functional requirements](functional-requirements.md)
- [Portal integration boundaries](integration-boundaries.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
- [Authentication](../15-technical-architecture/authentication.md)
- [Access control](../16-security-and-privacy/access-control.md)
- [ADR-001](../15-technical-architecture/architecture-decision-records/ADR-001-frontend-framework.md)
- [Data classification](../16-security-and-privacy/data-classification.md)
