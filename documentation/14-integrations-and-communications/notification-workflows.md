# Notification Workflows

**Status:** Proposed
**Owner:** Operations lead `[OWNER INPUT REQUIRED]`
**Audience:** operations, engineering, content, security, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-INT-002, REQ-INT-003, REQ-PRV-002, REQ-CRM-002

---

## 1. Purpose

Defines which business events produce which notifications, for whom, on which
channel, with which template and timing, and how duplicates, escalation and
failures are handled. It is the event-driven matrix between domain events and
the communication layer.

## 2. Scope

Covers visitor-facing and staff-facing notifications for enquiries,
consultations, content, security and integration failures. It does not define
message copy (templates are versioned content) or channel mechanics
([communication architecture](communication-architecture.md)).

## 3. Principles

1. **Event-driven.** Notifications react to recorded domain events, never to
   UI clicks alone.
2. **Minimal.** One notification per event, recipient and channel unless
   escalation is explicit.
3. **Actionable.** Every internal notification says what happened and what to do.
4. **Consented.** Visitor messages use only consented channels; internal
   messages use staff accounts.
5. **Bilingual.** Visitor-facing templates exist in English and Sinhala.
6. **Durable.** Delivery is queued through the outbox; a provider outage never
   loses the event.
7. **Quiet.** Non-urgent messages respect quiet hours in Asia/Colombo.

## 4. Priority levels

| Level | Examples | Channels | Quiet hours |
| --- | --- | --- | --- |
| P1 – Security | Breach signal, malware upload, credential alert | Email + WhatsApp/SMS to on-call | Ignored |
| P2 – Transactional | Enquiry acknowledgement, booking confirmation | Email, consented WhatsApp/SMS | Visitor message sent immediately after action |
| P3 – Operational | Assignment, failed job, reminder | Email + in-app | Respected |
| P4 – Digest | Daily summary, content updates | Email | Respected |

## 5. Event matrix

| Event | Recipients | Channel | Template | Timing | Dedupe key |
| --- | --- | --- | --- | --- | --- |
| `enquiry.received` | Visitor | Email | `enquiry-received.{locale}.v1` | Immediate | `event:recipient` |
| `enquiry.received` | Enquiry inbox | Email | `internal-new-enquiry.en.v1` | Immediate, batched if burst | `event` |
| `enquiry.acknowledgement_failed` | Operations | Email + in-app | `ops-ack-failed.en.v1` | After retries | `jobId` |
| `enquiry.assigned` | Owner | Email + in-app | `owner-assigned.en.v1` | Immediate | `enquiry:owner` |
| `enquiry.qualified` | Owner, ops digest | In-app | `lead-qualified.en.v1` | Immediate | `enquiry` |
| `enquiry.withdrawn` | Owner, privacy contact | Email | `enquiry-withdrawn.en.v1` | Immediate | `enquiry` |
| `consultation.booked` | Visitor | Email (+ calendar) | `consultation-confirmed.{locale}.v1` | Immediate | `booking` |
| `consultation.booked` | Consultant | Email + calendar | `consultant-booking.en.v1` | Immediate | `booking` |
| `consultation.reminder_24h` | Visitor | Email; WhatsApp/SMS if consented | `consultation-reminder-24h.{locale}.v1` | 24 h before | `booking:window` |
| `consultation.reminder_1h` | Visitor | Email; WhatsApp/SMS if consented | `consultation-reminder-1h.{locale}.v1` | 1 h before | `booking:window` |
| `consultation.rescheduled` | Visitor, consultant | Email | `consultation-rescheduled.{locale}.v1` | Immediate | `booking:version` |
| `consultation.cancelled` | Visitor, consultant | Email | `consultation-cancelled.{locale}.v1` | Immediate | `booking:version` |
| `proposal.sent` | Visitor | Email with signed link | `proposal-sent.{locale}.v1` | Manual trigger | `proposal:version` |
| `content.published` | Subscribers (marketing consent), admin digest | Email | `content-digest.{locale}.v1` | Daily or weekly | `digest:date` |
| `security.alert` | Security contact, on-call admin | Email + WhatsApp/SMS | `security-alert.en.v1` | Immediate | `incident:severity` |
| `upload.malware_detected` | Security contact, enquiry owner | Email | `security-upload.en.v1` | Immediate | `fileId` |
| `deletion.requested` | Privacy contact | Email + task | `deletion-request.en.v1` | Immediate | `enquiry` |
| `integration.job_failed` | Operations | Email + in-app | `ops-job-failed.en.v1` | After threshold | `jobType:jobId` |
| `webhook.dead_lettered` | Operations | Email + in-app | `ops-webhook-dlq.en.v1` | Immediate | `eventId` |
| `admin.daily_digest` | Admin team | Email | `admin-digest.en.v1` | 08:00 Asia/Colombo | `digest:date` |

