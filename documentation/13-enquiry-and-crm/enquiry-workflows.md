# Enquiry Workflows

**Status:** Proposed
**Owner:** Operations lead `[OWNER INPUT REQUIRED]`
**Audience:** operations, sales, engineering, privacy, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-CRM-002, REQ-CRM-003, REQ-PRV-004, REQ-PRV-007, REQ-INT-003

---

## 1. Purpose

Defines the lifecycle of an Enquiry from submission to archive: states,
transitions, ownership, notifications, internal notes, duplication and spam
handling, deletion requests and the public status shown to the Visitor. It is
the process contract between the website, the CRM abstraction and human staff.

## 2. Scope

Covers enquiries created through the [contact system](contact-system.md) and
[project discovery](project-discovery.md), including uploads and AI drafts.
It does not define lead scoring ([lead management](lead-management.md)), the CRM
data model ([CRM architecture](crm-architecture.md)) or message templates
([notification workflows](../14-integrations-and-communications/notification-workflows.md)).

## 3. State model

```mermaid
stateDiagram-v2
    [*] --> Received
    Received --> Acknowledged
    Received --> Triaged
    Received --> Spam
    Received --> Duplicate
    Acknowledged --> Triaged
    Triaged --> Qualified
    Triaged --> Lost
    Triaged --> Spam
    Qualified --> ConsultationScheduled
    Qualified --> Lost
    ConsultationScheduled --> Proposal
    ConsultationScheduled --> Lost
    Proposal --> Won
    Proposal --> Lost
    Won --> Archived
    Lost --> Archived
    Spam --> Archived
    Duplicate --> Archived
    Acknowledged --> Withdrawn
    Withdrawn --> Archived
```

| State | Meaning | Public label on PG-024 |
| --- | --- | --- |
| `received` | Stored, not yet reviewed | "Received" |
| `acknowledged` | Acknowledgement sent to the Visitor | "Received" |
| `triaged` | Reviewed and routed to an owner | "Under review" |
| `qualified` | Real opportunity with enough information | "Under review" |
| `consultation_scheduled` | A conversation is booked | "Consultation scheduled" |
| `proposal` | A proposal has been sent | "Proposal shared" |
| `won` | Converted to a client engagement | "Closed" |
| `lost` | Closed without conversion | "Closed" |
| `spam` | Confirmed abuse | No public status (generic not-found) |
| `duplicate` | Merged into another enquiry | Points to the surviving reference |
| `withdrawn` | Visitor asked to stop | "Withdrawn" |
| `archived` | Frozen after retention or closure | "Closed" |

Public labels are deliberately coarse; internal state names are never shown.

## 4. Transitions

| From → To | Actor | Trigger | Guard | Side effects |
| --- | --- | --- | --- | --- |
| – → `received` | System | Valid submission committed | Rate limit and Turnstile passed | Reference issued; outbox event |
| `received` → `acknowledged` | System | Acknowledgement delivered | Email present and consented | Visitor email; internal notice |
| `received`/`acknowledged` → `triaged` | Coordinator | Manual review | Spam score reviewed, not auto-rejected | Owner assigned |
| `triaged` → `qualified` | Consultant | Qualification criteria met | Contact established, need plausible | Lead record updated |
| `triaged` → `spam` | Coordinator | Confirmed abuse | Second reviewer for borderline cases | Sender suppressed |
| `triaged` → `duplicate` | Coordinator | Same topic found | Survivor reference recorded | Notes merged, original kept |
| `qualified` → `consultation_scheduled` | Consultant | Booking confirmed | Consent to schedule | Calendar event |
| `qualified`/`consultation_scheduled` → `lost` | Consultant | Opportunity closed before proposal | Reason captured | Contact stopped |
| `consultation_scheduled` → `proposal` | Consultant | Proposal sent | Human review signed off | Proposal metadata linked |
| `proposal` → `won`/`lost` | Consultant | Decision recorded | Reason captured for `lost` | CRM opportunity closed |
| Any → `withdrawn` | Coordinator | Visitor request | Identity checked | Contact stopped; deletion assessed |
| Closed → `archived` | System | Retention timer | Legal hold checked | Personal data minimised |

Transitions are audited (actor, timestamp, from, to, reason). Invalid jumps are
rejected by the service, not just hidden in the UI.

## 5. Ownership

