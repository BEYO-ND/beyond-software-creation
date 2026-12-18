# ADR-007: Source Control and CI/CD

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, owner
**Related:** [CI/CD](../../21-infrastructure-and-devops/ci-cd.md), [Deployment](../../21-infrastructure-and-devops/deployment.md)

---

## Context

A small team needs reliable review, automated quality gates, secure secrets handling, preview environments and reproducible deployments across dev/staging/production.

## Decision

- **Git + GitHub** for source control, pull requests and code review.
- **GitHub Actions** for CI/CD.
- **Trunk-based development** with short-lived branches and feature flags.
- Pipeline stages: lint → typecheck → unit/component tests → build → security scans → E2E against preview → deploy staging → manual gate → production.
- **Terraform** applies via approved workflow with OIDC to AWS (no long-lived keys).
- Artifacts: container images tagged with commit SHA, stored in ECR; SBOM generated; provenance attested where feasible.

## Alternatives considered

| Option | Assessment |
| --- | --- |
| GitLab CI + GitLab | Excellent integrated DevSecOps; migration cost if the team uses GitHub |
| Bitbucket Pipelines | Adequate; smaller ecosystem |
| Jenkins | Flexible, heavy maintenance |
| CircleCI | Good speed; external vendor |
| Argo CD (GitOps) | Excellent at scale; can be added later for Kubernetes |

## Consequences

**Positive:** ubiquitous, strong PR UX, vast action ecosystem, OIDC to AWS, preview deployments via Vercel or container.

**Negative:** Actions supply-chain risk (pin actions by SHA, least-privilege tokens), runner minutes cost. Mitigation: allowlisted actions, Dependabot, branch protection, required reviews.

## Cost, scaling, security, maintenance

- Free tier covers early usage; runners scale with team.
- Security: branch protection, signed commits optional, secret scanning, environment protection rules, manual production approval.
- Maintenance: keep workflows in reviewed reusable files.

## Validation

A skeleton pipeline with all gates on a hello-world Next.js app before Phase 1 implementation.

## Related documents

- [CI/CD](../../21-infrastructure-and-devops/ci-cd.md)
- [Release acceptance](../../22-testing-and-quality/release-acceptance.md)
- [ADR-006](ADR-006-hosting.md)
