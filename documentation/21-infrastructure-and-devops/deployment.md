# Deployment

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, technical lead
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-002

## 1. Purpose

This document defines the deployment flow, health checks, zero-downtime
patterns, rollback criteria, release checklist, environment promotion
and preview URLs. It complements [CI/CD](ci-cd.md).

## 2. Scope

Covers deployment mechanics for staging and production. Infrastructure
topology is in [Infrastructure architecture](infrastructure-architecture.md).

## 3. Deployment flow

1. Merge to main triggers container build and push to ECR with the commit
   SHA tag.
2. Required checks must pass.
3. Staging is deployed from the main branch.
4. Production promotion follows the release checklist below and
   requires staging approval.

## 4. Health checks

- Readiness: container reports ready when the HTTP server responds.
- Liveness: container reports alive; failures trigger restart.
- The load balancer removes unhealthy tasks automatically.

## 5. Zero-downtime patterns

- Rolling deployment: tasks are replaced gradually with health checks
  between replacements.
- Blue/green: a full new deployment is prepared and switched over only
  when health checks pass; the previous deployment remains until cut
  over is verified.
- Migrations run as a separate step before traffic shift, using expand/contract so old and new tasks stay compatible during the rollout.

## 6. Rollback criteria

- Health checks fail for the new deployment.
- Error rate or latency exceeds the monitoring thresholds.
- Required E2E tests fail on the deployed environment.
- A migration is found to be unsafe.

## 7. Release checklist

- [ ] Required checks pass.
- [ ] Staging deployment healthy.
- [ ] Migration tested on staging.
- [ ] Approval obtained for production.
- [ ] Rollback plan available.

## 8. Environment promotion

- Promotion from staging to production follows the checklist and
  approval gate; see [Environment strategy](environment-strategy.md).

## 9. Preview URLs

- Each pull request receives a preview URL.
- Preview URLs are per PR and destroyed when the PR closes.

## 10. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-INFRA-01 | Bad release takes down production | Health checks and blue/green cutover |
| R-INFRA-02 | Migrations break old tasks | Expand/contract migrations, tested on staging |

## 11. Acceptance criteria

- [ ] Deployments pass health checks before traffic shift.
- [ ] Rollback is possible for any release.

## 12. Related documentation

- [CI/CD](ci-cd.md)
- [Environment strategy](environment-strategy.md)
- [Monitoring](monitoring.md)
- [ADR-007](../15-technical-architecture/architecture-decision-records/ADR-007-source-control-cicd.md)
