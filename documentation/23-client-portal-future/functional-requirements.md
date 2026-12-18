# Functional Requirements

**Status:** Proposed
**Owner:** Business analyst `[OWNER INPUT REQUIRED]`
**Audience:** architects, engineers, owner
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-004, REQ-QA-001, REQ-PRV-001

## Purpose

This document defines the numbered functional requirements (FR) for the
future client portal, with MoSCoW prioritisation, user stories and
acceptance criteria per feature.

## Scope

Covers the portal vision features only: authentication, project
tracking, milestones, documents, approvals, invoices, communication,
support and AI-assisted collaboration. The portal itself is future; these
requirements are proposed.

## 1. Prioritisation

MoSCoW: **Must**, **Should**, **Could**, **Won't (this release)**.

## 2. Functional requirements

| FR | Priority | Requirement | User stories | Acceptance |
| --- | --- | --- | --- | --- |
| FR-01 | Must | The Client can sign in to the portal using the shared identity flow; privileged access requires MFA. | As a Client, I can sign in so I can access my workspace. | Given valid credentials, When I sign in, Then I reach the portal workspace; without MFA for privileged actions, access is denied. |
| FR-02 | Must | The Client can view and update project tracking information. | As a Client, I can see my projects and their status. | Given project records, When I open a project, Then status, dates and progress are visible and editable by authorised roles. |
| FR-03 | Must | The Client can view project milestones and their state. | As a Client, I can see milestones for a project. | Given milestones, When I open a project, Then each milestone shows state (planned, in progress, completed, blocked). |
| FR-04 | Must | The Client can upload, view and download project documents. | As a Client, I can manage project documents. | Given documents, When I upload one, Then it is stored with type/size validation; authorised users can download it. |
| FR-05 | Must | The Client can approve pending items (for example project milestones or deliverables). | As a Client, I can approve work. | Given a pending item, When I approve it, Then the item state changes; disapproval returns it to pending. |
| FR-06 | Should | The Client can view and pay invoices (invoicing capability; no payment provider assumed). | As a Client, I can see my invoices. | Given invoice records, When I open an invoice, Then amount, status and period are visible. |
| FR-07 | Should | The Client can communicate with BEYO.ND staff through the portal. | As a Client, I can send a message. | Given a conversation, When I send a message, Then it is recorded and notifications are sent per consent. |
| FR-08 | Should | The Client can raise and track support requests. | As a Client, I can open a support request. | Given a request, When I submit it, Then a reference number is issued and status tracked. |
| FR-09 | Could | The portal offers AI-assisted collaboration on projects and documents. | As a Client, I can use AI help. | Given project context, When I use AI assistance, Then output is labelled and never replaces human review. |
| FR-10 | Won't (this release) | Portal public marketing pages or public content. | — | — |

## Scope notes

- Data isolation between portal and public site is mandatory (see
  [integration-boundaries.md](integration-boundaries.md) in this directory).
- Estimates and AI outputs are labelled preliminary until reviewed.

## Prioritisation rationale

- FR-01 to FR-05 are **Must** because the portal is useless without
  authentication, project tracking, milestones, documents, approvals and
  the basic portal identity (see [future portal vision](future-portal-vision.md)).
- FR-06 to FR-08 are **Should** because invoicing, communication and
  support depend on provider and payment decisions that are not yet
  recorded.
- FR-09 is **Could** because AI-assisted collaboration requires the AI
  quality gates defined in the QA documents.
- FR-10 is **Won't (this release)** because the initial project excludes
  a full client portal (decision register D-008).

## Risks

- Requirements are proposed and must be validated with the owner.
- Payment capability is out of scope until a provider decision is recorded.

## Acceptance criteria

- [ ] Each feature has a number, MoSCoW priority and at least one user
      story.
- [ ] Each acceptance criterion is Given/When/Then or a threshold.
- [ ] Prioritisation follows the scope decision (D-008).

## Related documentation

- [Future portal vision](future-portal-vision.md)
- [Portal architecture](architecture.md)
- [Portal integration boundaries](integration-boundaries.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md)
- [Authentication](../15-technical-architecture/authentication.md)
- [Decision register](../00-project-governance/decision-register.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
