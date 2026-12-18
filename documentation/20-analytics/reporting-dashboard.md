# Reporting dashboard

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** business owners, data analysts, engineers
**Last updated:** 2026-12-18
**Related requirements:** REQ-ANL-001, REQ-ANL-002

## 1. Purpose

This document defines the metrics dashboard for anonymous traffic,
journeys, funnels, content, AI effectiveness and cost by feature. It
implements the reporting direction in
[ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md)
and the measurement design in [Analytics strategy](analytics-strategy.md).

## 2. Scope

Covers read-only aggregate reporting for the public website. Staff
operational dashboards (logs, traces, alerts) are described in the
infrastructure documents.

## 3. Dashboard design

| View | Metrics | Data source |
| --- | --- | --- |
| Traffic | Page views, unique sessions, devices, locales | Plausible (cookieless) |
| Top pages | Views per page, top pages | Plausible |
| Journeys | Path-based journeys, step transitions | Plausible + server-side events |
| Funnels | Funnel step counts and conversion ratios | Server-side events in our Postgres |
| Content | Content views, engagement, search terms (aggregates) | Plausible |
| AI effectiveness | AI feature usage, latency, cost, eval tags | Server-side events + AI observability |
| Cost by feature | Cost per feature, cost per funnel step | Infrastructure cost data |

## 4. Privacy-safe aggregation

- Only aggregate values are shown: counts, ratios and comparisons.
- No per-visitor data, lists of visitors or contact details are shown.
- Data shown is limited to what the business questions require.

## 5. Data shown

| Item | Shown | Not shown |
| --- | --- | --- |
| Page views | Counts per page path | Visitor identity |
| Funnels | Step counts and ratios | Visitor lists |
| AI | Usage, latency, cost, eval tags | Personal data |
| Cost | Cost by feature and environment | Billing account details |

## 6. Refresh cadence

- Plausible-derived traffic, top pages and journeys: near real time.
- Server-side Postgres funnel and delivery events: hourly batch.
- Cost by feature: daily.

## 7. Export

- CSV and JSON exports are available via an authenticated staff API.
- Exports contain aggregates only.

## 8. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-ANALYTICS-01 | Per-visitor data appears in a view | Access control and aggregate-only queries |
| R-ANALYTICS-02 | Export exposes personal data | Export schema restricted to aggregate fields |

## 9. Acceptance criteria

- [ ] Every view shows aggregates only.
- [ ] Funnel and delivery data come from our Postgres.
- [ ] Exports are aggregate-only and access controlled.

## 10. Related documentation

- [Analytics strategy](analytics-strategy.md)
- [Event taxonomy](event-taxonomy.md)
- [Conversion measurement](conversion-measurement.md)
- [Privacy controls](privacy-controls.md)
- [ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md)
- [Monitoring](../21-infrastructure-and-devops/monitoring.md)
