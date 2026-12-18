# CRM Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]` · Operations lead `[OWNER INPUT REQUIRED]`
**Audience:** architects, engineers, operations, security, privacy
**Last updated:** 2026-12-18
**Related requirements:** REQ-CRM-003, REQ-CRM-005, REQ-PRV-002, REQ-PRV-004, REQ-ARC-004

---

## 1. Purpose

Defines BEYO.ND's CRM-ready data model and boundaries so that enquiries,
leads and client activity are captured consistently inside the website, while
any external CRM can be attached or replaced through an adapter. No CRM vendor
is part of the website's core logic.

## 2. Scope

Covers the domain entities, relationships, pipeline, assignment, source
tracking, consent records, adapter contract, data ownership, synchronisation
rules and reporting events. It does not cover vendor selection
([provider evaluation](../14-integrations-and-communications/provider-evaluation.md)),
message delivery ([communication architecture](../14-integrations-and-communications/communication-architecture.md))
or the future client portal.

## 3. Principles

1. **The website owns the Enquiry.** It is the system of record for what the
   Visitor submitted and consented to.
2. **CRM is replaceable.** Business logic depends on an interface, never on a
   vendor SDK.
3. **Consent is authoritative and never overwritten by sync.**
4. **Minimal personal data.** No fields are stored "just in case".
5. **Explainable and portable.** Automated decisions are explainable; data exports in an open format; there is no lock-in for documents, notes or history.

## 4. Domain model

```mermaid
erDiagram
    ORGANISATION ||--o{ CONTACT : employs
    ORGANISATION ||--o{ OPPORTUNITY : has
    CONTACT ||--o{ ENQUIRY : submits
    ENQUIRY ||--o{ DOCUMENT : includes
    ENQUIRY ||--o| LEAD : creates
    LEAD ||--o| OPPORTUNITY : converts_to
    CONTACT ||--o{ CONSENT_RECORD : grants
    LEAD ||--o{ ACTIVITY : has
    OPPORTUNITY ||--o{ ACTIVITY : has
    ACTIVITY ||--o{ NOTE : may_include
    OPPORTUNITY ||--o{ TASK : requires
```

| Entity | Key fields | Purpose | Personal data |
| --- | --- | --- | --- |
| `Contact` | id, name, email, phone?, language, organisationId? | One person | Yes |
| `Organisation` | id, name, industry?, country? | Business context | Business contact |
| `Enquiry` | id, reference, contactId, type, brief, status, source, createdAt | Submitted request | Yes |
| `Lead` | id, contactId, enquiryId, score, stage, ownerId | Qualified prospect | Yes |
| `Opportunity` | id, organisationId, leadId, stage, valueRange?, ownerId | Potential engagement | Business |
| `Activity` | id, type, subjectType, subjectId, occurredAt, actor | History of interactions | Yes |
| `Note` | id, activityId, body, visibility, author, revision | Human context | Possibly |
| `Task` | id, ownerId, dueAt, priority, state, subject | Follow-ups | Minimal |
| `Document` | id, enquiryId, objectKey, mime, size, scanStatus | Uploads and briefs | Yes |
| `ConsentRecord` | id, contactId, purpose, status, version, timestamp, source | Proof of consent | Yes |

Identifiers are opaque UUIDs. Reference numbers are for humans and never used as database keys.

## 5. Pipeline

| Stage | Entry | Exit | Website mapping |
| --- | --- | --- | --- |
| New | Enquiry received | Triaged | `received`, `acknowledged` |
| Working | Owner assigned | Qualification decided | `triaged` |
| Qualified | Need and contact confirmed | Consultation offered | `qualified` |
| Consultation | Meeting booked | Meeting held | `consultation_scheduled` |
| Proposal | Proposal sent | Decision | `proposal` |
| Won | Contract agreed | Handover | `won` |
| Lost | Declined or dormant | Archive | `lost` |
| Nurture | Not now, consent to updates | New enquiry | Not a pipeline stage |

Stages are configurable in data, not hard-coded in UI components.

## 6. Assignment

- Round-robin within an eligible group by division, industry and language; manual override is always allowed with a reason.
- Unavailability (leave, capacity) is configuration, not hidden behaviour.
- Reassignment is audited (the previous owner keeps read access where appropriate) and never uses protected personal characteristics.

## 7. Source tracking

First-touch and last-touch attribution store: source, medium, campaign, landing
path and referrer, taken from query parameters on the first visit and stored
server-side. No device fingerprinting, no cross-site tracking, no third-party
pixels. Attribution is attached to the enquiry, not to a durable advertising
profile of the person.

