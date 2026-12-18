# Consultation Scheduling

**Status:** Proposed
**Owner:** Operations lead `[OWNER INPUT REQUIRED]`
**Audience:** product, UX, engineering, operations, accessibility, privacy
**Last updated:** 2026-12-18
**Related requirements:** REQ-CRM-004, REQ-INT-001, REQ-I18N-001, REQ-A11Y-001, REQ-PRV-001

---

## 1. Purpose

Specifies how a prospective client books a consultation with BEYO.ND from
PG-021 (`/consultation/`): calendar integration, availability, time zones,
confirmation, rescheduling, reminders, consent, video-link handling,
accessibility and no-show policy. Booking must be possible without an account.

## 2. Scope

Covers consultation types offered on the public site, the booking UI and the
adapter to a scheduling provider. It excludes CRM pipeline details
([CRM architecture](crm-architecture.md)) and notification templates
([notification workflows](../14-integrations-and-communications/notification-workflows.md)).
Scheduling is Phase 6 functionality inside PG-021; the page itself exists in
Phase 1 with a contact fallback.

## 3. Principles

1. No account, no dark patterns, no forced marketing consent.
2. The Visitor always sees the time in their own zone and in Asia/Colombo.
3. Booking, rescheduling and cancelling are equally accessible.
4. The provider is replaceable through an adapter.
5. Personal data is minimal: name, email, optional phone, short reason, language.
6. Accessible end to end: keyboard, screen reader, reduced motion, clear errors.

## 4. Consultation types

| Type (placeholder) | Duration | Audience | Mode | Required fields |
| --- | --- | --- | --- | --- |
| Introductory conversation | 30 min | Prospective client | Video or phone | Name, email, topic, consent |
| Technical deep-dive | 60 min | Technical evaluator | Video | Name, email, topic, optional brief |
| Follow-up | 30 min | Existing prospect | Video or phone | Name, email, reference |

Exact types, durations and capacity are `[OWNER INPUT REQUIRED: consultation types, durations, who hosts each]`.

## 5. Calendar integration

```ts
interface SchedulingAdapter {
  listAvailability(input: AvailabilityQuery): Promise<Slot[]>;
  createBooking(input: BookingRequest): Promise<Booking>;
  rescheduleBooking(input: RescheduleRequest): Promise<Booking>;
  cancelBooking(input: CancelRequest): Promise<void>;
  verifyWebhook(headers: Headers, rawBody: Uint8Array): boolean;
  healthCheck(): Promise<AdapterHealth>;
}
```

- Candidate providers: Cal.com or Calendly, evaluated in
  [provider evaluation](../14-integrations-and-communications/provider-evaluation.md).
- The adapter normalises provider events into BEYO.ND booking entities.
- Webhooks update status; a reconciliation poll runs hourly in case a webhook is missed.
- If the provider is unavailable, the page offers the contact form instead of a dead end.

## 6. Time zones

- Default display zone is **Asia/Colombo (UTC+05:30)**, which has no daylight saving.
- The Visitor's zone is detected from the browser, shown prominently and can be changed.
- Both zones are shown when they differ, e.g. "09:30 Colombo (your time 07:00 Berlin)".
- Storage is always UTC plus the IANA zone name; the provider receives an explicit zone.
- An accessibility-friendly time-zone select is a plain list, not a map.
- Reminders repeat the time in both zones.

## 7. Availability

Availability is the intersection of consultant working hours, consultation type
windows, buffers and blackout dates. Working hours, holidays and daily caps are
`[OWNER INPUT REQUIRED]`. Minimum notice is proposed as 24 hours and maximum
horizon as 30 days `[DECISION PENDING]`. Slots are shown only when a consultant
and a meeting resource are genuinely free; optimistic slots that fail at
confirmation are avoided by holding the slot during checkout.

## 8. Booking flow

1. Choose consultation type.
2. Choose a slot (date → time, both zones visible).
3. Enter name, email, optional phone, language, short reason, optional reference.
4. Read consent and privacy microcopy; tick contact consent.
5. Confirm; slot is reserved while the provider creates the event.
6. Receive confirmation with calendar file (ICS), reschedule/cancel links and
   the meeting link or dial-in details.
