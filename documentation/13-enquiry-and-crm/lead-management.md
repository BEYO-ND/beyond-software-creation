# Lead Management

**Status:** Proposed
**Owner:** Operations lead `[OWNER INPUT REQUIRED]`
**Audience:** operations, sales, engineering, privacy, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-CRM-003, REQ-PRV-001, REQ-PRV-002, REQ-PRV-004, REQ-INT-001

---

## 1. Purpose

Defines how an Enquiry becomes a Lead, how leads are scored, qualified, routed,
followed up and closed, and how consent, suppression and data minimisation are
respected throughout. It complements the data model in
[CRM architecture](crm-architecture.md) and the lifecycle in
[enquiry workflows](enquiry-workflows.md).

## 2. Scope

Covers website-generated and manually created leads handled by BEYO.ND staff.
It excludes the future client portal, invoicing and any automated decision that
materially affects a person without human review.

## 3. Definitions

- **Lead** – a prospective client with a plausible need, in the CRM.
- **Opportunity** – a qualified lead with an identified business problem.
- **Owner** – the person accountable for the next action.
- **Suppression** – a person must not be contacted (withdrawal, do-not-contact, complaint).

## 4. Lead creation

A lead is created when an enquiry is triaged as genuine and has enough contact
information. Duplicates are merged first. Leads can also be created manually by
staff, with the source recorded as `manual` and the same consent rules applied.

Minimum fields: contact name, one channel, language, source, enquiry reference,
owner, status. Everything else is added only when needed.

## 5. Scoring

Scoring prioritises attention; it never rejects a person automatically. It is
transparent, bounded (0–100) and recalculated on new activity.

| Factor | Direction | Weight (proposed) | Rationale |
| --- | --- | --- | --- |
| Problem clarity and specificity | Positive | High | Likely a real need |
| Decision authority indicated | Positive | Medium | Shorter path |
| Timeline stated | Positive | Medium | Near-term fit |
| Budget range shared | Positive | Low | Not required, avoid bias |
| Industry/division fit | Positive | Medium | Capability match |
| Language supported | Neutral | – | Routing only |
| Existing client or referral | Positive | High | Relationship |
| Repeated spam signals | Negative | High | Abuse defence |
| No contact channel | Negative | Blocking | Cannot follow up |

Rules: no protected characteristics, no inference about wealth, ethnicity,
health or age; score factors and reasons are visible to staff; a manual override
is allowed with a written reason; score is never shown to the Visitor.

## 6. Qualification

Qualification records four dimensions, each allowed to be "unknown":

1. **Need** – a problem BEYO.ND could plausibly address.
2. **Authority** – who decides (not necessarily the contact).
3. **Timeline** – now, quarter, year, unknown.
4. **Budget** – range shared, not shared, or unknown; never required.

A lead is qualified when need is confirmed and a conversation is possible.
Unqualified leads are closed with a reason or moved to nurture only with
consent.

## 7. Routing

| Rule | Outcome |
| --- | --- |
| Industry or division match | Route to the responsible consultant |
| Sinhala preferred | Route to a Sinhala-capable owner where available |
| Enterprise or multi-division | Senior consultant `[OWNER INPUT REQUIRED]` |
| Security disclosure | Security contact, not sales |
| Existing client | Account owner or support route |
| No match | General queue with coordinator |

Routing is data-driven, auditable and overridable. Round-robin is used only
within an eligible group.

## 8. Follow-up cadence

Cadence below is a **proposal**; the owner must approve it.

| Day | Action | Channel |
| --- | --- | --- |
| 0 | Acknowledgement with reference | Email |
| 1–2 | Triage and owner assignment | Internal |
| 3 | First personal follow-up | Email |
| 7 | Second follow-up if no reply | Email |
| 14 | Final follow-up with close option | Email |
| 30 | Close or nurture (with consent) | Email |

Rules: no more than one message per person per channel per day; every message
includes an opt-out; replies stop the sequence; consultation bookings pause it;
SMS/WhatsApp are used only with channel consent. Response and follow-up targets
are `[OWNER INPUT REQUIRED]`.

## 9. Ownership and status

Statuses: `new`, `working`, `qualified`, `consultation`, `proposal`, `won`,
`lost`, `nurture`, `suppressed`. Every lead has one owner; transfers are logged;
inactive leads are reviewed weekly rather than left in limbo.

## 10. Nurture consent

Nurture is marketing communication and requires its own consent, separate from
enquiry handling. Double opt-in for email is recommended. Content: occasional
engineering updates, no pressure sequences. Withdrawal is immediate across all
systems.

## 11. Do not contact

Suppression applies when someone withdraws, objects, complains, or is marked by
staff with a reason. Suppression is global (all channels and vendors), checked
before every outbound message, retained as a minimal hash or record so the
person is not contacted again, and never cleared by a new enquiry without the
person's explicit consent.

## 12. Data minimisation and retention

- Collect only fields used for contact, qualification or obligations.
- No documents beyond those the person chose to send; stored privately.
- Deleted or anonymised after inactivity: `[DECISION PENDING: lead retention period]`.
- Suppression records are kept longer, in minimal form, to honour the request.
- Exports and backups follow the same retention schedule.

## 13. Deduplication

Match on normalised email first, then phone, then organisation plus name.
Fuzzy matches are reviewed by a human. Merge keeps the oldest stable ID, unions
activity history and preserves every consent record.

## 14. Metrics

| Metric | Definition | Caveat |
| --- | --- | --- |
| Leads by source | Count per source bucket | Attribution limits stated |
| Time to first response | Median and p90 | Business hours only |
| Qualification rate | Qualified ÷ contacted | Small samples fluctuate |
| Consultation show rate | Attended ÷ booked | No-show policy affects it |
| Proposal conversion | Won ÷ proposals | Small samples |
| Opt-out rate | Withdrawals ÷ messages | Watch after any campaign |
| Suppression count | Active suppressions | Privacy health indicator |

No targets are invented; baselines are measured first and targets set by the owner.

## 15. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Scoring bias | Unfair prioritisation | Transparent factors, no protected data, human review |
| Over-messaging | Complaints | Cadence caps, opt-outs, suppression checks |
| Suppression bypass across vendors | Privacy breach | Central suppression list, adapter enforcement |
| Lead rot | Lost opportunity | Weekly review, unowned dashboards |
| Over-retention | Compliance | Scheduled deletion, minimal fields |

## 16. Acceptance criteria

- [ ] Score factors and weights are visible and configurable.
- [ ] Manual override requires a reason and is audited.
- [ ] Suppression is checked before every message in every channel.
- [ ] Nurture consent is separate from enquiry consent.
- [ ] Deduplication preserves consent history.
- [ ] Metrics can be reported without exposing personal data.
- [ ] Retention job is tested.

## Related documentation

- [CRM architecture](crm-architecture.md)
- [Enquiry workflows](enquiry-workflows.md)
- [Consultation scheduling](consultation-scheduling.md)
- [Communication architecture](../14-integrations-and-communications/communication-architecture.md)
- [Notification workflows](../14-integrations-and-communications/notification-workflows.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
