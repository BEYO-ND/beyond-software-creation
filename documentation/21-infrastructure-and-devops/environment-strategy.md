# Environment strategy

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, QA, technical lead
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-002

## 1. Purpose

This document defines the separation of local, preview, staging and
production environments, per-environment data, configuration handling,
feature flags and promotion to production.

## 2. Scope

Covers environment separation and promotion. Deployment mechanics are in
[CI/CD](ci-cd.md) and [Deployment](deployment.md).

## 3. Environment separation

| Environment | Purpose | Data |
| --- | --- | --- |
| Local | Development on developer machines | Seeded synthetic |
| Preview | Per-PR review | Synthetic |
| Staging | Pre-production validation | Synthetic or anonymised |
| Production | Public | Real |

Databases, storage buckets and secrets are separate per environment; the
same IaC module is applied with different variable values (see
[Infrastructure architecture](infrastructure-architecture.md)).

## 4. Configuration

- Configuration is supplied via environment variables per environment.
- Secrets are stored in the managed secrets store and injected at
  runtime; never in code or committed files.

## 5. Feature flags

- Feature flags are evaluated per environment and per release.
- Flags are defined in configuration; no code branches are used for
  environment-specific behaviour.

## 6. Preview environments

- Each pull request gets a preview environment.
- Previews are deployed from the commit SHA and destroyed when the PR
  is closed.

## 7. Production promotion

- Promotion from staging to production follows the release checklist in
  [Deployment](deployment.md).
- Production promotion requires approval and passing required checks.

## 8. Local development

- Local development uses Docker Compose with Postgres, Redis and object
  storage; synthetic data is seeded.

## 9. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-INFRA-01 | Shared state between environments | Separate resources per environment |
| R-INFRA-02 | Secrets in configuration | Secrets manager injection only |

## 10. Acceptance criteria

- [ ] Each environment has its own data and configuration.
- [ ] Previews exist per pull request.
- [ ] Production promotion is gated.

## 11. Related documentation

- [Infrastructure architecture](infrastructure-architecture.md)
- [CI/CD](ci-cd.md)
- [Deployment](deployment.md)
- [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
