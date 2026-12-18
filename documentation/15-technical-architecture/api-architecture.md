# API Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** backend and frontend engineers, integration partners, security reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-002, REQ-INT-001, REQ-CRM-001, REQ-SEC-003

---

## 1. Purpose

Defines the HTTP and server-action contracts of BEYO.ND: delivery mechanisms, conventions, error envelope, versioning, authentication, authorisation, validation, pagination, idempotency, rate limits, uploads, AI streaming, webhooks, OpenAPI and deprecation.

## 2. Scope

Covers public-site endpoints, AI streaming, uploads, webhooks and a future external API. It does not define Payload's admin REST/GraphQL surface, which the CMS configuration owns behind admin authentication.

## 3. Delivery mechanisms

| Mechanism | Use when | Examples |
| --- | --- | --- |
| Server Action | Same-origin form mutation with progressive enhancement | Contact form, enquiry step, newsletter |
| Route Handler | HTTP contract, streaming, webhooks, file transfer, third parties | `/api/enquiries`, `/api/ai/chat`, `/api/uploads/sign`, `/api/webhooks/*` |
| CMS local API | Server-side content reads | `ContentRepository` |

Server actions are not a public API: they are same-origin, origin-checked, and may change without versioning. Anything a third party consumes becomes a versioned route handler.

## 4. Conventions

- Base path `/api`; resources are plural nouns (`/api/enquiries`), nesting is one level deep (`/api/enquiries/{id}/documents`), and non-CRUD actions use a noun sub-resource (`/api/enquiries/{id}/finalisation`).
- Identifiers are UUIDs or opaque references; no personal data in paths. `GET` reads, `POST` creates or acts, `PATCH` partially updates, `PUT` replaces, `DELETE` removes.
- No trailing slashes; legacy URLs redirect at the edge. Future external consumers use `/api/v1/*`.

| Code | Meaning |
| --- | --- |
| 200 / 201 / 202 / 204 | Success, created, accepted async, no content |
| 400 / 413 / 415 | Malformed, too large, unsupported media type |
| 401 / 403 / 404 | Not authenticated / not permitted / absent or not visible (404 replaces 403 where existence is sensitive) |
| 409 | Conflict: idempotency reuse, stale version, duplicate |
| 422 | Validation failure with field details |
| 429 | Rate limited, includes `Retry-After` |
| 500 / 503 | Unexpected error / dependent provider unavailable |

## 5. Error envelope

All errors share one shape:

```json
{ "error": { "code": "VALIDATION_FAILED",
    "message": "Please check the highlighted fields.",
    "requestId": "req_01HZX...",
    "fields": [{ "path": "email", "code": "invalid_format" }] } }
```

The `code` is stable and machine-readable; `message` is safe to display; `fields` appears only for validation. No stack traces, SQL, provider names or secrets. Success bodies are the resource, or `{ data, meta }` for lists.

## 6. Versioning and deprecation

Internal app routes are unversioned and evolve with the app. External consumers use `/api/v1/`; a major version changes only for breaking changes (removing/renaming fields, changing types or semantics, tightening validation). Additive fields are non-breaking. Deprecated endpoints are marked with `Deprecation` and `Sunset` headers plus a changelog entry, with a proposed 90-day minimum notice for external consumers; emergency security removal is communicated directly. The OpenAPI contract is published before an external consumer is granted access.

## 7. Authentication and authorisation

| Caller | Mechanism |
| --- | --- |
| Public visitor | None; abuse protection only |
| CMS staff | Payload session cookie |
| Future portal client | Auth.js session with MFA |
| Machine / partner / worker | Scoped API key or OAuth client credentials (hashed at rest); internal worker stays on the private network with signed job context |

Every handler calls `requireRole(role, resource)` in the service layer, not only in middleware. Permissions follow least privilege (a content editor cannot read enquiries; an enquiry manager cannot publish). Ownership checks apply to future portal resources. Keys are scoped, rotated and revocable, and never appear in URLs.

## 8. Validation, pagination and filtering

Zod parses body, query and headers. Content type is `application/json` (multipart only for documented uploads), size limits apply before parsing, unknown fields are rejected where strictness matters, and errors return 422 with field paths and stable codes.

