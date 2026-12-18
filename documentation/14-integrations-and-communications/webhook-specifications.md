# Webhook Specifications

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, security, operations, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-INT-001, REQ-INT-003, REQ-SEC-003

---

## 1. Purpose

Defines the webhook contracts used by BEYO.ND: inbound events from email,
WhatsApp, SMS, scheduling and CRM providers, and outbound subscriptions for
future integrations. It specifies verification, replay protection,
idempotency, retries, the event catalogue, payload fields and failure handling.

## 2. Scope

Covers HTTP webhooks only. Polling reconciliation, queues and adapter behaviour
are in [API integration architecture](api-integration-architecture.md).
Provider selection is in [provider evaluation](provider-evaluation.md).

## 3. General rules

- HTTPS only; plain HTTP is rejected.
- Every delivery carries an event ID, timestamp, type and signature.
- Delivery is **at-least-once**; consumers must be idempotent.
- Ordering is **not guaranteed**; state is reconciled from the latest known status.
- Payloads are JSON, UTF-8, capped at 256 KB; larger payloads are fetched by ID.
- Unknown event types are stored and ignored, never treated as errors.
- Schema versions are explicit (`v1`); breaking changes require a new version.
- Personal content is minimised: IDs and statuses, not message bodies.

## 4. Inbound sources

| Source | Events | Transport | Auth |
| --- | --- | --- | --- |
| Email provider (SES via SNS) | Delivery, bounce, complaint | HTTPS POST | SNS signature + topic ARN check |
| WhatsApp Cloud API | Message status, inbound message | HTTPS POST | `X-Hub-Signature-256` HMAC |
| SMS aggregator | Delivery receipt, inbound SMS | HTTPS POST | Provider signature or basic auth + IP allowlist |
| Scheduling (Cal.com/Calendly) | Booking created, rescheduled, cancelled | HTTPS POST | Provider signature or shared secret |
| CRM adapter | Record change (optional) | HTTPS POST | HMAC signature |
| Cloud storage events (optional) | Object scanned / rejected | Internal queue | IAM, not public webhook |

## 5. Signature verification

1. Read the raw body before JSON parsing.
2. Reject if the signature header is missing.
3. Compute HMAC-SHA256 over the provider's documented canonical string
   (commonly `timestamp.body`).
4. Compare using a constant-time function.
5. Reject timestamps older or newer than 5 minutes.
6. Store the event ID in Redis for 7 days; reject duplicates.
7. Verify the provider account/topic ID so another account cannot post to us.
8. Respond `2xx` quickly, then process asynchronously; slow processing causes provider retries.

Secrets are per provider, per environment, in Secrets Manager, rotated with
overlap so old signatures remain valid during the rollout window.

## 6. Outbound webhooks (future)

For CRM, partner or future portal consumers:

- Subscription records: URL, event types, secret, active flag, owner.
- Header: `X-Beyond-Signature: t={unix},v1={hex hmac of "t.body"}`.
- Receivers must verify, tolerate duplicates and respond within 10 s.
- Retry schedule: 1 min, 5 min, 30 min, 2 h, 6 h, 24 h (six attempts), then dead-letter.
- A `2xx` stops retries; `410 Gone` disables the subscription; `4xx` other than 429 is retried only twice.
- Manual replay from the admin with audit logging.
- Delivery logs retain status codes and event IDs for 30 days, never payloads with personal data.

## 7. Event catalogue

All payloads use an envelope:

```json
{
  "id": "evt_01J...",
  "type": "email.delivered",
  "version": 1,
  "createdAt": "2026-12-18T10:15:00Z",
  "provider": "ses",
  "data": { "messageId": "opaque", "status": "delivered" }
}
```

