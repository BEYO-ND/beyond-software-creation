# Hosting evaluation

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** architects, technical lead, owner
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-001, REQ-INF-005

## 1. Purpose

This document evaluates hosting options for the BEYO.ND website:
AWS + Cloudflare, Vercel + managed database, Cloudflare Workers + R2/D1,
and a VPS. It compares cost at scale, lock-in, operational burden and
edge performance. It implements the portable direction in
[ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md).

## 2. Scope

Covers hosting and data-store choices only. Deployment mechanics are in
[CI/CD](ci-cd.md) and [Deployment](deployment.md).

## 3. Evaluation criteria

| Criterion | Weight | Meaning |
| --- | --- | --- |
| Cost at scale | High | Steady-state cost as traffic and data grow |
| Lock-in | High | Ease of moving to another provider |
| Ops burden | High | Operational effort for the team |
| Edge performance | Medium | Global latency and caching behaviour |
| Portability | Medium | Container or open-standards compatibility |

## 4. Options

| Option | Cost at scale | Lock-in | Ops burden | Edge performance | Notes |
| --- | --- | --- | --- | --- | --- |
| AWS + Cloudflare | Medium | Medium | High | High | ECS Fargate, RDS, ElastiCache, S3, Secrets Manager; Cloudflare for DNS/CDN/WAF |
| Vercel + managed database | High | High | Low | High | Fast previews; platform coupling for data and storage |
| Cloudflare Workers + R2/D1 | Medium | High | Medium | High | Edge runtime constraints for Node/3D-heavy workloads |
| VPS | Low | High | High | Low | Poor resilience and scaling |

## 5. Recommendation

**AWS + Cloudflare** is recommended as the primary hosting option, because
it follows [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md):
managed data services, container portability and a documented Vercel
variant as a fallback for preview deployments. The Vercel variant remains
a documented alternative.

**Indicative list prices (accessed 2026-12-18).** These are unit list prices,
not a quote. They exclude data transfer, load balancer, NAT gateway,
CloudWatch, storage, backups, support plans, taxes, discounts and regional
differences. A workload-based cost model is required before any commitment.

| Component | Indicative list price | Notes |
| --- | --- | --- |
| AWS Fargate (Linux/x86, on-demand) | $0.04048 per vCPU-hour + $0.004445 per GB-hour | us-east-1 list rates; ARM and savings plans are cheaper |
| Amazon RDS PostgreSQL `db.t4g.micro` | ~$0.016/hour Single-AZ (~$11.68/month) + storage | Multi-AZ roughly doubles compute |
| Vercel Pro | $20/month per deploying seat, includes $20 usage credit | Metered usage beyond the credit |
| Cloudflare Pro / Business | $20/mo annual ($25 monthly) / $200/mo annual ($250 monthly) | Per zone |

At low traffic, fixed infrastructure components (database, load balancer,
NAT, cache) can dominate the AWS bill more than compute. That is an
`[ASSUMPTION]` to validate with a real cost model, not a conclusion.

## 6. Alternatives and lock-in risks

| Alternative | Lock-in risk | Mitigation |
| --- | --- | --- |
| Vercel + managed database | High: platform coupling for compute, database and storage | Keep container images portable; database is standard PostgreSQL |
| Cloudflare Workers + R2/D1 | High: Workers runtime and R2/D1 are Cloudflare-specific | Keep application code behind interfaces; evaluate at Phase gates |
| VPS | High: manual patching, backups and scaling | Not recommended for production |

## 7. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-INFRA-01 | Pricing assumptions wrong | Pricing evidence collected before decision (indicative units in §5; full model pending) |
| R-INFRA-02 | Vendor lock-in | Adapter interfaces and open formats; documented exit plans |

## 8. Acceptance criteria

- [ ] Each option is scored on the criteria.
- [ ] The recommendation and alternatives are recorded.
- [x] Indicative pricing researched 2026-12-18 (see §5); a full workload-based cost model is still pending.

## 9. Related documentation

- [Infrastructure architecture](infrastructure-architecture.md)
- [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
- [ADR-007](../15-technical-architecture/architecture-decision-records/ADR-007-source-control-cicd.md)
- [Risks and dependencies](../00-project-governance/risks-and-dependencies.md)
