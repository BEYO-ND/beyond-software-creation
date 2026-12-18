# API Integration Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, architects, security, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-INT-001, REQ-INT-004, REQ-SEC-003, REQ-ARC-004

---

## 1. Purpose

Defines how BEYO.ND modules talk to each other and how the application talks to
external providers: authentication, timeouts, retries, circuit breaking,
queues, idempotency, error taxonomy, logging, rate limits and sandboxing.

## 2. Scope

Covers internal module interfaces and outbound provider calls. Inbound webhook
contracts are in [webhook specifications](webhook-specifications.md); provider
choices are in [provider evaluation](provider-evaluation.md).

## 3. Module interfaces

Following the modular monolith in
[system architecture](../15-technical-architecture/system-architecture.md):

- Each module exposes a small public interface (`index.ts`); internals stay private.
- Cross-module calls go through interfaces, never another module's tables.
- UI code never calls a provider directly; it calls a server action or route handler.
- Interfaces are typed, versioned and covered by contract tests.
- Synchronous calls are used for user-facing work; side effects go through the outbox.

## 4. External adapter contract

```ts
interface ProviderAdapter<P, R> {
  readonly name: string;
  readonly capabilities: ReadonlySet<string>;
  call(input: P, ctx: CallContext): Promise<R>;
  healthCheck(): Promise<AdapterHealth>;
}

interface CallContext {
  requestId: string;
  idempotencyKey: string;
  timeoutMs: number;
  attempt: number;
  signal: AbortSignal;
}
```

Adapters translate provider errors into the shared taxonomy, never leak vendor
types upwards, and expose capability flags so optional features degrade cleanly.

## 5. Authentication

| Provider class | Mechanism | Storage | Notes |
| --- | --- | --- | --- |
| SES / AWS | IAM role, short-lived credentials | Instance role | No static keys in production |
| WhatsApp Cloud API | Bearer access token + phone number ID | Secrets Manager | Rotate on schedule |
| CRM (HubSpot/Zoho/Pipedrive) | OAuth 2.0 where available, API key otherwise | Secrets Manager | Refresh tokens handled by the adapter |
| Scheduling | API key or OAuth | Secrets Manager | Least scope |
| Turnstile | Site key (public) + secret key (private) | Secret server-side | Verify server-side only |
| SMS aggregator | API key + sender ID | Secrets Manager | Per-environment sender |
| Internal admin APIs | Session auth + RBAC | Server session | MFA for admins |
| Outbound webhooks (future) | HMAC signature per subscription | Rotated per subscriber | See webhook spec |

API keys are never exposed to the browser, never logged, and are scoped per
environment and per function.

## 6. Timeouts, retries and backoff

| Setting | Default | Rule |
| --- | --- | --- |
| Connect timeout | 3 s | Fail fast |
| Request timeout | 10 s (AI streaming longer, separate) | Always set |
| Max attempts | 3 | Only for idempotent or safely repeatable calls |
| Backoff | 1 s, 2 s, 4 s + jitter | Exponential with full jitter |
| Retry conditions | Network error, 429, 5xx | Honour `Retry-After` |
| No retry | 4xx validation, auth, permanent rejection | Surface immediately |
| Total budget | 30 s per user request | Then degrade with a message |

Retries for non-idempotent operations require an idempotency key at the provider
or are not retried at all.

## 7. Circuit breakers

Per provider and per operation: open after 5 consecutive failures or >50%
failures in a 60 s window; stay open for 30 s; half-open with one trial request.
While open, calls fail fast to a fallback: queued retry, alternate provider or a
user-facing degraded message. Breaker state is exported as a metric.

## 8. Queues and workers

- Outbox table → Redis-backed queue → worker process.
- At-least-once delivery; consumers are idempotent.
- Named queues with priority: `transactional` (acknowledgements), `crm`,
  `notifications`, `maintenance`.
- Retries use the same backoff; after max attempts the job moves to a
  dead-letter queue with the payload and error.
- DLQ is monitored; replay is manual and audited.
- Queue depth and age are alerted.

## 9. Idempotency

- Outbound: key = `{operation}:{recordId}:{recordVersion}`; stored with the result for 7 days.
- Inbound webhooks: key = provider event ID; duplicates are dropped.
- Provider calls that support an idempotency header receive it; those that do not
  are guarded by a local unique constraint and a check-before-send.
- Idempotency records are scoped per provider and environment.

## 10. Error taxonomy

| Class | Examples | Retry? | User message |
| --- | --- | --- | --- |
| Validation | Bad email, file type | No | Specific correction |
| Authentication | Expired token, wrong key | Re-auth once, then alert | Generic failure |
| Authorisation | Scope missing | No | Generic failure |
| Rate limit | 429 | Yes, after `Retry-After` | "Try again shortly" |
| Transient | 5xx, network, timeout | Yes | "Temporarily unavailable" |
| Permanent provider | Rejected recipient, blocked template | No | Alternative channel |
| Quota / billing | Provider account limit | No, alert ops | Alternative channel |
| Internal | Bug, bad state | No | Log with request ID |
| Unknown | Unclassified | Limited retry | Generic |

Errors carry a code, a retryable flag, a safe message and the provider request ID
(never the full provider body in user-facing output).

## 11. Logging and redaction

- Structured JSON logs with `requestId`, `provider`, `operation`, `outcome`, `durationMs`.
- Never log secrets, tokens, full message bodies, email addresses, phone numbers or uploaded content.
- Redaction is deny-by-default for known sensitive keys; payload sampling is off for personal data.
- Provider request IDs are kept for support; bodies are kept only if non-personal.
- Log retention follows the operations policy.

## 12. Rate limits

| Direction | Limit | Mechanism |
| --- | --- | --- |
| Visitor → API | Per IP, per session, per route | Redis token bucket |
| API → provider | Provider quota minus safety margin | Local bucket per provider |
| Webhook ingestion | Per provider source | Burst allowance + queue |
| Admin actions | Per user | RBAC + throttling |

Limits are configuration, documented with their rationale, and alerted when
approached. 429 responses include `Retry-After`.

## 13. Sandbox strategies

- Provider-specific test environments and test credentials per environment.
- Test email addresses, WhatsApp test numbers and SMS simulator where available.
- Webhook testing with a local signer and recorded fixtures.
- Feature flags disable real sending outside production.
- No production secrets in local or preview environments.

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Retry storms during outage | Amplified failure | Circuit breaker, jitter, budgets |
| Duplicate sends | Trust | Idempotency keys, unique constraints |
| Secret leakage in logs | Breach | Redaction rules, tests |
| Queue backlog | Delayed acknowledgements | Alerts, priority queues, scale workers |
| Provider API changes | Breakage | Version pinning, contract tests, deprecation watch |
| Over-broad OAuth scopes | Security | Least scope, review |

## 15. Acceptance criteria

- [ ] Every adapter implements the shared contract and taxonomy mapping.
- [ ] Timeouts, retries and breaker settings are configuration with documented defaults.
- [ ] Idempotency is proven by duplicate-delivery tests.
- [ ] No personal data or secret appears in logs (tested).
- [ ] Queue DLQ alerts are wired.
- [ ] Sandbox runs the full enquiry-to-notification path without real messages.

## Related documentation

- [Integration strategy](integration-strategy.md)
- [Webhook specifications](webhook-specifications.md)
- [Communication architecture](communication-architecture.md)
- [Notification workflows](notification-workflows.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
