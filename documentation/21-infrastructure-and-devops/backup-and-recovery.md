# Backup and recovery

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, technical lead, owner
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-003, REQ-INF-005

## 1. Purpose

This document defines the backup policy for the production services
(RDS, S3) and the recovery objectives. It complements
[Disaster recovery](disaster-recovery.md).

## 2. Scope

Covers backup and restore of RDS PostgreSQL, S3 object storage and
secrets. It does not cover application-level data exports.

## 3. Backup policy

| Service | Backup method | Notes |
| --- | --- | --- |
| RDS PostgreSQL | Automated snapshots with PITR | Restore to a point in time |
| S3 | Versioned buckets with lifecycle rules | Restore individual object versions |
| Secrets | Secrets Manager with versioning and rotation | Rotation policy defined here |
| ECS/Fargate | Task definitions in IaC | Recreate from IaC |

Backup retention periods are defined per service and are part of the
backup policy review.

## 4. Recovery objectives

Recovery point objective (RPO) and recovery time objective (RTO)
values are set by the owner ([OWNER INPUT REQUIRED]).

## 5. Restore drills

- Restore drills are run quarterly for database and object storage.
- A restore drill verifies the restore procedure end to end and
  records the result.

## 6. Secrets rotation

- Secrets are rotated on a defined schedule and immediately on
  suspected compromise.
- Rotation is performed through the secrets manager; no manual files.

## 7. DR runbook

The DR runbook (see [Disaster recovery](disaster-recovery.md)) defines
the step-by-step restore and fail-over procedures.

## 8. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-INFRA-01 | Restore point unrecoverable | PITR enabled and tested |
| R-INFRA-02 | Secrets lost | Secrets Manager versioning |

## 9. Acceptance criteria

- [ ] Backups exist for RDS, S3 and secrets.
- [ ] Restore drill schedule is defined.

## 10. Related documentation

- [Disaster recovery](disaster-recovery.md)
- [Infrastructure architecture](infrastructure-architecture.md)
- [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
