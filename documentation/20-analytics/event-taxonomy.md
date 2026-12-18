# Event taxonomy

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, data analysts, privacy reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-ANL-002, REQ-PRV-003

## 1. Purpose

This document defines the event taxonomy for the BEYO.ND website: identifiers,
names, triggers and properties for every measurable event. It implements the
event design direction in
[ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md).

## 2. Scope

Covers public website events only: anonymous traffic, journeys, funnels,
interest, search and AI feature events. Operational staff events and CRM
records are out of scope.

## 3. Rules

1. Every event has a stable ID and a stable name.
2. Event properties must never contain personal data: no names, email
   addresses, phone numbers, device identifiers, IP addresses, cookies or
   session identifiers.
3. Properties may only contain: page path, locale, referrer host class,
   event timestamp (server-side), counts, durations in buckets, feature IDs
   and outcome flags.
4. Consent requirement is `none` or `consent` per event; only consent-gated
   events (surveys) require consent.
5. Custom event names are used for meaningful actions; no vendor event
   schemas are assumed.

## 4. Event definitions

| ID | Name | Trigger | Properties (no personal data) | Consent | Destination | Example | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EV-001 | page_view | A public page is rendered for a visitor | page path, locale, referrer host class, timestamp | none | Analytics | `/engineering` viewed | Plausible |
| EV-002 | search | A search is submitted on a public page | page path, query bucket, timestamp | none | Analytics | "cloud" searched | Plausible |
| EV-003 | feature_interest | A visitor interacts with a documented capability or feature | feature ID, interaction type, timestamp | none | Analytics | `/engineering` engaged | Event taxonomy |
| EV-004 | funnel_visit | Visitor reaches the first funnel step (visit) | locale, timestamp | none | Analytics | funnel start | Conversion measurement |
| EV-005 | funnel_engage | Visitor shows feature interest (engage step) | feature ID, engagement count, timestamp | none | Analytics | feature interest event | Conversion measurement |
| EV-006 | funnel_enquiry | An enquiry is submitted | enquiry reference, source page, timestamp | none | Our Postgres | enquiry created | Contact system |
| EV-007 | funnel_consultation | A consultation is booked | consultation reference, source, timestamp | none | Our Postgres | consultation scheduled | Consultation scheduling |
| EV-008 | funnel_delivery | A delivered offering is recorded | offering ID, delivery status, timestamp | none | Our Postgres | delivery confirmed | Delivery records |
| EV-009 | ai_request | An AI feature is invoked | feature ID, request type, timestamp | none | none (aggregate usage only) | AI assistant opened | AI architecture |
| EV-010 | ai_response | An AI feature returns a response | feature ID, response type, timestamp | none | none | AI answer shown | AI evaluation |
| EV-011 | content_engagement | A content block is engaged | content ID, engagement count, timestamp | none | Analytics | article scrolled | Content model |
| EV-012 | survey_response | A consent-gated survey is completed | survey ID, response count, timestamp | consent | Analytics | survey submitted | Privacy controls |
| EV-013 | error_reported | A client-side error is captured (synthetic) | error type, page path, timestamp | none | Monitoring | page load error | Monitoring |

## 5. Property vocabulary

| Property | Type | Meaning |
| --- | --- | --- |
| `page_path` | string | Localised page path, e.g. `/engineering` |
| `locale` | string | `en` or `si` |
| `referrer_host_class` | string | Classified referrer (none, internal, external) |
| `timestamp` | string | Server-side ISO-8601 timestamp |
| `feature_id` | string | Documented capability identifier |
| `outcome` | enum | success, decline, submit, cancel |
| `duration_bucket` | string | Bucketed engagement duration |

## 6. Deduplication

Client-side events are deduplicated using the event ID; server-side events
carry idempotency keys. See
[Conversion measurement](conversion-measurement.md).

## 7. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-ANALYTICS-01 | A property is added that identifies a visitor | Property vocabulary review blocks it |
| R-ANALYTICS-02 | Vendor event schema mismatch | Custom event names are used throughout |

## 8. Acceptance criteria

- [ ] Every event has an ID, name, trigger, properties, consent and destination.
- [ ] No event property contains personal data.
- [ ] Consent-gated events (survey) require consent.

## 9. Related documentation

- [Analytics strategy](analytics-strategy.md)
- [Conversion measurement](conversion-measurement.md)
- [Privacy controls](privacy-controls.md)
- [Reporting dashboard](reporting-dashboard.md)
- [ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md)
- [Data classification](../16-security-and-privacy/data-classification.md)
