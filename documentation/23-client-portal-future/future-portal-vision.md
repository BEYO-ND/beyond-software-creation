# Future Portal Vision

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** architects, engineers, owner
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-004, REQ-QA-001, REQ-PRV-001

## Purpose

This document defines the vision for the future client portal: its purpose,
its separation from the public website, target audiences, phases and the
explicit out-of-scope statement for the initial project.

## Scope

Defines the vision only. Detailed functional requirements are in
[functional-requirements.md](functional-requirements.md);
architecture and integration boundaries are in
[architecture.md](architecture.md) and [integration-boundaries.md](integration-boundaries.md).

## 1. Purpose

The portal gives Clients with an active commercial relationship a
self-service workspace for their projects, documents, approvals,
invoices, communication and support, with AI-assisted collaboration.

The portal is a **future** capability: no implementation exists and the
initial release does not include the portal. Only an entry point is in
scope for the current project (see the decision register, D-008).

## 2. Separation from the public site

- The public site is the marketing and enquiry surface; the portal is a
  private, authenticated workspace.
- The portal may share identity (login) with the public site; the domain
  and subdomain decision is `[DECISION PENDING: portal domain]`.
- Data is isolated: portal data is not public content and is not shared
  with public-site storage without a documented boundary rule.
- Shared code may be reused (design system, auth flow); shared data access
  requires an explicit boundary.

## 3. Features (vision list)

1. Authentication (reuse of shared identity flow; MFA for privileged
   access).
2. Project tracking.
3. Milestones.
4. Documents.
5. Approvals.
6. Invoices.
7. Communication.
8. Support.
9. AI-assisted collaboration.

## 4. Target audiences

- Clients with an active commercial relationship.
- Internal BEYO.ND staff assisting Clients.

## 5. Phases

- Phase A: entry point and shared auth (if approved).
- Phase B: project tracking and milestones.
- Phase C: documents, approvals, invoices.
- Phase D: communication, support and AI-assisted collaboration.

## 6. Out of scope for the initial project

- A full client portal.
- Any portal domain, deployment or data commitment.
- Payment processing (invoices are a future capability; no payment
  integration is assumed).

## Risks

- The portal domain decision is pending; assumptions must not be
  recorded as facts.
- Scope creep: the portal must remain separable from the public site.

## Acceptance criteria

- [ ] Portal is described as future and not implemented.
- [ ] Domain/subdomain decision is marked pending.
- [ ] Features are listed as above; phases are time-boxed.

## Related documentation

- [Decision register](../00-project-governance/decision-register.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
- [Authentication](../15-technical-architecture/authentication.md)
- [functional-requirements.md](functional-requirements.md)
- [architecture.md](architecture.md)
- [integration-boundaries.md](integration-boundaries.md)