| Event | Direction | Data fields (minimal) |
| --- | --- | --- |
| `email.delivered` | Inbound | `messageId`, `recipientRef` (hash), `status` |
| `email.bounced` | Inbound | `messageId`, `bounceType`, `status` |
| `email.complained` | Inbound | `messageId`, `status` |
| `whatsapp.message_status` | Inbound | `messageId`, `status` (sent/delivered/read/failed), `errorCode?` |
| `whatsapp.inbound_message` | Inbound | `messageId`, `fromRef`, `type`, `receivedAt` |
| `sms.delivery_report` | Inbound | `messageId`, `status`, `errorCode?` |
| `sms.inbound_message` | Inbound | `messageId`, `fromRef`, `receivedAt` |
| `scheduling.booking_created` | Inbound | `bookingId`, `type`, `startUtc`, `timeZone`, `status` |
| `scheduling.booking_rescheduled` | Inbound | `bookingId`, `startUtc`, `previousStartUtc` |
| `scheduling.booking_cancelled` | Inbound | `bookingId`, `reasonCategory?` |
| `crm.record_updated` | Inbound | `recordId`, `entity`, `changedFields[]` (no values) |
| `enquiry.created` | Outbound | `enquiryId`, `reference`, `language`, `createdAt` |
| `enquiry.status_changed` | Outbound | `enquiryId`, `from`, `to`, `changedAt` |
| `consultation.booked` | Outbound | `bookingId`, `enquiryId`, `startUtc` |

No event contains message text, names, email addresses or phone numbers. Where
a recipient must be referenced, a salted hash or opaque ID is used.

## 8. Example inbound verification (pseudocode)

```ts
const raw = await request.text();
const timestamp = headers.get('x-provider-timestamp');
const signature = headers.get('x-provider-signature');
if (!timestamp || !signature) return new Response('missing', { status: 401 });
if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return new Response('stale', { status: 401 });
const expected = hmacSha256(secret, `${timestamp}.${raw}`);
if (!timingSafeEqual(expected, signature)) return new Response('invalid', { status: 401 });
if (!(await seenEventStore.claim(eventId))) return new Response('duplicate', { status: 200 });
await queue.publish(parsed);
return new Response('ok', { status: 200 });
```

## 9. Failure handling

| Failure | Behaviour |
| --- | --- |
| Signature invalid | 401, count metric, alert after repeated attempts |
| Stale timestamp | 401, no processing |
| Duplicate event | 200, ignored |
| Malformed payload | 400, store for inspection without content logging |
| Processing error | 500 so the provider retries; job also queued with its own retries |
| Queue unavailable | 503 with `Retry-After`; provider retries |
| Repeated poison payload | DLQ, alert, manual inspection |

A nightly reconciliation job compares provider-side status with local records
for messages and bookings sent in the last 7 days, repairing missed events
without sending anything again.

## 10. Security

- Secrets never appear in URLs, payloads or logs.
- IP allowlists are used only as a secondary signal; signatures are mandatory.
- Webhook endpoints are isolated per provider path and rate-limited.
- Payloads are schema-validated (Zod) before use; unknown fields are ignored.
- No webhook can trigger arbitrary actions; it can only update allowed state
  through the owning module.
- Replay cache, signature failures and DLQ are monitored.
- Test signatures and fixtures are clearly marked and blocked in production.

## 11. Testing

Contract fixtures per provider (valid, invalid signature, stale, duplicate,
malformed, unknown type), a local fake sender, and an integration test that runs
the full receive → verify → queue → process path in staging.

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Forged webhook | False status, fraud | Mandatory HMAC, timestamp, account check |
| Replay | Duplicate actions | Event ID cache, idempotent consumers |
| Missed events | Wrong status | Reconciliation poll, alerts |
| Provider payload change | Breakage | Version handling, fixtures, contract tests |
| Secret leak | Forgery | Rotation with overlap, no logging |

## 13. Acceptance criteria

- [ ] Every inbound source verifies a signature over the raw body.
- [ ] Replay and duplicate events are proven harmless by tests.
- [ ] No event payload contains unnecessary personal data.
- [ ] Retries and DLQ are observable and replayable.
- [ ] Reconciliation repairs a deliberately dropped event.
- [ ] Outbound signing and rotation are documented before first use.

## Related documentation

- [API integration architecture](api-integration-architecture.md)
- [Integration strategy](integration-strategy.md)
- [Communication architecture](communication-architecture.md)
- [Notification workflows](notification-workflows.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
