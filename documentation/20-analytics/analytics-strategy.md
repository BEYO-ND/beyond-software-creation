# Analytics strategy

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** architects, engineers, content leads, privacy reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-ANL-001 … REQ-ANL-003

## 1. Purpose

This document defines the analytics approach for the BEYO.ND public website:
what is measured, from where events come, and how targets are set. It implements
the direction recorded in
[ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md)
and the architecture principles in
[Architecture overview](../15-technical-architecture/architecture-overview.md).

## 2. Scope

Covers measurement design for anonymous website traffic and the public funnels
(visit, engage, enquiry, consultation, delivery). It does not cover staff-only
operational dashboards; those are described in the infrastructure documents.

## 3. Principles

1. **Privacy-first.** Analytics never requires consent for essential
   anonymous measurement; any non-essential measurement (for example
   surveys) requires explicit consent.
2. **Cookieless.** No cookies are set by analytics; no cross-site tracking
   and no fingerprinting are performed. See
   [Privacy controls](privacy-controls.md).
3. **Aggregate.** Metrics are reported as aggregates only; no per-visitor
   identification is used for reporting.
4. **Minimum data.** Only data needed to answer the business questions is
   collected; every event property is justified in the event taxonomy.
5. **No personal profiling.** No behaviour is linked across sites or used to
   build profiles.

## 4. What is measured

| Dimension | Measured | Event source |
| --- | --- | --- |
| Anonymous traffic | Page views, unique sessions, devices, locales, referrer classes | Plausible (cookieless) |
| Journeys | Path-based browsing, step transitions between pages | Plausible + server-side events |
| Funnels | Visit → engage (feature interest) → enquiry → consultation → delivery | Server-side events in our Postgres |
| Product / capability interest | Feature interest, capability view, interaction depth | Server-side events in our Postgres |
| Consultation conversions | Enquiries that convert to consultations, consultation bookings | Server-side events in our Postgres |
| AI effectiveness | AI feature usage, latency, cost, evaluation tags, preliminary labelling | Server-side events in our Postgres + AI observability |
| Content performance | Views, scroll/engagement signals, search terms (aggregates) | Plausible |

## 5. Sources

| Source | Provides | Notes |
| --- | --- | --- |
| Plausible | Anonymous traffic, top pages, journeys, engagement | Cookieless, first-party proxy, per ADR-009 |
| Server-side events in our Postgres | Funnel steps, interest, consultation and delivery | Authoritative for commercial flows |
| Synthetic monitoring | Availability and synthetic page-load checks | See [Monitoring](../21-infrastructure-and-devops/monitoring.md) |

## 6. Baselines and targets

No target is set before baseline data exists. Baselines (traffic volume,
funnel step counts, conversion rates) are established from the first
production data period. Targets are then agreed with the owner
([OWNER INPUT REQUIRED]).

## 7. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-ANALYTICS-01 | Analytics tool gains tracking capability | Enforce cookieless policy in the tool configuration review |
| R-ANALYTICS-02 | Personal data enters event properties | Event taxonomy forbids personal properties; review gate in CI |
| R-ANALYTICS-03 | Targets set without baseline | Targets explicitly deferred until baseline data exists |

## 8. Acceptance criteria

- [ ] Analytics is cookieless and aggregate-only.
- [ ] Event properties contain no personal data.
- [ ] Funnel events are server-side in our Postgres.
- [ ] Baselines are recorded before any target is proposed.

## 9. Related documentation

- [Event taxonomy](event-taxonomy.md)
- [Conversion measurement](conversion-measurement.md)
- [Privacy controls](privacy-controls.md)
- [Reporting dashboard](reporting-dashboard.md)
- [ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md)
- [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Data retention](../16-security-and-privacy/data-retention.md)
