# Monitoring

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, on-call, technical lead
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-003

## 1. Purpose

This document defines the monitoring stack, the signals to collect
(metrics, logs, traces, errors, 3D frame rate, AI latency and cost),
alerting thresholds, on-call and SLOs.

## 2. Scope

Covers production monitoring of the deployed platform. Tool
configuration and alerting thresholds are set by the owner
([OWNER INPUT REQUIRED] for SLOs).

## 3. Tools

| Tool | Purpose |
| --- | --- |
| CloudWatch | AWS metrics and logs |
| Grafana | Dashboards from metrics |
| Sentry | Client-side and server-side errors |
| Plausible | Cookieless web analytics (per ADR-009) |

## 4. Signals

| Signal | Type | Notes |
| --- | --- | --- |
| HTTP request rate, error rate | Metric | Per service and environment |
| Container CPU, memory, restart count | Metric | ECS/Fargate |
| 3D frame rate | Metric | Where 3D is enabled; degrade on low FPS |
| AI latency and cost | Metric | Per AI feature; cost controls |
| Logs | Log | Structured, with correlation IDs |
| Traces | Trace | Across web, API and AI calls |
| Errors | Error | Sentry plus synthetic error checks |

## 5. Alerting thresholds

Thresholds are provisional and will be set from baseline data
([OWNER INPUT REQUIRED]).

## 6. On-call

- On-call follows the operational model; escalation is defined there.
- Alerts are routed to the on-call rotation; no silent paging.

## 7. SLOs

SLO targets are set by the owner ([OWNER INPUT REQUIRED]); no SLO is
claimed before values exist.

## 8. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-INFRA-01 | Alert fatigue | Thresholds tuned from baseline |
| R-INFRA-02 | Missing signals | Signal inventory reviewed at phase gates |

## 9. Acceptance criteria

- [ ] Each signal has a tool and a destination.
- [ ] SLOs and thresholds are owner-defined.

## 10. Related documentation

- [Infrastructure architecture](infrastructure-architecture.md)
- [Backup and recovery](backup-and-recovery.md)
- [Disaster recovery](disaster-recovery.md)
- [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
