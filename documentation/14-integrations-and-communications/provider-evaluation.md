# Provider Evaluation

**Status:** Proposed (research ongoing)
**Owner:** Technical lead `[OWNER INPUT REQUIRED]` · Owner for commercial approval
**Audience:** architects, engineers, operations, procurement, privacy
**Last updated:** 2026-12-18
**Related requirements:** REQ-INT-001, REQ-INT-004, REQ-PRV-005, REQ-ARC-001, REQ-ARC-003

---

## 1. Purpose

Records the framework and shortlists for providers BEYO.ND depends on: email,
WhatsApp, SMS, scheduling, CRM and, later, speech. It keeps assumptions visible
and stops a vendor from becoming an accidental architectural decision.

## 2. Scope and status

This document does **not** select a provider. The only fixed directions come
from the architecture set: Amazon SES for email within the AWS topology, Meta
WhatsApp Cloud API, Cloudflare Turnstile and S3-compatible storage. Everything
else stays open until the owner approves a trial, privacy review and cost check.

Evidence tags: **[P]** provisional desk assessment · **[T]** verified by trial ·
**[R]** research required.

## 3. Evaluation criteria

| Criterion | Weight | What is measured |
| --- | --- | --- |
| Functional fit | 20% | Meets the workflow without custom hacks |
| Deliverability / reliability | 15% | Uptime, bounces, regional latency |
| Privacy and data residency | 15% | Processing location, subprocessors, DPA, retention |
| Security verifiability | 10% | SSO, audit logs, encryption, disclosed certifications (verified) |
| Cost and predictability | 10% | Unit pricing, fixed fees, FX, overage |
| Integration effort | 10% | API quality, TypeScript support, webhooks, sandbox |
| Sinhala / Unicode support | 5% | Rendering, templates, encoding limits |
| Support, docs, exit, UI accessibility | 15% | Response, export, WCAG-capable hosted UI |

Weights are proposals; the owner may adjust them before scoring.

## 4. Scoring method

Scores run 1–5 (1 poor, 5 strong). A score is valid only with an evidence tag;
untested assumptions stay `[R]` and are excluded from the weighted total until
researched. The scorecard is kept per category in the eventual decision record.

| Criterion | Weight | Provider A | Provider B | Provider C |
| --- | --- | --- | --- | --- |
| Functional fit | 20% | `[R]` | `[R]` | `[R]` |
| Privacy / residency | 15% | `[R]` | `[R]` | `[R]` |
| Cost | 10% | `[R]` | `[R]` | `[R]` |

## 5. Email

Shortlist: **Amazon SES**, **Resend**, **Postmark**.

| Criterion | SES | Resend | Postmark |
| --- | --- | --- | --- |
| Fit with hosting direction | Strong [P] – already in AWS | Moderate [P] | Moderate [P] |
| Deliverability tooling | Operator-managed reputation [R] | Transactional focus [R] | Transactional specialist [R] |
| Sandbox / testing | SES sandbox [R] | `[R]` | `[R]` |
| Sinhala / UTF-8 | Standard MIME [P] | Standard MIME [P] | Standard MIME [P] |
| Data residency options | AWS regions [R] | `[R]` | `[R]` |

All three send standards-based email, so Sinhala depends on the recipient's client, not the provider.
Deliverability must be measured with a real domain and warmed IPs. `[RESEARCH REQUIRED: pricing, SLAs, subprocessors, DMARC, regional processing]`

## 6. WhatsApp

Direction: **Meta WhatsApp Cloud API**. Alternatives are Business Solution
Providers such as Twilio or 360dialog, which add abstraction and fees.

| Criterion | Meta Cloud API | BSP |
| --- | --- | --- |
| Control | Direct, Meta-owned | Easier onboarding, higher cost |
| Template approval | Meta | Meta (through the BSP) |
| Sinhala content | Unicode supported [R] | Same [R] |
| Privacy | Meta processor; terms to review | BSP becomes another processor |

`[RESEARCH REQUIRED: current Meta pricing model, template categories, Sinhala template approval, opt-in wording]`

**Desk research (accessed 2026-12-18):** Meta's template review documentation
states each template is reviewed before use, and Meta treats each language as a
separate template with its own approval status. Secondary sources indicate
Sinhala (`si_LK`) is an available template language, but this must be confirmed
in WhatsApp Manager before relying on it. Sources:
https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review ·
https://broadchat.in/lk/guides/get-whatsapp-business-api-sri-lanka

## 7. SMS

Options: Sri Lankan aggregators connected to local operators (Dialog, Mobitel,
Hutch, Airtel) versus global providers (Twilio, Vonage and similar).

| Criterion | Local aggregator | Global provider |
| --- | --- | --- |
| Local delivery and sender IDs | Likely stronger [R] | Variable [R] |
| Sinhala (UCS-2) | 70-character segments, 67 concatenated [P] | Same encoding constraint |
| Pricing | LKR contracts [R] | USD per message [R] |
| Privacy / residency | Local processing [R] | Multiple regions [R] |

`[RESEARCH REQUIRED: authorised aggregators, sender ID registration, cost, delivery receipts, inbound support]`

