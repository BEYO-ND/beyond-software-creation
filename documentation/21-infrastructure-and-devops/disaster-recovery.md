# Disaster recovery

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, technical lead, owner
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-003, REQ-INF-005

## 1. Purpose

This document defines the disaster recovery strategies, dependency
map, recovery objectives, restore procedures and the quarterly drill
and communication plan.

## 2. Scope

Covers recovery from the AWS + Cloudflare topology. Backup and restore
policy is in [Backup and recovery](backup-and-recovery.md).

## 3. DR strategies

| Strategy | Description | RTO / RPO |
| --- | --- | --- |
| Backup + restore | Restore from backups | Owner-defined ([OWNER INPUT REQUIRED]) |
| Pilot light | Minimal always-on services; restore from backup | Owner-defined |
| Warm standby | Scaled standby environment in another region | Owner-defined |

## 4. Dependency map

| Dependency | Failure impact | Mitigation |
| --- | --- | --- |
| Cloudflare edge | Site unavailable | DNS and proxy config in IaC |
| ECS Fargate | Application unavailable | Redundant tasks and health checks |
| RDS PostgreSQL | Data unavailable | PITR and snapshots |
| Redis | Cache and rate limits degraded | Fail-open cache, fail-closed abuse checks |
| S3 | Media and uploads unavailable | Versioned storage and restore |
| External providers | AI, voice, email unavailable | Circuit breakers and fallbacks |

## 5. Recovery objectives

RTO and RPO are owner-defined ([OWNER INPUT REQUIRED]).

## 6. Restore procedures

Restore follows the runbook in
[Backup and recovery](backup-and-recovery.md) and the quarterly
drills; the exact steps are recorded there.

## 7. Quarterly drills

- A restore drill is run each quarter.
- Results are recorded and any gap is remediated.

## 8. Communication plan

- On-call and incident communication follow the operational model.
- Stakeholders are notified per the communication plan in the
  operations documentation (see `24-operations-and-maintenance/`).

## 9. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-INFRA-01 | RTO too long | Warm standby or multi-AZ design |
| R-INFRA-02 | Restore untested | Quarterly drills |

## 10. Acceptance criteria

- [ ] At least one DR strategy is selected.
- [ ] Quarterly drills are scheduled.

## 11. Related documentation

- [Backup and recovery](backup-and-recovery.md)
- [Infrastructure architecture](infrastructure-architecture.md)
- [Monitoring](monitoring.md)
- [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
