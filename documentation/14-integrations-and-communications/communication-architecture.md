# Communication Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]` · Content lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, operations, content, privacy, accessibility
**Last updated:** 2026-12-18
**Related requirements:** REQ-INT-001, REQ-INT-002, REQ-INT-003, REQ-PRV-002, REQ-PRV-006

---

## 1. Purpose

Defines how BEYO.ND communicates with Visitors, leads and staff across every
channel: consent, templates, bilingual content, sender identity, routing,
delivery tracking, unsubscribe, emergency alerts, provider abstraction and
retention.

## 2. Scope

Covers email, WhatsApp Business, SMS, in-site notifications and scheduling
messages. It excludes AI/voice conversations (see
`../08-digital-character/` and `../10-ai-ecosystem/`) and the detailed event
matrix in [notification workflows](notification-workflows.md).

## 3. Channels

| Channel | Provider (direction) | Use | Consent | Urgency | Tracking |
| --- | --- | --- | --- | --- | --- |
| Email | SES | Acknowledgement, follow-up, proposals, admin | Transactional or opt-in | Normal | Delivery, bounce, complaint |
| WhatsApp Business | Meta Cloud API | Opt-in updates, reminders, quick replies | Explicit per channel | Normal | Sent, delivered, read, failed |
| SMS | SMS adapter | Time-critical reminders, fallback | Explicit per channel | High | Delivery receipt where available |
| In-site notification | Admin UI / visitor status | Status updates, admin tasks | Session | Low | Read count |
| Scheduling messages | Cal.com/Calendly + email | Confirmation, reminder, changes | Booking consent | Normal | Booking status |

WhatsApp and SMS are never used for marketing without separate consent, and
never for a first cold contact.

## 4. Consent

- Transactional messages needed to fulfil a request use the consent captured at
  submission; marketing uses a separate, unticked opt-in.
- WhatsApp requires an explicit opt-in consistent with Meta policy; SMS requires
  clear disclosure of frequency and opt-out.
- Email marketing uses double opt-in where it is the consent basis.
- Consent records store purpose, status, timestamp, source and policy version
  ([CRM architecture](../13-enquiry-and-crm/crm-architecture.md)).
- Withdrawal is immediate and global; a single suppression list is checked before every send.
- Consent is not inherited across purposes, channels or vendors.

## 5. Templates

- Versioned, named `{event}.{locale}.v{n}` (e.g. `enquiry-received.si.v1`).
- Transactional templates live in the repository; marketing copy in the CMS.
- Variables are an allowlist; unescaped user input is never inserted into HTML.
- Plain-text alternative for every email; semantic HTML with a single H1.
- Subject lines contain no personal or alarming content.
- Template changes are reviewed, tested with sample data and recorded in the audit log.
- WhatsApp templates require provider approval; SMS uses short, segmented messages.

## 6. Bilingual content

- English and Sinhala versions exist for every visitor-facing message.
- The Visitor's stated language is used; if the Sinhala version is not ready, English is sent with a short note.
- Sinhala is human-reviewed, never machine-translated as final content
  ([translation conventions](../26-glossary-and-references/documentation-conventions.md)).
- Sinhala text is UTF-8, with correct `lang="si"` metadata in email and web.
- Names and addresses are not transliterated without need.
- Date, time and currency formats are locale-aware; times also show Asia/Colombo.

## 7. Sender identity

- From name and address: `[OWNER INPUT REQUIRED: verified sender addresses]`.
- Domain authentication: SPF, DKIM and DMARC for beyond.lk; DMARC starts at
  monitoring (`p=none`), moves to quarantine when data is clean `[DECISION PENDING]`.
- Reply-to addresses are monitored; a no-reply sender is avoided for anything a person may answer.
- WhatsApp sender number and display name: `[OWNER INPUT REQUIRED]`.
- SMS sender ID registration is jurisdiction-specific `[RESEARCH REQUIRED]`.

## 8. Routing

```mermaid
flowchart LR
  E[Domain event] --> P[Notification policy]
  P --> C{Consent + preference}
  C -->|email| M[Email adapter]
  C -->|whatsapp| W[WhatsApp adapter]
  C -->|sms| S[SMS adapter]
  C -->|in-site| I[In-app inbox]
  M --> T[Delivery tracking]
  W --> T
  S --> T
  I --> T
  T --> F[Webhook / status store]
```

