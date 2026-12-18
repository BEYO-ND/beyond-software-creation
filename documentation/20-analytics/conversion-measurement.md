# Conversion measurement

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, data analysts, privacy reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-ANL-002

## 1. Purpose

This document defines the funnel for enquiries, consultations and delivery,
how the funnel steps are measured with server-side events, how duplicates
are removed and how attribution works. It implements
[ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md).

## 2. Scope

Covers the public funnel: visit → engage (feature interest) → enquiry →
consultation → delivery. CRM records, payments and private staff flows are
out of scope.

## 3. Funnel definition

| Step | Name | Event | Meaning |
| --- | --- | --- | --- |
| 1 | Visit | `funnel_visit` | Visitor reached the funnel entry |
| 2 | Engage | `funnel_engage` | Visitor showed feature interest |
| 3 | Enquiry | `funnel_enquiry` | An enquiry was submitted |
| 4 | Consultation | `funnel_consultation` | A consultation was booked |
| 5 | Delivery | `funnel_delivery` | A delivery was recorded |

Steps 3 to 5 are business outcomes recorded server-side in our Postgres;
steps 1 and 2 may be measured from the public event streams.

## 4. Server-side events

- Funnel step events (3 to 5) are written to our Postgres by the relevant
  services in the same transaction as the business record. See
  [Contact system](../13-enquiry-and-crm/contact-system.md),
  [Consultation scheduling](../13-enquiry-and-crm/consultation-scheduling.md)
  and the enquiry workflows.
- Events are stored with a stable event ID and an idempotency key so that
  retries do not double count.
- Only aggregate counts are derived for reporting.

## 5. Deduplication

1. Client-side events are deduplicated by event ID.
2. Server-side events are deduplicated by idempotency key; a duplicate
   submission of the same business record yields one event.
3. A business record can only produce one event per step.

## 6. Attribution rules

1. Anonymous traffic has no identity; attribution is by page path and
   feature, not by visitor.
2. Server-side funnel events are attributed to the step that created them;
   no cross-step attribution beyond the funnel order is assumed.
3. First-touch attribution is not used: without personal data there is no
   per-visitor attribution.
4. Client-side event streams (Plausible) are used only for anonymous
   traffic; they never feed commercial funnel counts.

## 7. Privacy-safe measurement

- No personal data is stored in funnel records or used for attribution.
- Counts and ratios only; no lists of visitors or contacts.
- See [Privacy controls](privacy-controls.md) and
  [Data classification](../16-security-and-privacy/data-classification.md).

## 8. How to measure

1. Count the events of each step (`funnel_visit`, `funnel_engage`,
   `funnel_enquiry`, `funnel_consultation`, `funnel_delivery`) after
   deduplication.
2. Compute step conversion ratios: the count of step N divided by the
   count of step N-1.
3. Compute drop-off: the share of the previous step that does not
   reach the next step.
4. Report only aggregate counts and ratios; no per-visitor data is
   used. The dashboard views for journeys and funnels are defined in
   [Reporting dashboard](reporting-dashboard.md).

## 9. Baselines and targets

Baselines (step counts and conversion ratios) are established from the
first production data period; targets are set after baseline
([OWNER INPUT REQUIRED]).

## 10. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-ANALYTICS-01 | Duplicate events inflate funnel counts | Idempotency keys and event ID dedup |
| R-ANALYTICS-02 | Personal data in funnel records | Property rules in the event taxonomy |

## 11. Acceptance criteria

- [ ] Funnel steps 3 to 5 are server-side events in our Postgres.
- [ ] Duplicates are removed by event ID and idempotency key.
- [ ] No personal data is used in attribution.

## 12. Related documentation

- [Analytics strategy](analytics-strategy.md)
- [Event taxonomy](event-taxonomy.md)
- [Privacy controls](privacy-controls.md)
- [Reporting dashboard](reporting-dashboard.md)
- [ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md)
- [Contact system](../13-enquiry-and-crm/contact-system.md)
