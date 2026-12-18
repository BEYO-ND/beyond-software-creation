# CI/CD

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, technical lead
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-002, REQ-ARC-003

## 1. Purpose

This document defines the CI/CD pipeline: stages, required checks,
branch protection, secrets handling, OIDC, container build and push to
ECR, deploy strategy, rollback, approval gates and scheduled jobs. It
implements
[ADR-007](../15-technical-architecture/architecture-decision-records/ADR-007-source-control-cicd.md).

## 2. Scope

Covers the pipeline for all environments. Deployment mechanics are in
[Deployment](deployment.md).

## 3. Pipeline stages

| Stage | Runs | Required |
| --- | --- | --- |
| Lint | Pull request | Yes |
| Typecheck | Pull request | Yes |
| Unit/component tests | Pull request | Yes |
| Build | Pull request | Yes |
| Security scans | Pull request | Yes – Critical/High findings block |
| E2E against preview | Pull request | Recommended; required before release |
| IaC plan/apply | Staging and production | Manual gate |
| Container build and push to ECR | Every merge to main | Yes |
| Deploy staging | After required checks | Manual gate |
| Deploy production | After staging approval | Manual gate |
| Scheduled jobs | Cron | As defined |

## 4. Required checks

- Lint, typecheck and unit/component tests must pass.
- Branch protection requires passing required checks and at least one
  approving review before merge.
- Production deploy requires manual approval and passing staging checks.

## 5. Secrets and OIDC

- Secrets are stored in the managed secrets store; no long-lived keys.
- AWS access uses OIDC from GitHub Actions; no static AWS credentials.

## 6. Container build and push

- Images are OCI images built from the application source.
- Images are tagged with the commit SHA and stored in ECR.
- SBOM is generated; provenance attestation is added where feasible.

## 7. Deploy strategy

- Staging deploys use rolling deployment.
- Production uses rolling or blue/green depending on the health check
  results; the choice is recorded per release.

## 8. Rollback

- A rollback re-deploys the previous commit SHA image.
- Rollback criteria: failed health checks, errors rate above threshold,
  failed E2E, or failed migration.

## 9. Scheduled jobs

- Scheduled jobs (for example backups verification, synthetic checks)
  run on a schedule with alerting on failure.

## 10. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-INFRA-01 | Actions supply-chain compromise | Pin actions by SHA, least-privilege tokens |
| R-INFRA-02 | Missing required checks | Branch protection rules reviewed |

## 11. Acceptance criteria

- [ ] All required checks are mandatory.
- [ ] Images are pushed to ECR with commit SHA tags.
- [ ] Production deploys require manual approval.

## 12. Related documentation

- [Deployment](deployment.md)
- [Environment strategy](environment-strategy.md)
- [ADR-007](../15-technical-architecture/architecture-decision-records/ADR-007-source-control-cicd.md)
- [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