| Role | Responsibility | Assignment |
| --- | --- | --- |
| Enquiry coordinator | Triage, routing, spam and duplicate decisions | On-call rotation `[OWNER INPUT REQUIRED]` |
| Consultant / engineer | Qualification, consultation, proposal | By division or industry routing |
| Operations admin | Configuration, reports, deletion oversight | Named role `[OWNER INPUT REQUIRED]` |
| Security / privacy contact | Abuse escalation, data requests | `[OWNER INPUT REQUIRED]` |

Every enquiry has exactly one accountable owner at a time. Shared inboxes are
allowed; anonymous ownership is not. When an owner is unavailable, the
reassignment rule applies rather than leaving the enquiry unowned.

## 6. Service targets

Response targets are business decisions and are not invented here. The system
records target fields per state so that once supplied they can be reported:

`[OWNER INPUT REQUIRED: first-response, triage, qualification and proposal targets, plus working hours]`

Reports show elapsed time against targets; missed targets are visible, not silently averaged away.

## 7. Notifications

| Event | Recipient | Channel | Content |
| --- | --- | --- | --- |
| Enquiry received | Visitor | Email (SES) | Reference, next steps, status link |
| Enquiry received | Enquiry inbox | Email | Summary, source, language, no full brief |
| Owner assigned | Owner | Email / in-app | Reference, summary, link to admin |
| Consultation booked | Visitor + consultant | Email / calendar | Time zone, link, reschedule |
| Proposal sent | Visitor | Email | Reference, attachment via signed link |
| Deletion requested | Privacy contact | Email + task | Reference, deadline |

Full templates and retry behaviour live in
[notification workflows](../14-integrations-and-communications/notification-workflows.md).

## 8. Internal notes and activity

- Notes are append-only, timestamped, attributed (edits create a revision), internal by default and never exposed on PG-024.
- Activity covers emails, calls logged manually, bookings, CRM syncs and state changes.
- Sensitive content (health, identity documents) is discouraged in free-text notes;
  uploads belong in the secure document store.
- Notes are retained with the enquiry and deleted or anonymised with it.

## 9. Duplication

Signals: normalised email, similar summary hash, same organisation, 14-day
window. A human confirms; the system never merges silently. The earliest
reference survives and later ones link to it.

## 10. Spam and abuse

- Layered prevention at submission (ADR-012) plus optional classification afterwards.
- Automatic quarantine is allowed; automatic deletion is not.
- Confirmed spam records the sender in a suppression list and archives the enquiry.
- False positives are appealable via the non-AI route; borderline cases need a second reviewer.

## 11. Deletion and data-subject requests

1. Request arrives by email, status page or direct contact.
2. Identity is verified against the enquiry email without collecting extra data.
3. Records are deleted or anonymised within the retention policy; files are removed
   from S3; analytics contain nothing personal to delete.
4. Exceptions: legal obligation, active contract or dispute resolution; the Visitor
   is told what is kept and why.
5. CRM and communication providers receive delete/update events; completion is confirmed across all systems. The request itself is logged without the deleted content.

Retention periods: `[DECISION PENDING: enquiry and upload retention]`, aligned with
`../16-security-and-privacy/`.

## 12. Public status page

PG-024 shows state, last update, next step and a contact option. It never shows
notes, owner identity, scores or documents. Access requires reference plus email or
a signed token; failed lookups return the same generic message.

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Enquiries sit unowned | Lost opportunities | Assignment rules, dashboard of unowned items |
| Spam false positives | Lost lead | Human quarantine, appeal path |
| Deletion incomplete across vendors | Compliance | Cross-system checklist and confirmations |
| Notes contain sensitive data | Privacy | Guidance, redaction, retention |
| State drift between CRM and website | Confusion | Idempotent sync, reconciliation job |

## 14. Acceptance criteria

- [ ] Every state and transition is enforced server-side and audited.
- [ ] No enquiry can be in a state without an accountable owner (except new/spam/duplicate).
- [ ] Public status never leaks internal fields; deletion is verified in the database, object storage and CRM adapter.
- [ ] Notification failures never lose an enquiry.
- [ ] Service targets can be configured without code changes.

## Related documentation

- [Contact system](contact-system.md)
- [Project discovery](project-discovery.md)
- [CRM architecture](crm-architecture.md)
- [Lead management](lead-management.md)
- [Notification workflows](../14-integrations-and-communications/notification-workflows.md)
- [Communication architecture](../14-integrations-and-communications/communication-architecture.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