## 8. Consent model

Each `ConsentRecord` stores: subject, purpose (contact, marketing, AI processing),
status (granted, withdrawn), policy version, timestamp, collection point and
evidence (form version). History is append-only. Withdrawal creates a new record
and triggers suppression downstream. Consent is never inferred from an enquiry
alone, and marketing consent is never bundled with contact consent.

## 9. CRM adapter

```ts
interface CrmAdapter {
  readonly capabilities: ReadonlySet<'contacts' | 'leads' | 'opportunities' | 'activities' | 'notes' | 'tasks' | 'documents'>;
  upsertContact(input: ContactUpsert): Promise<ExternalRef>;
  upsertLead(input: LeadUpsert): Promise<ExternalRef>;
  logActivity(input: ActivityLog): Promise<ExternalRef>;
  recordConsent(input: ConsentSync): Promise<void>;
  deleteSubject(input: SubjectDelete): Promise<DeleteReceipt>;
  healthCheck(): Promise<AdapterHealth>;
}
```

Rules:

- The adapter maps BEYO.ND entities to vendor objects (the domain never imports vendor types) and makes idempotent calls keyed on the local record version.
- Capability flags let a simpler CRM ignore unsupported features without failing.
- A `NullCrmAdapter` keeps the website fully functional with no CRM configured.
- Candidate vendors: HubSpot, Zoho, Pipedrive or a custom internal CRM
  (see [provider evaluation](../14-integrations-and-communications/provider-evaluation.md));
  none is final.

## 10. Data ownership and contracts

- BEYO.ND owns its enquiry, consent and activity data; the CRM vendor is a processor.
- A data processing agreement, subprocessor list and deletion terms are required before go-live.
- Exit plan: full export (CSV/JSON + documents), deletion confirmation, documented migration.
- The website keeps a copy of the enquiry even when CRM sync succeeds, subject to retention.

## 11. Synchronisation and conflict rules

| Field group | Authoritative system | Conflict rule |
| --- | --- | --- |
| Enquiry content, reference, consent | Website | Website always wins |
| Pipeline stage, opportunity value | CRM | CRM wins after human edit |
| Contact basics | Website on create; CRM after qualification | Field-level timestamps; manual review queue |
| Consent withdrawal | Website | Immediate propagation, never overwritten |
| Deletion | Website/Privacy process | Tombstone propagated; sync refuses to recreate |

Sync is event-driven through the outbox with at-least-once delivery, idempotency
keys, retry with backoff and a nightly reconciliation report. Deletions use
tombstones so a later sync cannot resurrect a deleted subject.

## 12. Reporting events

`enquiry.created`, `enquiry.triaged`, `lead.qualified`, `consultation.booked`,
`proposal.sent`, `opportunity.won`, `opportunity.lost`, `consent.withdrawn`,
`crm.sync_failed`, `crm.reconciled`. Events carry IDs and timestamps, not personal
content, and feed dashboards and the notification system.

## 13. Security and access

Role-based access (coordinator, consultant, operations admin), least privilege,
MFA for admins, audit logging of sensitive reads where feasible, encryption in
transit and at rest, no CRM credentials in the browser, restricted exports.

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Vendor lock-in via custom fields | Migration cost | Canonical model, adapter mapping, export tests |
| Sync duplicates or resurrection | Trust, privacy | Idempotency, tombstones, reconciliation |
| Consent overwritten by CRM | Compliance | Website authoritative, field matrix |
| Over-collection in free-text notes | Privacy | Guidance, redaction, retention |
| Adapter outage | Delayed pipeline | Outbox, retries, website unaffected |

## 15. Acceptance criteria

- [ ] The website works with `NullCrmAdapter` and with at least one sandbox CRM.
- [ ] Consent withdrawal propagates and is never reverted by sync.
- [ ] Deletion reaches the CRM and storage, with a receipt.
- [ ] Every pipeline stage maps to an enquiry state or is explicitly independent.
- [ ] No vendor type appears outside the adapter.

## Related documentation

- [Enquiry workflows](enquiry-workflows.md)
- [Lead management](lead-management.md)
- [Contact system](contact-system.md)
- [Integration strategy](../14-integrations-and-communications/integration-strategy.md)
- [API integration architecture](../14-integrations-and-communications/api-integration-architecture.md)
- [Provider evaluation](../14-integrations-and-communications/provider-evaluation.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