Any event not listed has no notification by default; adding one requires a row.

## 6. Template naming and content

`{event}.{locale}.v{version}`. Each template declares variables, required channel,
plain-text version, language, owner and review status. Sinhala templates are
published only after native review. Internal templates are English by default.
No template includes another person's personal data.

## 7. Timing

- Immediate events are dispatched within seconds through the outbox.
- Reminders are scheduled jobs recalculated on reschedule/cancel.
- Digests are batched at a fixed local time.
- Quiet hours (proposed 21:00–07:00 Asia/Colombo) delay P3/P4 but never P1.
- A burst control batches internal notifications above 10 per minute.

## 8. Deduplication

A dedupe record is written per `{eventId}:{recipientId}:{templateId}:{window}` for 7 days; repeated events are dropped. Digest keys are per day. Retries of a failed send reuse the same key so the recipient gets at most one copy. Provider-side duplicates are dropped by message ID.

## 9. Preferences

Staff choose channels for P3/P4 in their profile. Visitors cannot be defaulted into WhatsApp/SMS; they choose only among channels they consent to. Transactional email cannot be disabled while an active request exists, but the person is told why.

## 10. Escalation

| Level | Trigger | Recipient | Contact |
| --- | --- | --- | --- |
| L1 | Failed job, queue lag | Operations inbox | `[OWNER INPUT REQUIRED]` |
| L2 | P1 unacknowledged, outage > threshold | On-call lead | `[OWNER INPUT REQUIRED]` |
| L3 | Security incident, data-risk event | Owner / security contact | `[OWNER INPUT REQUIRED]` |

Escalation thresholds are configuration, not invented times. Escalation stops when the incident is acknowledged or resolved.

## 11. Admin digest

Daily at 08:00 Asia/Colombo: new enquiries by state, unowned items, overdue follow-ups, consultations today, failed jobs, DLQ items, consent withdrawals, security alerts in the last 24 h, and any pending deletion requests. Links go to the admin, never to personal data in the email body.

## 12. Failure and retries

| Stage | Behaviour |
| --- | --- |
| Outbox write | Same transaction as the domain change; no notification without the event |
| Send attempt | 3 tries per channel with 1 min, 5 min, 30 min backoff |
| Provider 429 | Honour `Retry-After` |
| Permanent failure | DLQ, ops alert, in-app record for the owner |
| Channel fallback | Only for P1 or where the recipient consented to another channel |
| Reconciliation | Delivery status rechecked hourly for the last 24 h |

A failed visitor acknowledgement creates an ops task; the enquiry itself is never lost.

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Notification storms | Alert fatigue | Dedupe, batching, priority levels |
| Unconsented channel use | Legal and trust | Consent check in adapter path |
| Template with PII | Leakage via email | Variable allowlist, review |
| Missed P1 | Incident delay | Escalation, separate channel |
| Failed acknowledgement unnoticed | Visitor confusion | Ops task and alert |

## 14. Acceptance criteria

- [ ] Every row in the matrix has a tested template in both languages where visitor-facing.
- [ ] Duplicate events produce exactly one notification.
- [ ] P1 alerts ignore quiet hours and reach on-call.
- [ ] Failed deliveries appear in the DLQ with an ops alert.
- [ ] Digest runs at the configured local time.
- [ ] No notification contains unnecessary personal data.

## Related documentation

- [Communication architecture](communication-architecture.md)
- [Webhook specifications](webhook-specifications.md)
- [Integration strategy](integration-strategy.md)
- [Enquiry workflows](../13-enquiry-and-crm/enquiry-workflows.md)
- [Consultation scheduling](../13-enquiry-and-crm/consultation-scheduling.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
