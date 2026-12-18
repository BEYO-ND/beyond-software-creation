# System Architecture

**Status:** Proposed
**Last updated:** 2026-12-18
**Related:** [Architecture overview](architecture-overview.md), [ADR directory](architecture-decision-records/)

---

## 1. Purpose

A detailed container and component view of the BEYO.ND platform, including
module boundaries, request lifecycles, integration patterns and failure
behaviour. The overview explains *why*; this document explains *how the parts
fit together*.

## 2. Architectural style

**Modular monolith with extraction seams.** A single Next.js deployable owns
the public web surface, the CMS admin and the core APIs. Clear module
boundaries and interfaces allow the AI, voice and worker workloads to be
extracted into separate services when needed, without rewriting the domain.

Reasons:

- Small team → fewer deployables, one database, one observability stack.
- AI/voice workloads are bursty and provider-bound → natural extraction seam.
- Future portal needs a separate trust boundary → planned separately.

## 3. Context (C4 level 1)

```mermaid
flowchart LR
  Visitor([Visitor]) -->|browse, enquire, converse| Site[BEYO.ND Website]
  Staff([BEYO.ND Staff]) -->|publish, manage| Site
  Client([Client]) -.future.-> Portal[Client Portal]
  Site --> AI[AI providers]
  Site --> Voice[Voice providers]
  Site --> Comms[Email / WhatsApp / SMS]
  Site --> Search[Search engines / AI answer engines]
  Site --> CRM[CRM - future/external]
  Portal -.-> Site
```

Actors: Visitor, Staff, Client (future). External systems: AI, voice,
communications, CRM, search engines, payment (none at launch).

## 4. Containers (C4 level 2)

| Container | Responsibility | Technology | Scale |
| --- | --- | --- | --- |
| Edge | DNS, CDN, WAF, bot, DDoS | Cloudflare | Global |
| Web app | HTML/RSC, routes, server actions, APIs, admin | Next.js (Node 22 container) | Horizontal |
| Worker | Queues, emails, WhatsApp, AI batch, scheduled jobs | Node process, same codebase | Horizontal |
| CMS | Content models, workflows, RBAC, media metadata | Payload inside web app | With web |
| PostgreSQL | System of record | RDS Postgres 16 + pgvector | Vertical + replicas |
| Redis | Cache, rate limits, queue backing | ElastiCache | Small cluster |
| Object storage | Media, visitor uploads, brand assets, backups | S3 (private buckets) | Effectively unlimited |
| AI gateway | Provider abstraction, prompts, tools, guardrails | TS module → optional service | With web/worker |
| Voice gateway | Streaming STT/TTS, VAD, session | TS module → optional service | With web/worker |
| Observability | Logs, metrics, traces, errors, AI traces | CloudWatch, Grafana/OTel, Sentry, Langfuse | Managed |
| Analytics | Aggregate traffic | Plausible | Managed |

## 5. Web application modules

| Module | Responsibility | Key interfaces | Depends on |
| --- | --- | --- | --- |
| `app/(site)` | Public routes, layouts, SEO | Route segments | `modules/content`, `modules/design` |
| `app/(admin)` | CMS admin | Payload admin | `modules/cms` |
| `app/api` | Route handlers (enquiries, AI streaming, webhooks, uploads) | HTTP | `modules/*` |
| `modules/content` | Fetch/normalise CMS content per locale | `ContentRepository` | CMS, cache |
| `modules/design` | Design system components and tokens | React components | none (presentational) |
| `modules/enquiry` | Validation, references, storage, notifications | `EnquiryService` | DB, storage, `modules/notify` |
| `modules/ai` | Gateway, agents, retrieval, guardrails | `AiGateway`, `AgentRuntime` | AI SDK, pgvector, Langfuse |
| `modules/voice` | Session, STT/TTS adapters, VAD | `VoiceSession` | providers |
| `modules/character` | State machine, visemes, controls | `CharacterController` | 3D runtime |
| `modules/three` | Scene registry, quality manager, loaders | `SceneRegistry` | R3F |
| `modules/notify` | Provider adapters, templates, outbox | `EmailProvider`, `WhatsAppProvider`, `SmsProvider` | providers |
| `modules/analytics` | Event mapping and dispatch | `track(event)` | Plausible |
| `modules/security` | Auth guards, rate limits, validation, headers | middleware | Redis, Postgres |
| `modules/integrations` | CRM, scheduling, webhooks | adapters | external APIs |
| `modules/jobs` | Queue definitions and handlers | `JobQueue` | Redis, worker |

Rules:

- Modules expose a small public interface (`index.ts`) and keep internals
  private.
- Cross-module access goes through the interface, never another module's
  database tables.
- UI modules never talk to providers directly.
- Provider adapters are always behind interfaces.

## 6. Request lifecycle examples

### 6.1 Localized page request

```mermaid
sequenceDiagram
  participant V as Visitor browser
  participant CF as Cloudflare
  participant N as Next.js
  participant C as ContentRepository
  participant P as PostgreSQL
  V->>CF: GET /si/engineering/...
  CF->>N: forward (cache miss)
  N->>N: resolve locale + route
  N->>C: getPage(slug, "si")
  C->>P: localized query
  P-->>C: content + fallback metadata
  C-->>N: page model
  N-->>CF: HTML + cache headers
  CF-->>V: HTML
```

