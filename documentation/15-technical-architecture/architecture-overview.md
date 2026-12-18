# Architecture Overview

**Status:** Proposed (awaiting owner/technical sign-off)
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, architects, security reviewers, future development agents
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-001 … REQ-ARC-005

---

## 1. Purpose

A map of the BEYO.ND system architecture: principles, logical layers, major
components, data flows and the decisions that shaped them. Details live in the
sibling documents and ADRs.

## 2. Architectural drivers

| Driver | Source | Consequence |
| --- | --- | --- |
| Premium 3D + traditional pages | Owner brief | Hybrid rendering, progressive enhancement |
| WCAG 2.2 AA | Owner brief | DOM-first content, canvas as enhancement |
| Privacy-first | Owner brief | Minimal data, provider abstraction, retention |
| English + Sinhala | Owner brief | Locale routing, CMS localization, Sinhala-aware design |
| AI experiences with honesty | Owner brief | Retrieval grounding, evaluation, human review |
| Small team, enterprise quality | Assumption | Boring, managed services; TypeScript-first |
| Cloud-agnostic, hybrid | Owner brief | Containers + open standards + IaC |
| Future client portal | Owner brief | Modular boundaries, shared identity possible |
| SEO-critical public site | Business need | SSR/SSG, structured data, fast HTML |

## 3. Principles

1. **Content first, immersion second.** Essential information is server-rendered
   HTML; 3D enhances it.
2. **Modular monolith, then extract.** Start with a well-structured Next.js
   application; extract AI/voice services when load or security isolation
   justifies it.
3. **Provider abstraction at every volatile edge.** AI, voice, email, SMS,
   WhatsApp, storage, analytics.
4. **Secure by default.** Least privilege, private buckets, signed URLs,
   validated inputs, no secrets in code.
5. **Boring where it matters.** PostgreSQL, object storage, containers, IaC.
6. **One primary language.** TypeScript for product; Python isolated to ML
   research notebooks/services.
7. **Observable.** Structured logs, traces, metrics, error tracking, AI evals.
8. **Portable.** Open formats (glTF, WebP/AVIF, Markdown export from CMS),
   container images, Terraform.

## 4. System context

```mermaid
flowchart LR
    V[Visitor] -->|HTTPS| WEB[BEYO.ND Public Website]
    WEB --> CMS[(CMS)]
    WEB --> DB[(PostgreSQL)]
    WEB --> OBJ[(Object Storage)]
    WEB --> AI[AI Orchestration]
    AI --> LLM[LLM Providers]
    AI --> VEC[(pgvector)]
    AI --> OBS[AI Observability]
    WEB --> VOICE[Voice Services]
    VOICE --> STT[STT Provider]
    VOICE --> TTS[TTS Provider]
    WEB --> MAIL[Email Provider]
    WEB --> WA[WhatsApp Business]
    WEB --> SMS[SMS Provider]
    WEB --> AN[Analytics]
    WEB --> MON[Monitoring]
    ADMIN[BEYO.ND Staff] --> CMS
    WEB -.future.-> PORTAL[Client Portal]
```

## 5. Logical layers

| Layer | Responsibility | Candidate technology |
| --- | --- | --- |
| Presentation | Pages, layouts, design system, 3D canvas | Next.js App Router, React, Tailwind, R3F |
| Edge | DNS, CDN, WAF, rate limiting | Cloudflare |
| Application | Routing, server actions, APIs, enquiry, auth | Next.js server runtime (Node) |
| Content | Editorial models, localization, workflows, RBAC | Payload CMS |
| Intelligence | Agents, orchestration, grounding, evals | TypeScript AI service (AI SDK), Langfuse |
| Voice | STT/TTS, real-time transport, VAD | Provider adapters, LiveKit/Pipecat (evaluation) |
| Data | Relational data, vectors, cache, search, files | PostgreSQL + pgvector, Redis, S3, Meilisearch (later) |
| Integration | Email, WhatsApp, SMS, scheduling, CRM | Adapter modules, webhooks, queue |
| Operations | IaC, CI/CD, monitoring, logs, backups | Terraform, GitHub Actions, Sentry, OTel, Grafana |