Routing rules: urgency first (security > transactional > reminders > digest),
consent second, channel availability third, quiet hours last for non-urgent
messages (Asia/Colombo, proposed 21:00–07:00). Escalation only applies to
operational alerts.

## 9. Delivery tracking

| State | Meaning | Source |
| --- | --- | --- |
| `queued` | Accepted by outbox | Internal |
| `sent` | Provider accepted | Provider API |
| `delivered` | Provider confirmed | Webhook |
| `read` | Recipient opened/read (WhatsApp) | Webhook |
| `bounced` | Hard/soft bounce | Webhook |
| `complained` | Marked as spam | Webhook |
| `failed` | Permanent failure | Provider |

Stored per message: message ID, template, locale, channel, status, timestamps,
error code. Bodies and recipient addresses are not kept beyond the delivery log
retention. Hard bounces and complaints suppress the address automatically.

## 10. Unsubscribe and suppression

- Every marketing message offers one-click unsubscribe (`List-Unsubscribe` for email), a footer link and, for SMS, a documented STOP keyword.
- WhatsApp opt-out is honoured by not messaging again, even though the platform may not offer a native flow.
- Unsubscribe needs no login and confirms without shaming language.
- Suppression is global across providers and applied by the adapter layer.
- Transactional messages continue only where they are necessary for an active request or contract.

## 11. Emergency admin alerts

For security incidents, provider outages and queue failures, BEYO.ND staff receive alerts on a dedicated channel (email plus, if configured, WhatsApp/SMS). Contents: severity, what failed, impact, link to the runbook, timestamp. No visitor personal data. Alert deduplication prevents storms during an incident. Who is on call is `[OWNER INPUT REQUIRED]`.

## 12. Provider abstraction

```ts
interface EmailProvider { send(msg: EmailMessage): Promise<SendResult>; }
interface WhatsAppProvider { send(msg: WhatsAppMessage): Promise<SendResult>; }
interface SmsProvider { send(msg: SmsMessage): Promise<SendResult>; }
interface SchedulerProvider { book(input: BookingRequest): Promise<Booking>; }
```

Adapters implement retries, idempotency and error mapping; business logic only
knows these interfaces. A null adapter logs and drops in development.

## 13. Data retention

| Data | Proposed retention | Notes |
| --- | --- | --- |
| Message metadata and delivery status | 90 days | Troubleshooting and reporting |
| Message bodies | Not stored | Templates are reconstructible |
| Consent records | Life of relation + legal period | Proof of consent |
| Suppression list | Kept in minimal form | To honour the request |
| Webhook event IDs | 7 days | Replay protection |
| Alert history | 1 year | Operations review |

Exact periods are `[DECISION PENDING]` and must align with
`../16-security-and-privacy/`.

## 14. Accessibility

Plain language, short paragraphs, semantic headings, contrast, no image-only
content, meaningful link text, captions for any video, and correct language
attributes. Sinhala fonts are embedded or fall back gracefully in email clients.

## 15. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Sending to non-consented contacts | Legal and trust | Suppression checks, consent records |
| Poor deliverability | Missed messages | Domain authentication, warm-up, bounce handling |
| Sinhala rendering issues | Confusion | Reviewed copy, plain text, font fallbacks |
| Provider lock-in | Migration cost | Adapter interfaces, export of templates and logs |
| Alert fatigue | Missed incidents | Severity levels, deduplication, digest |
| Message log over-retention | Privacy | Short retention, no bodies |

## 16. Acceptance criteria

- [ ] Every message type has an English and Sinhala template with review status.
- [ ] No send occurs without a consent check in the adapter path.
- [ ] Unsubscribe works in one step without login.
- [ ] Delivery states are tracked from provider webhooks.
- [ ] Emergency alerts reach the configured channel during a simulated outage.
- [ ] Any provider can be swapped by implementing the interface.

## Related documentation

- [Notification workflows](notification-workflows.md)
- [Integration strategy](integration-strategy.md)
- [API integration architecture](api-integration-architecture.md)
- [Webhook specifications](webhook-specifications.md)
- [Provider evaluation](provider-evaluation.md)
- [Contact system](../13-enquiry-and-crm/contact-system.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
