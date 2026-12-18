# ADR-006: Hosting and Infrastructure

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, owner
**Related:** [Infrastructure architecture](../../21-infrastructure-and-devops/infrastructure-architecture.md), [Hosting evaluation](../../21-infrastructure-and-devops/hosting-evaluation.md)

---

## Context

The site must be fast globally, serve Sri Lankan and international visitors,
host Next.js, Postgres, Redis, object storage and workers, and remain
cloud-agnostic enough to move. Budget is unknown; traffic starts low with
spiky public-launch potential.

## Decision

Adopt a **hybrid, portable** approach:

- **AWS** as the primary cloud: ECS Fargate (web + worker), RDS PostgreSQL,
  ElastiCache Redis, S3, SES, CloudWatch.
- **Cloudflare** for DNS, CDN, WAF, bot management and DDoS protection.
- **Terraform** (or OpenTofu) for infrastructure as code; one module per
  environment.
- Container images (OCI) so the app can run on Vercel, Fly.io, Render or any
  Kubernetes cluster with minimal change.
- A documented **Vercel + managed Postgres** variant as the fast-start
  alternative.

## Alternatives considered

| Option | Assessment |
| --- | --- |
| Vercel + Neon/Supabase + Cloudflare | Excellent DX, higher cost at scale, platform coupling; good preview environment |
| Cloudflare Workers + R2 + D1 | Edge performance, but runtime constraints for AI/3D-heavy Node workloads and D1 maturity |
| GCP | Comparable; no compelling advantage for this team |
| Azure | Enterprise integrations; not needed |
| Single VPS | Cheap but poor resilience and ops burden |
| Kubernetes | Powerful but overkill for a small team at launch |

## Consequences

**Positive:** strong global edge, managed data services, container portability, mature IaC, cost can start small.

**Negative:** AWS complexity and egress costs; two vendors; IAM discipline required. Mitigation: Terraform reviews, least privilege, Cloudflare caching to reduce origin egress.

## Cost, scaling, security, maintenance

- Low traffic: Fargate tasks 2× small, RDS `db.t4g.micro/small`, small Redis, S3.
- Scale: autoscaling on CPU/requests; RDS vertical/replica scaling; CloudFront/Cloudflare caching.
- Security: private subnets, security groups, WAF, TLS everywhere, secrets in AWS Secrets Manager, no long-lived keys.
- Maintenance: patching via managed services; IaC drift checks; monthly cost review.
- Lock-in: medium but mitigated by containers, Postgres, S3 API and Terraform.

## Validation

Phase 1 deploys staging on AWS + Cloudflare with IaC, measures cost and deploy time, and tests DNS/rollback. The Vercel variant is kept as a fallback for preview deployments.

## Related documents

- [Environment strategy](../../21-infrastructure-and-devops/environment-strategy.md)
- [CI/CD](../../21-infrastructure-and-devops/ci-cd.md)
- [DNS and domain](../../21-infrastructure-and-devops/dns-and-domain.md)
- [Disaster recovery](../../21-infrastructure-and-devops/disaster-recovery.md)