## 6. Runtime topology (recommended)

```mermaid
flowchart TB
    subgraph CF[Cloudflare]
      DNS[DNS + CDN + WAF]
    end
    subgraph AWS[AWS Region]
      ALB[Load Balancer]
      subgraph ECS[ECS Fargate]
        WEB1[web container]
        WORK[worker container]
      end
      RDS[(RDS PostgreSQL)]
      REDIS[(ElastiCache Redis)]
      S3[(S3 assets & uploads)]
      SES[SES email]
      CW[CloudWatch logs/metrics]
    end
    subgraph External[External providers]
      LLM[LLM providers]
      VOZ[Voice providers]
      PLAUS[Plausible]
      SENTRY[Sentry]
      WAAPI[WhatsApp Cloud API]
    end
    V[Visitor] --> DNS --> ALB --> WEB1
    WEB1 --> RDS
    WEB1 --> REDIS
    WEB1 --> S3
    WEB1 --> SES
    WEB1 --> LLM
    WEB1 --> VOZ
    WEB1 --> PLAUS
    WEB1 --> SENTRY
    WORK --> RDS
    WORK --> WAAPI
    WORK --> SES
    WEB1 --> CW
    WORK --> CW
```

This is the **recommended production shape**, not a commitment: a Vercel +
managed Postgres variant is documented as the fallback (ADR-006). Local
development uses Docker Compose with Postgres, Redis and MinIO.

## 7. Major components

| Component | Description | Document |
| --- | --- | --- |
| Public Web App | Next.js routes, RSC, pages, design system | [Frontend](frontend-architecture.md) |
| CMS Admin | Payload admin for editorial content and RBAC | [CMS architecture](../12-cms-and-administration/administration-architecture.md) |
| Enquiry Service | Forms, validation, references, uploads, notifications | [Contact system](../13-enquiry-and-crm/contact-system.md) |
| AI Gateway | Provider abstraction, prompts, tools, guardrails | [AI architecture](../10-ai-ecosystem/ai-architecture.md) |
| Agent Orchestrator | Multi-step discovery/assessment flows | [Agent orchestration](../10-ai-ecosystem/agent-orchestration.md) |
| Voice Gateway | Streaming STT/TTS, VAD, interruption | [Voice architecture](../08-digital-character/voice-architecture.md) |
| 3D Runtime | R3F scenes, asset loading, quality manager | [3D universe architecture](../07-three-dimensional-experience/3d-universe-architecture.md) |
| Character Runtime | Animation state machine, lip-sync, controls | [Animation specification](../08-digital-character/animation-specification.md) |
| Integration Layer | Provider adapters, outbox, webhooks | [Integration strategy](../14-integrations-and-communications/integration-strategy.md) |
| Identity | Admin auth (CMS), portal entry (future) | [Authentication](authentication.md) |

## 8. Key request flows

### 8.1 Public page render

1. Visitor requests `/engineering/...`.
2. Cloudflare edge serves cached HTML if valid; otherwise forwards.
3. Next.js resolves locale, fetches Payload content (cached), renders RSC HTML.
4. Client hydrates only interactive islands (navigation, 3D enhancer, character launcher).
5. Analytics event sent without cookies.

### 8.2 Enquiry submission

1. Visitor completes a multi-step form (optional AI-assisted draft).
2. Client-side validation; Turnstile challenge; rate limit.
3. Server validates (Zod), sanitises, stores enquiry in Postgres with reference
   number, uploads to private S3 via signed URL.
4. Outbox event → email acknowledgement (bilingual) + internal notification.
5. CRM sync adapter (idempotent) if configured.
6. Status page shows the reference; no personal data in URLs.

### 8.3 AI-assisted discovery

1. Visitor consents to AI processing and data handling.
2. Orchestrator retrieves approved knowledge (company facts, service catalogue).
3. Structured questions; tool calls restricted to read-only site knowledge.
4. Draft brief produced with labels and citations to BEYO.ND content.
5. Visitor reviews and edits; only then can it be submitted as an enquiry.
6. Conversation retention per policy; deletion available.

