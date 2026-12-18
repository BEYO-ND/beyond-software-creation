# Support Procedures

**Status:** Proposed
**Owner:** Support lead `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-OPS-004, REQ-CRM-001

---

## 1. Purpose

How visitor and client support requests are received, triaged, answered and fed
back into the product.

## 2. Channels

| Channel | Use | Owner |
| --- | --- | --- |
| Contact / project enquiry form | New business and general contact | `[OWNER INPUT REQUIRED]` |
| Email | General and existing clients | `[OWNER INPUT REQUIRED: address]` |
| WhatsApp Business | Optional conversational contact | `[OWNER INPUT REQUIRED: number]` |
| Phone | Optional, business hours | `[OWNER INPUT REQUIRED]` |
| Client portal (future) | Client tickets and documents | Phase 6+ |
| Security reporting | Vulnerabilities | `[OWNER INPUT REQUIRED: security contact]` |
| Privacy requests | Access, correction, deletion | `[OWNER INPUT REQUIRED: privacy contact]` |

No contact detail is invented here; only documented, real channels are published.

## 3. Tiers

| Tier | Examples | Handled by | Target |
| --- | --- | --- | --- |
| T0 Self-service | FAQ, docs, status page | Website | Immediate |
| T1 General | Questions about services, navigation | Support | `[OWNER INPUT REQUIRED]` |
| T2 Technical | Bug reports, AI feature issues | Engineering | `[OWNER INPUT REQUIRED]` |
| T3 Security/privacy | Vulnerability, data request | Security/privacy lead | Per policy |

## 4. Intake and triage

Every request captures:

- Channel and timestamp.
- Name and contact (minimal).
- Language preference (English/Sinhala).
- Category (sales, support, security, privacy, accessibility, billing, other).
- Description and attachments (secure upload for confidential files).
- Consent and privacy notice version.
- Reference number for tracked enquiries.

Triage assigns category, priority and owner. Security and privacy reports are
routed immediately and never handled in a general queue.

## 5. Response standards (proposed until approved)

- Acknowledge within one business day.
- Human response within `[OWNER INPUT REQUIRED]`.
- Security reports acknowledged within one business day and triaged within
  `[OWNER INPUT REQUIRED]`.
- Privacy requests acknowledged and handled within the legal timeframe after
  legal advice `[OWNER INPUT REQUIRED]`.
- Out-of-office and holiday coverage are published.

## 6. Common runbooks

| Issue | Steps |
| --- | --- |
| Form not sending | Check status page, rate limits, Turnstile, provider status, logs; provide alternate contact |
| Upload failure | Check size/type, signed URL expiry, storage health; retry |
| Enquiry status lost | Ask for reference number; locate in admin; never expose other records |
| AI feature unavailable | Check provider status/limits; suggest non-AI alternatives |
| Voice not working | Check browser permissions, provider; offer text mode |
| 3D not loading | Check device capability; fallback should already appear; report |
| Accessibility barrier | Record, prioritise, offer immediate alternative |
| Page in wrong language | Check locale switcher; report if link is wrong |
| Suspected data breach report | Immediately escalate to privacy/security; do not investigate personally |

## 7. Escalation

1. T1 → T2 when technical investigation is needed.
2. T2 → T3 when personal data, security or legal risk is suspected.
3. T3 → owner and legal/privacy advisor.
4. SEV-1 incidents follow
   [incident management](incident-management.md).

## 8. Client support (future portal)

- Authentication-required support inside the portal.
- Tickets linked to projects.
- Document sharing via private storage.
- AI-assisted drafting is optional and clearly labelled; a human sends final replies.

## 9. Knowledge base

- Recurring questions become FAQ or Insight content.
- Sinhala versions are professionally reviewed.
- Articles are dated and reviewed.
- Support macros are never used to send unverified factual claims.

## 10. Accessibility support

- Requests can be made by any channel, including voice where offered.
- Support staff can explain how to use reduced motion, text alternatives and
  keyboard navigation.
- Accessibility barriers are treated as defects with priority at least T2.
- Feedback is recorded for the accessibility statement.

## 11. Metrics and privacy

- Volume by category, time to acknowledge, time to resolve, satisfaction.
- No unnecessary personal data stored in tickets.
- Retention per [data retention](../16-security-and-privacy/data-retention.md).
- Sinhala/English mix tracked to guide coverage.

## 12. Risks

| Risk | Mitigation |
| --- | --- |
| No one monitors a channel | Channel inventory with owner, auto-responses |
| Support leaks personal data | Training, least privilege, retention |
| Security report mishandled | Dedicated intake and escalation |
| Language gap | Bilingual macros + native review |

## 13. Acceptance criteria

- [ ] Real channels confirmed by the owner.
- [ ] Response targets approved.
- [ ] Runbooks reviewed.
- [ ] Staff trained on privacy and security intake.
- [ ] Accessibility support path published.

## Related documents

- [Operational model](operational-model.md)
- [Incident management](incident-management.md)
- [Contact system](../13-enquiry-and-crm/contact-system.md)
- [Communication architecture](../14-integrations-and-communications/communication-architecture.md)
