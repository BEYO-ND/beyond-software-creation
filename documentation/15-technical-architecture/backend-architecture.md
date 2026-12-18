# Backend Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** backend engineers, architects, security reviewers, future development agents
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-002, REQ-ARC-004, REQ-CRM-001, REQ-INT-001, REQ-SEC-003

---

## 1. Purpose

Specifies how server-side logic is organised inside the BEYO.ND modular monolith: module boundaries, layering, validation, transactions, background jobs, caching, rate limiting, error handling, observability and failure behaviour. It is the implementation counterpart to [System Architecture](system-architecture.md).

## 2. Scope

Covers the Next.js server runtime and the worker process. It excludes the CMS content model, database schema detail ([Database Architecture](database-architecture.md)), the HTTP contract ([API Architecture](api-architecture.md)) and AI policy ([AI Security](../16-security-and-privacy/ai-security.md)).

## 3. Architectural style

**Modular monolith with extraction seams.** One deployable owns the public web surface, CMS admin and core APIs; the worker runs the same codebase as a second process. Modules communicate through explicit interfaces so AI, voice or integration workloads can be extracted when load, security isolation or team size justifies it. Microservices at launch are rejected: a small team gains nothing from distributed transactions and multiple observability stacks.

## 4. Modules and interfaces

| Module | Public interface | Depends on |
| --- | --- | --- |
| `content` | `ContentRepository.getPage()`, `listInsights()`, `resolveNavigation()` | CMS, cache |
| `enquiry` | `EnquiryService.create()`, `finalise()`, `updateStatus()` | DB, storage, `notify`, `jobs` |
| `ai` / `voice` | `AiGateway.run()`, `AgentRuntime.stream()`, `VoiceSession.open()` | AI SDK, pgvector, Langfuse, STT/TTS |
| `three` / `character` | `SceneRegistry.load()`, `CharacterController.setState()` | R3F |
| `notify` / `integrations` | Provider adapters, CRM, scheduling | External APIs |
| `analytics` | `track(event, properties)` | Plausible |
| `security` | `requireRole()`, `rateLimit()`, `validateRequest()` | Redis, Postgres |
| `jobs` | `JobQueue.enqueue()`, `registerHandler()` | Redis, worker |

Rules: each module exposes an `index.ts`; internals stay private; cross-module reads go through the interface, never another module's tables; provider adapters sit behind interfaces; UI code never calls providers directly.

## 5. Layering

A request crosses at most four layers:

1. **Delivery** – route handler, server action or CMS hook: parse input, authenticate, authorise, rate limit, call a service and map the result. No business rules.
2. **Service** – use-case orchestration, transaction ownership, domain rules, resource-level authorisation, event emission. Framework-agnostic TypeScript.
3. **Repository / gateway and infrastructure** – persistence through Drizzle or the CMS local API, provider adapters, database client, Redis, S3, logging. No domain decisions.

Dependencies point downwards only: a service never imports `next/server`; a repository never imports a UI component.

## 6. Validation

- **Zod is the single schema language** at every boundary: HTTP bodies, query strings, forms, webhooks, environment variables, CMS payloads and AI tool arguments. Parse, don't validate: handlers receive narrowed types or a typed error.
- Schemas live in `lib/schemas/<domain>.ts`, are reused client-side for early feedback (never as the only check), and strip unknown keys (`.strict()` where an unexpected field is a bug).
- Length, size, enum and format limits are explicit; CMS rich text is sanitised on render with an allowlist, and raw HTML is restricted to trusted roles.
- Uploads are validated by extension allowlist, declared MIME, magic bytes and size – never by filename alone.

## 7. Services and transactions

Services own use cases (`CreateEnquiry`, `PublishContent`, `RunAssessment`), accept typed inputs, return typed results or domain errors, open and commit the transaction, authorise on the specific resource, and write domain events to the outbox in the same transaction. Pure rules (status transitions, reference formatting) are separate, infrastructure-free functions.

One transaction per use case, kept short, never held across a third-party network call. Default isolation is `READ COMMITTED`; `SERIALIZABLE` only for a proven conflict. Enquiry reference numbers come from a sequence with a unique constraint, never `max(id)+1`. Deadlocks retry at most twice with jitter. Reports use a read replica or read-only transaction with a statement timeout.

## 8. Jobs and the outbox

| Concern | Rule |
| --- | --- |
| Queue / scheduling | Redis-backed queue (`[DECISION PENDING: BullMQ vs alternative]`) plus cron-style jobs |
| Producer | Services write `outbox_event` (IDs and minimal data, never secrets); a dispatcher enqueues |
| Delivery | At least once; every handler idempotent by event ID |
| Retries / shutdown | Exponential backoff with jitter, five attempts maximum; per-job timeout and stuck-job reclaim; drain with a grace period |
| Dead letter | DLQ with alerting and a replay tool |

Handlers are registered by name in the worker entry point; a new job needs a handler test, a metric and a runbook entry.

## 9. Caching and rate limiting