### 6.2 Enquiry with upload

```mermaid
sequenceDiagram
  participant V as Visitor
  participant N as Next.js
  participant R as Redis
  participant S as EnquiryService
  participant P as PostgreSQL
  participant O as S3
  participant Q as Outbox/worker
  V->>N: POST /api/enquiries + Turnstile token
  N->>R: rate limit check
  N->>N: verify Turnstile, validate Zod
  N->>S: create(draft)
  S->>P: insert enquiry (status received)
  S-->>V: reference + signed upload URL
  V->>O: PUT document (signed, size/type limited)
  V->>N: finalise enquiry
  S->>Q: enqueue acknowledgement + internal notification
  Q->>V: email acknowledgement (if consent)
```

### 6.3 AI streaming conversation

```mermaid
sequenceDiagram
  participant V as Visitor
  participant N as Next.js
  participant G as AiGateway
  participant L as LLM provider
  participant F as Langfuse
  V->>N: POST /api/ai/chat (message, consent, session)
  N->>G: run(agentId, context)
  G->>G: retrieve approved knowledge (pgvector)
  G->>L: stream(prompt + context + tools)
  L-->>G: tokens/tool calls
  G->>G: validate tool args, apply output policy
  G-->>N: stream
  N-->>V: SSE tokens + citations + labels
  G->>F: trace (latency, tokens, cost, eval tags)
```

## 7. Data flow and ownership

| Data | Owner module | Store | Classification |
| --- | --- | --- | --- |
| Editorial content | CMS | Postgres | Public / internal drafts |
| Media | CMS | S3 | Public / internal |
| Enquiries | Enquiry | Postgres | Confidential personal |
| Uploaded documents | Enquiry | S3 private | Confidential |
| Conversation transcripts | AI | Postgres (short retention) | Personal |
| AI traces | AI | Langfuse (redacted) | Internal |
| Admin users/roles | CMS | Postgres | Confidential |
| Audit logs | Security/CMS | Postgres (append-only) | Confidential |
| Analytics | Analytics | Plausible | Anonymous aggregate |
| Session/cache | Web | Redis | Ephemeral |

See [data classification](../16-security-and-privacy/data-classification.md).

## 8. Integration patterns

1. **Adapter interface** for every external provider.
2. **Outbox pattern** for reliable side effects (email, CRM, WhatsApp):
   write event in the same transaction, process asynchronously with retries
   and idempotency keys.
3. **Webhooks** verified with signatures, replay protection and idempotency.
4. **Circuit breakers** with timeouts and fallbacks for AI/voice/comms.
5. **No synchronous dependency** of page rendering on third-party APIs.

## 9. Failure modes

| Failure | Impact | Behaviour |
| --- | --- | --- |
| AI provider down | AI features unavailable | Static content unaffected; message + retry/other provider |
| Voice provider down | Voice unavailable | Text chat / static character remains |
| Email provider down | Acknowledgements delayed | Outbox retries; internal alert |
| Postgres down | Site degraded | Cached static pages served; error page for dynamic; alert |
| Redis down | Rate limits/cache degraded | Fail closed for abuse checks, fail open for cache; alert |
| S3 down | Media/uploads fail | Placeholders, upload retry |
| CDN misconfiguration | Origin load | IaC review and rollback |
| 3D asset fails | Scene unavailable | Poster + HTML fallback |
| CMS publish error | Content stale | Draft/publish retry, audit log |

## 10. Deployment topology

- Cloudflare edge → AWS ALB → ECS Fargate service (web, 2+ tasks) and worker
  service.
- Private subnets for RDS/Redis; NAT/egress controls.
- S3 access through VPC endpoint where possible.
- Secrets in AWS Secrets Manager, injected at runtime.
- Blue/green or rolling deployment with health checks and rollback.

## 11. Scalability

| Dimension | Strategy |
| --- | --- |
| Traffic | Stateless web tasks, autoscaling, edge caching |
| Content volume | Postgres indexes, ISR/SSG cache, search service later |
| AI load | Queue long jobs, rate limits, provider fallbacks |
| Media | CDN, responsive images, AVIF/WebP |
| Enquiries | Indexed tables, archival policy, CRM offload |
| 3D assets | Per-route chunks, LOD, CDN |

## 12. Architectural constraints

- No client-side access to private credentials.
- No direct browser calls to LLM providers.
- No visitor uploads in public buckets.
- No CMS-managed raw scripts.
- No 3D-only content.
- No cross-locale canonical errors.

## 13. Validation

- Architecture walkthrough with owner and technical lead.
- Threat model exercise (STRIDE) against this container diagram.
- Phase 1 spike covering CMS → page → enquiry → email.
- Load test of cached and dynamic paths.

## Related documents

- [Architecture overview](architecture-overview.md)
- [Frontend architecture](frontend-architecture.md)
- [Backend architecture](backend-architecture.md)
- [API architecture](api-architecture.md)
- [Threat model](../16-security-and-privacy/threat-model.md)
- [Infrastructure architecture](../21-infrastructure-and-devops/infrastructure-architecture.md)
