# Infrastructure architecture

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, architects, security reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-001, REQ-INF-002, REQ-INF-003, REQ-INF-005

## 1. Purpose

This document defines the target infrastructure topology, module boundaries,
infrastructure as code, environment separation, container strategy, secrets
and network design. It implements the recommended shape in
[ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
and the logical container view in
[System architecture](../15-technical-architecture/system-architecture.md).

## 2. Scope

Covers the cloud topology, module boundaries and environment strategy.
It does not cover vendor-specific pricing (see
[Hosting evaluation](hosting-evaluation.md)) or disaster recovery
procedures (see [Backup and recovery](backup-and-recovery.md)).

## 3. Topology

```mermaid
flowchart TB
    V[Visitor] --> CF[Cloudflare edge: DNS, CDN, WAF]
    CF --> ALB[ALB]
    ALB --> ECS[ECS Fargate: web + worker]
    ECS --> RDS[(RDS PostgreSQL)]
    ECS --> REDIS[(Redis)]
    ECS --> S3[(S3)]
    ECS --> SM[AWS Secrets Manager]
    ECS --> OBS[CloudWatch / Grafana]
```

- **Cloudflare** provides DNS, CDN, WAF and DDoS protection at the edge.
- **AWS** provides ECS Fargate (web and worker containers), RDS
  PostgreSQL, Redis, S3, SES and Secrets Manager.
- External providers (LLM, voice, email, Plausible, Sentry) are reached
  through provider abstraction interfaces.

## 4. Module boundaries

| Module | Responsibility | Boundary rule |
| --- | --- | --- |
| `modules/content` | Content repository and localisation | No access to other modules' tables |
| `modules/design` | Design system components | Presentational only |
| `modules/enquiry` | Enquiries, uploads, notifications | Depends on interfaces only |
| `modules/ai` | AI gateway, agents, retrieval | Provider adapters behind interfaces |
| `modules/voice` | Voice sessions, STT/TTS adapters | Provider adapters behind interfaces |
| `modules/notify` | Email, WhatsApp, SMS adapters | Provider adapters behind interfaces |
| `modules/analytics` | Event mapping and dispatch | Plausible only |
| `modules/security` | Auth guards, rate limits, validation | Redis and Postgres access via interfaces |
| `modules/integrations` | CRM, scheduling, webhooks | Adapter interfaces |
| `modules/jobs` | Queue definitions and handlers | Redis queue only |

## 5. Infrastructure as code

- IaC is managed with Terraform or OpenTofu (one tool to be chosen).
- One module per environment: local, preview, staging, production.
- Modules are reviewed like code; no manual infrastructure changes.

## 6. Environments

| Environment | Purpose | Data |
| --- | --- | --- |
| Local | Development | Seeded synthetic data |
| Preview | Per-PR review | Synthetic |
| Staging | Pre-production validation | Synthetic or anonymised |
| Production | Public | Real |

See [Environment strategy](environment-strategy.md).

## 7. Container strategy

- Containers are OCI images built from the application source.
- Web and worker run as separate ECS Fargate services for independent
  scaling.
- Images are tagged with the commit SHA and stored in ECR.
- Local development uses Docker Compose; no images are pushed locally.

## 8. Secrets

- Secrets live in AWS Secrets Manager (or the selected managed secret
  store); no secrets in code or configuration files.
- Secrets are injected at runtime and never logged.

## 9. Network

- Cloud infrastructure uses private subnets for RDS and Redis.
- Security groups define least-privilege access between services.
- S3 access goes through the S3 API or a VPC endpoint where possible.
- TLS terminates at the edge and is enforced on internal traffic.

## 10. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-INFRA-01 | Manual infrastructure drift | IaC review and drift checks |
| R-INFRA-02 | Overly broad network rules | Security group review per service |
| R-INFRA-03 | Secrets leaked in logs | Redaction and no-secret logging rules |

## 11. Acceptance criteria

- [ ] Topology matches the documented shape.
- [ ] Module boundaries are enforced by interfaces.
- [ ] IaC is used for all environments.

## 12. Related documentation

- [System architecture](../15-technical-architecture/system-architecture.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
- [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
- [ADR-007](../15-technical-architecture/architecture-decision-records/ADR-007-source-control-cicd.md)
- [Environment strategy](environment-strategy.md)
- [Hosting evaluation](hosting-evaluation.md)