### 8.4 3D scene load

1. HTML content and fallback render first.
2. Capability check (WebGL2/WebGPU, memory, reduced motion, save-data).
3. If capable, dynamically import the scene chunk, load compressed GLB/KTX2
   with LOD, render at adaptive DPR.
4. UI chrome remains DOM; scene communicates via an accessibility bridge.
5. On failure or low FPS, degrade quality or switch to static fallback.

## 9. Data architecture summary

- **PostgreSQL** is the system of record: CMS content, enquiries, users,
  settings, audit logs, embeddings (`pgvector`).
- **Redis** for cache, rate limits, sessions where appropriate, job queues.
- **S3-compatible object storage** for media and visitor uploads (private
  buckets, signed URLs, lifecycle rules).
- **Search:** Postgres FTS initially; Meilisearch later.
- **Analytics:** Plausible (aggregate, cookieless).
- Full details: [database architecture](database-architecture.md),
  [storage architecture](storage-architecture.md),
  [search architecture](search-architecture.md).

## 10. Cross-cutting concerns

| Concern | Approach | Document |
| --- | --- | --- |
| Security | OWASP ASVS L2 target, threat model, least privilege | [Security strategy](../16-security-and-privacy/security-strategy.md) |
| Privacy | Data minimisation, consent, retention, DPAs | [Privacy requirements](../16-security-and-privacy/privacy-policy-requirements.md) |
| Accessibility | WCAG 2.2 AA, DOM equivalents | [Accessibility standards](../19-performance-and-accessibility/accessibility-standards.md) |
| Performance | Budgets, CDN, RSC, adaptive 3D | [Performance budgets](../19-performance-and-accessibility/performance-budgets.md) |
| i18n | `next-intl`, `/` and `/si`, CMS localization | [Localization architecture](../17-internationalization/localization-architecture.md) |
| Observability | OTel traces, Sentry, structured logs, AI evals | [Monitoring](../21-infrastructure-and-devops/monitoring.md) |
| Cost | Budgets, scale-to-low, caching | [Hosting evaluation](../21-infrastructure-and-devops/hosting-evaluation.md) |

## 11. Environments

| Environment | Purpose | Data | Access |
| --- | --- | --- | --- |
| Local | Development | Seeded synthetic | Developer |
| Preview | Per-PR review | Synthetic | Team |
| Staging | Pre-production validation | Synthetic/anonymised | Team + QA |
| Production | Public | Real | Least privilege |

## 12. Decisions at a glance

See the [decision register](../00-project-governance/decision-register.md) and
the [ADR directory](architecture-decision-records/). Key ones: Next.js +
TypeScript (ADR-001), R3F/Three.js with WebGPU progressive (ADR-003), Payload CMS
(ADR-004), PostgreSQL (ADR-005), AWS + Cloudflare (ADR-006), AI provider
abstraction with Langfuse (ADR-010).

## 13. Quality attributes

| Attribute | Scenario | Response |
| --- | --- | --- |
| Performance | Mobile visitor on 4G opens Home | HTML in < 2 s; 3D deferred |
| Accessibility | Screen-reader user explores Engineering | Full content in DOM; no canvas dependency |
| Resilience | AI provider outage | Feature degrades, static content unaffected |
| Security | Malicious upload | Type/size validation, private bucket, scanning |
| Privacy | Visitor requests deletion | Documented workflow within retention window |
| Scalability | Traffic spike | Stateless web tier + managed DB + CDN |
| Maintainability | New industry page | CMS content type + template, no core rewrite |

## 14. Acceptance criteria

- [ ] Owner/technical lead approves the runtime topology.
- [ ] Every major component has an owning document.
- [ ] No contradiction between ADRs and architecture documents.
- [ ] Threat model covers the topology.

## Related documents

- [Technology evaluation](technology-evaluation.md)
- [System architecture](system-architecture.md)
- [Architecture decision records](architecture-decision-records/)
- [Infrastructure architecture](../21-infrastructure-and-devops/infrastructure-architecture.md)