## 8. Scheduling

Shortlist: **Cal.com**, **Calendly**.

| Criterion | Cal.com | Calendly |
| --- | --- | --- |
| Hosting | Managed or self-hostable [P] | Managed SaaS [P] |
| Time-zone handling | IANA zones [R] | IANA zones [R] |
| Embed accessibility | `[R]` – must be tested | `[R]` – must be tested |
| Webhooks | Yes [R] | Yes [R] |
| Sinhala UI / data residency / cost | `[R]` | `[R]` |

Asia/Colombo (UTC+05:30, no daylight saving) must be tested in both; if the embedded widget fails WCAG 2.2 AA, the adapter's native booking UI is used.

## 9. CRM

Shortlist: **HubSpot**, **Zoho CRM**, **Pipedrive**, **custom internal CRM**.

| Criterion | HubSpot | Zoho | Pipedrive | Custom |
| --- | --- | --- | --- | --- |
| Fit for a small team | Strong [P] | Strong [P] | Sales focus [P] | Exact fit [P] |
| Cost at low volume | Free tier exists [R] | Lower-cost plans [R] | Paid [R] | Build + maintain [P] |
| API and webhooks | Good [R] | Good [R] | Good [R] | Anything [P] |
| Data residency | `[R]` | `[R]` | `[R]` | Self-controlled [P] |
| Sinhala UI | `[R]` | `[R]` | `[R]` | Possible [P] |
| Lock-in / time to value | Medium / fast [P] | Medium / fast [P] | Medium / fast [P] | Low / slow [P] |

The website works with no CRM; any existing owner system is an input: `[OWNER INPUT REQUIRED: current CRM, if any]`.

## 10. Speech (later)

Speech providers are evaluated in the character workstream; nothing is chosen
here. See [voice architecture](../08-digital-character/voice-architecture.md)
and [voice personality](../08-digital-character/voice-personality.md). Sinhala
STT/TTS quality is tested before selection.

As of the 2026-12-18 availability check (see voice architecture): Azure lists
`si-LK`, Google lists Sinhala with Gemini-TTS marked Preview, and ElevenLabs
lists Sinhala for its Eleven v4 family. Support listings are not quality
evidence; a native-speaker benchmark remains mandatory.
([open questions](../00-project-governance/open-questions.md), Q-25).

## 11. Cost dimensions

Compare unit price, minimum fee, included volume, overage, API/webhook charges, storage and egress,
number/domain rental, WhatsApp template fees, SMS sender-ID fees, seats, taxes, LKR/USD exposure and outage cost.
Total cost includes integration and exit effort; no price is stated without verification.

## 12. Privacy and data residency

For each provider record: processing country, subprocessors, retention, training use (none for visitor data),
DPA availability, deletion API, breach terms and transfer mechanism. Unverified claims stay `[R]`;
no provider handles personal data before review. Compliance is not claimed while Sri Lankan and
international obligations are still being researched (REQ-PRV-008).

## 13. Deliverability

Email needs SPF, DKIM, DMARC, warm-up, bounce/complaint handling and a reputation check before launch.
WhatsApp needs an approved business profile and templates; SMS depends on sender-ID registration
and operator filtering. Measure in a staging trial with seeded mailboxes and team-owned numbers.

## 14. Sinhala support summary

| Area | Note |
| --- | --- |
| Email | UTF-8 bodies; RFC 2047 subject encoding |
| WhatsApp | Unicode text; Sinhala template approval must be confirmed |
| SMS | UCS-2 shortens segments; Sinhala costs more |
| Scheduling / CRM UI | Usually English; visitor-facing surfaces must be ours |
| Vendor support in Sinhala | `[R]` |

All Sinhala content is human-reviewed before publication.

## 15. Decision process

1. Confirm criteria and weights with the owner.
2. Desk research with evidence tags.
3. Sandbox trial per shortlisted provider.
4. Security and privacy review for personal-data providers.
5. Cost estimate with real volumes.
6. Owner decision recorded in the [decision register](../00-project-governance/decision-register.md); adapter built.

## 16. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Vendor chosen by familiarity | Lock-in | Scorecard and evidence tags |
| Unverified Sinhala support | Poor experience | Explicit tests before commitment |
| Data residency surprise | Legal risk | DPA and subprocessor review |
| Hidden costs | Budget overrun | TCO model, usage alerts |
| Pricing changes | Medium-term risk | Adapter abstraction, exit plan |

## 17. Acceptance criteria

- [ ] Owner approves criteria and weights.
- [ ] Every shortlisted provider has a row with evidence tags.
- [ ] At least one provider per category is trialled in a sandbox.
- [ ] Privacy review completes before any personal data is processed.
- [ ] Selections are recorded in the decision register with rationale.

## Related documentation

- [Integration strategy](integration-strategy.md)
- [API integration architecture](api-integration-architecture.md)
- [Communication architecture](communication-architecture.md)
- [Webhook specifications](webhook-specifications.md)
- [Decision register](../00-project-governance/decision-register.md)
- [Open questions](../00-project-governance/open-questions.md)
- [Voice architecture](../08-digital-character/voice-architecture.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