7. Receive reference number linked to the enquiry record.

Errors preserve entered data; a failed booking never shows a false success.

## 9. Confirmation content

- Date and time in both zones, duration, host role (not a name unless supplied).
- Video link or dial-in `[DECISION PENDING: video platform]`.
- What to prepare (brief, questions), in plain language.
- Reschedule and cancel links, accessible and token-protected.
- Contact alternative if the link fails.
- Bilingual: the Visitor's language is used if Sinhala is ready; English otherwise with a clear note.

## 10. Rescheduling and cancellation

- Allowed up to a cut-off before the meeting: `[OWNER INPUT REQUIRED]`.
- Links are single-purpose signed tokens; no login.
- A reschedule releases the old slot atomically and books the new one.
- Cancellation asks for an optional reason, never required.
- The consultant and the CRM receive the change; reminders are recalculated.
- Repeated abuse (mass booking/cancelling) is rate-limited.

## 11. Reminders

| Timing | Channel | Content |
| --- | --- | --- |
| Immediately | Email | Confirmation + ICS |
| 24 h before | Email (optional WhatsApp/SMS with consent) | Time in both zones, link, reschedule |
| 1 h before | Email (optional WhatsApp/SMS with consent) | Short reminder, link |

Channel consent is explicit per channel. Reminders stop after cancellation.

## 12. Consent and data handling

- Contact consent is required to process the booking; marketing consent is separate and unticked.
- Data sent to the scheduling provider: name, email, topic, time, zone; phone only if given.
- Retention: booking metadata follows the enquiry retention policy; calendar events are minimised.
- No meeting recording without explicit, separate consent; the default is no recording.
- AI is not required for scheduling; an optional helper may suggest a type but never books silently.

## 13. Video link handling

- Meeting links are generated per booking, not a permanent personal room.
- Links are unguessable, include a waiting room where supported, and are not indexed.
- The host admits participants; the link is not a security boundary by itself.
- Dial-in details are shown if the provider supports them.
- A fallback channel (email) is given in case the link fails.

## 14. Accessibility

- WCAG 2.2 AA: keyboard-operable date and time selection, visible focus, status messages announced.
- Time options are plain text, not a map or drag-only widget.
- Language attributes for Sinhala; fonts render correctly.
- Motion-free transitions; no auto-advancing carousel of slots.
- Reminder and confirmation emails use semantic HTML with text alternatives.
- Screen-reader and keyboard test on the provider's embedded widget; if it fails, the native adapter UI is used.

## 15. No-show policy

`[OWNER INPUT REQUIRED: no-show policy, grace period, fees if any, rescheduling limit]`

Default proposal until supplied: no fee, a follow-up email, and a limit of two
reschedules before manual review. The policy must be shown before booking, never
invented after the fact.

## 16. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Double booking | Embarrassment | Slot hold, provider as source of truth, reconciliation |
| Time-zone mistakes | Missed meetings | Dual display, UTC storage, reminders |
| Provider outage | Lost bookings | Contact fallback, retry, reconciliation |
| Phishing via meeting links | Security | Provider-generated links only, verified domains |
| No-shows | Lost time | Reminders, policy, follow-up |
| Calendar widget inaccessible | Exclusion | Native alternative UI, testing |

## 17. Acceptance criteria

- [ ] Booking works without an account and in both languages.
- [ ] Times are stored in UTC with an IANA zone and displayed in two zones.
- [ ] Confirmation, reschedule and cancellation are tested end to end.
- [ ] Reminders respect channel consent.
- [ ] No meeting is recorded without explicit consent.
- [ ] The flow is keyboard and screen-reader usable.
- [ ] Provider can be replaced via the adapter.

## Related documentation

- [Contact system](contact-system.md)
- [Enquiry workflows](enquiry-workflows.md)
- [Lead management](lead-management.md)
- [Communication architecture](../14-integrations-and-communications/communication-architecture.md)
- [Provider evaluation](../14-integrations-and-communications/provider-evaluation.md)
- [Page inventory](../04-information-architecture/page-inventory.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