Four cache layers with clear owners: **CDN** (anonymous HTML and static assets, purged on deploy); **Next.js route and data cache** (tagged per entity, invalidated by CMS hooks); **Redis** (expensive aggregates, navigation, rate-limit counters, short-lived AI session context, namespaced by environment and version); **request-scoped memoisation**. Never cached: enquiry submissions, admin responses, personalised data, draft previews, anything containing personal data. Every entry has a TTL and an invalidation path.

Rate limiting uses Redis sliding windows keyed by route class plus IP hash and, where available, session or account. Classes: public read (generous), form submission (strict), AI messages (per session and global budget), uploads (bytes and count), auth attempts, webhook ingest. Abuse-sensitive checks **fail closed** when Redis is unavailable; cache reads fail open with an alert. Responses use `429` with `Retry-After`; Cloudflare WAF adds volumetric protection.

## 10. Error model

Typed domain errors map once at delivery:

| Domain error | HTTP | Client code |
| --- | --- | --- |
| Validation | 422 | `VALIDATION_FAILED` |
| Unauthorised / forbidden | 401 / 403 | `AUTH_REQUIRED` / `PERMISSION_DENIED` |
| Not found | 404 | `NOT_FOUND` |
| Conflict | 409 | `CONFLICT` |
| Rate limited | 429 | `RATE_LIMITED` |
| Unexpected / provider down | 500 / 503 | `INTERNAL_ERROR` / `PROVIDER_UNAVAILABLE` |

Unexpected errors are logged with a request ID, reported to Sentry and returned as a generic message. Stack traces, SQL and provider payloads never reach the client.

## 11. Idempotency

`POST` endpoints that create resources accept an `Idempotency-Key`; the key, a body hash and the stored response are kept for 24 hours. Replay with the same body returns the original response; a different body returns `409`. Webhooks deduplicate by provider event ID in a unique table; job handlers deduplicate by event ID and check side effects before repeating.

## 12. Logging and tracing

Structured JSON logs carry timestamp, level, request ID, route template, method, status, duration, module, job ID and error code. Never logged: passwords, tokens, identity numbers, raw documents, full AI prompts containing personal data or cookies; personal data is redacted or hashed at the boundary. OpenTelemetry spans cover HTTP, database, outbox, provider and AI calls with W3C trace context; Sentry captures exceptions with release and trace IDs; Langfuse captures redacted AI traces. Alerts are symptom-based (error rate, latency, queue depth), not log-volume based.

## 13. Workers, failure handling and scaling

The worker is the same image with a different command, consuming queues for notifications, CRM sync, AI batches, media processing, search indexing and retention, plus scheduled tasks. It is stateless, scales by queue, exposes health and job metrics, and deploys independently.

| Dependency | Failure behaviour |
| --- | --- |
| AI provider | Timeout, circuit breaker, fallback model, clear message; static content unaffected |
| Voice provider | Voice off; text and static Character remain |
| Email / WhatsApp / CRM | Outbox retries; enquiry still stored; admin alert |
| Postgres | Cached pages served; dynamic routes degrade gracefully; alert |
| Redis | Abuse checks fail closed; cache bypassed; alert |
| S3 | Media placeholders; upload retry; alert |

Circuit breakers open on a failure threshold, half-open after a cool-down and are observable; timeouts are mandatory on every external call. The web tier is stateless and scales horizontally. Optimise in order: measure, remove N+1 queries, index, cache at the edge, then scale the database. AI and media work is queued, not held in HTTP requests; long AI streams use SSE with heartbeats and abort on disconnect.

## 14. Security boundaries

- Server-only modules import the `server-only` guard; secrets come from AWS Secrets Manager or runtime injection, never the repository or client bundle.
- Authorisation is enforced in the service layer for every resource access.
- The admin surface is isolated by route group, authentication and middleware; the future portal is a separate trust boundary with its own identity domain ([Authentication](authentication.md)).
- Visitor input crosses validation and sanitisation before storage, AI or templates.

## 15. Testing

Unit tests for services and pure rules; integration tests for repositories, transactions and the outbox against containerised Postgres and Redis; contract tests for every provider adapter; Playwright for critical HTTP flows; load tests for cached and dynamic paths before launch.

## 16. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Module boundaries erode | Tangled monolith | Import rules, dependency lint, review checklist |
| Outbox backlog or Redis outage | Delayed notifications; blocked forms | Queue-depth alerts, DLQ replay, fail-closed message with non-AI fallback |
| Long AI requests exhaust connections | Site slowdown | Streaming, timeouts, worker offload, rate limits |

## 17. Acceptance criteria

- [ ] Every module has a documented interface; no cross-module table access.
- [ ] All inputs are parsed with Zod at the boundary.
- [ ] Enquiry creation is transactional and emits an outbox event.
- [ ] Rate limits, idempotency, error mapping and log redaction are tested.
- [ ] Worker jobs are idempotent with retries, DLQ and alerting; provider outages degrade features without breaking static content.

## Related documentation

- [Architecture overview](architecture-overview.md)
- [Database architecture](database-architecture.md)
- [API architecture](api-architecture.md)
- [ADR-002: Programming languages](architecture-decision-records/ADR-002-programming-languages.md)
- [ADR-010: AI orchestration](architecture-decision-records/ADR-010-ai-orchestration.md)