Lists use cursor pagination: `?limit=20&cursor=<opaque>` with `meta.nextCursor`; maximum 100, default 20. Offset pagination is allowed only for low-volume admin lists with stable ordering. Ordering is explicit (`created_at desc, id desc`) and encoded in the cursor. Filters are explicit allowlisted enum parameters (`?type=insight&industry=healthcare&locale=si`), never interpolated into SQL; unknown filters are rejected. Locale is part of a translatable resource's identity.

## 9. Idempotency and rate limits

Mutating endpoints accept `Idempotency-Key` (UUID). The key, request-body hash and response are stored for 24 hours: same body returns the stored response, a different body returns `409`. Webhook receivers deduplicate by provider event ID; job handlers by event ID.

| Class | Suggested limit (to tune) |
| --- | --- |
| Public content reads | 300 / minute / IP |
| Enquiry creation / upload signing | 5 / hour / IP and 3 / hour / session; 20 signing requests / hour / IP |
| AI messages | 20 / hour / session plus a global daily budget |

Responses include `Retry-After`, `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset`; Cloudflare adds edge volumetric protection.

## 10. File uploads

Large binaries never pass through application JSON.

1. `POST /api/uploads/sign` with filename, declared MIME and size: the server validates allowlist and quota and returns a short-lived presigned `PUT` URL (single object, content-length range, pinned type, checksum where supported).
2. The browser uploads directly to the private bucket.
3. `POST /api/uploads/{id}/complete` verifies the object with `HeadObject` (size, checksum, magic bytes from a bounded range), queues malware scanning and binds it to the enquiry; the file stays unavailable until the scan is clean.

Proposed allowlist: PDF, DOCX, TXT, PNG, JPEG, WebP. Proposed quota: five files, 10 MB each, 25 MB per enquiry. Final values are `[OWNER INPUT REQUIRED]` and belong in the enquiry specification.

## 11. AI streaming (SSE)

`POST /api/ai/chat` returns `text/event-stream`:

```
event: meta      data: {"conversationId":"...","agent":"discovery"}
event: citation  data: {"sourceId":"...","title":"...","url":"/engineering/..."}
event: token     data: {"text":"The "}
event: done      data: {"finishReason":"stop","usage":{"tokens":123}}
event: error     data: {"code":"PROVIDER_UNAVAILABLE","message":"..."}
```

Consent is recorded before the first token; heartbeats prevent proxy timeouts; the server aborts on client disconnect; system prompts and raw tool output are never streamed; citations resolve to BEYO.ND pages; the stream is rate limited and budget capped; a non-streaming fallback exists.

## 12. Webhooks and OpenAPI

Webhook paths are `/api/webhooks/{provider}`. Signatures are verified with constant-time comparison and a timestamp tolerance (for example five minutes); event IDs are stored uniquely; the endpoint returns `2xx` quickly and processes through the outbox; unknown events are logged and acknowledged without side effects; secrets rotate with overlap and live in Secrets Manager.

An OpenAPI 3.1 document is generated from Zod schemas for versioned external routes and served internally at `/api/docs` behind staff auth, covering shapes, errors, auth and examples. Internal routes are excluded, and contract tests verify implementation against the schema.

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Abuse of public endpoints | Cost, spam, AI budget burn | Layered rate limits, Turnstile, budgets, WAF |
| Signed URL leakage | Unauthorised upload/download | Short TTL, single object, bounds, private bucket |
| SSE through proxies | Truncated streams | Heartbeats, abort handling, fallback |
| Webhook forgery | Fake CRM or payment events | Signature, timestamp window, dedupe |
| Contract drift or over-versioning | Broken consumers or maintenance cost | Zod as source, generated OpenAPI, contract tests; version only for external consumers |

## 14. Acceptance criteria

- [ ] Every endpoint documents method, path, auth, validation and errors; an external API exists only with an OpenAPI contract.
- [ ] Error responses use the single envelope.
- [ ] Rate limits and idempotency are covered by automated tests.
- [ ] Upload flow enforces allowlist, size and scanning before use.
- [ ] SSE aborts cleanly with a fallback, and webhooks verify signatures and deduplicate events.

## Related documentation

- [Architecture overview](architecture-overview.md)
- [Backend architecture](backend-architecture.md)
- [Frontend architecture](frontend-architecture.md)
- [Authentication](authentication.md)
- [Access control](../16-security-and-privacy/access-control.md)
- [Security requirements](../16-security-and-privacy/security-requirements.md)
