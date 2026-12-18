# Privacy Policy Requirements

**Status:** Proposed (requires legal review)
**Owner:** Owner + privacy reviewer `[OWNER INPUT REQUIRED]`
**Audience:** owner, legal counsel, content leads, engineers
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRV-001 … REQ-PRV-008

---

## 1. Purpose

Specifies what the BEYO.ND privacy notice must cover, which data is collected and why, and the controls behind each statement, so that the published policy is accurate and bilingual. It is a requirements document for the policy, not the policy itself.

## 2. Scope

Covers personal data processed through the public website, enquiry and AI features, CMS administration of that data, and communications. It does not cover employee HR data or the future client portal, which will need their own notices.

## 3. Legal position

- The legal entity, jurisdiction and registration for terms and privacy are `[OWNER INPUT REQUIRED]` (Q-06); Sri Lanka's Personal Data Protection Act and, where applicable, GDPR-style obligations for international visitors must be reviewed by qualified counsel.
- **This document does not claim compliance with any law.** Lawful bases, notice wording, transfer mechanisms and retention periods marked "to validate" require legal review before publication; no statement such as "GDPR compliant" or "PDPA certified" may appear anywhere.

## 4. Data inventory

| Data | Source | Purpose | Personal? | Retention (proposed) |
| --- | --- | --- | --- | --- |
| Name, email, phone, organisation, role, country | Enquiry form | Respond to a request | Yes | Per [Data Retention](data-retention.md) |
| Project description, budget range, timeline | Enquiry / AI discovery | Assess and reply | Yes (may contain sensitive content) | Same |
| Uploaded documents | Enquiry | Understand requirements; malware scan | Yes | Same, shorter for unused files |
| AI conversation messages and session identifiers | AI experiences | Provide the answer; keep a conversation together; improve quality with consent | Yes / pseudonymous | 30 days default |
| Consent records | Consent banner/AI notice | Evidence of choices | Yes | Life of consent + policy period |
| Server logs (IP, user agent, request path) | Infrastructure | Security, debugging | Yes (IP) | 30 days; security logs 90 days |
| Analytics events | Plausible | Aggregate traffic and journeys | No (aggregate, cookieless) | 24 months aggregate |
| Communication records | Email/WhatsApp/SMS | Follow up an enquiry | Yes | With enquiry |
| Admin account data | Staff management | Access control | Yes (staff) | Employment + 12 months |
| Audit log | Security | Accountability | Yes (actor) | 2 years online, 7 years archive (see [audit logging](../12-cms-and-administration/audit-logging.md)) |

## 5. Purposes and lawful basis (to validate)

| Purpose | Proposed basis | Notes for counsel |
| --- | --- | --- |
| Responding to an enquiry or providing a service | Contract or pre-contract steps | Confirm under Sri Lankan law |
| Security, fraud and abuse prevention | Legitimate interest | Needs balancing test |
| Anonymous analytics | Not personal data / legitimate interest | Confirm Plausible's cookieless model |
| AI features | Consent or contract | Consent notice before first message |
| Marketing follow-up | Consent | Opt-in, easy withdrawal |
| Legal obligations and dispute resolution | Legal obligation / legitimate interest | Confirm record-keeping duties |
| Service improvement on conversations | Consent | Separate from providing the feature |

No new purpose may reuse data collected for another without a compatibility review.

## 6. Consent

- Consent is explicit, granular, revocable and recorded with purpose, timestamp, policy version and a pseudonymous subject key; forms never bundle consent for unrelated purposes.
- AI processing requires consent before the first message (declining leaves a non-AI contact path); no non-essential cookies are set without consent; withdrawal is as easy as consent and stops future processing without invalidating past lawful processing.

## 7. Notice content checklist

The published notice must include, in plain language:

- [ ] Identity and contact details of the controller (and representative, if any).
- [ ] What data is collected, from where, whether provision is required, the purpose and lawful basis for each.
- [ ] Recipients and processor categories (by name where required), and international transfers with their safeguard.
- [ ] Retention periods or criteria.
- [ ] Rights, how to exercise them, and the complaint route.
- [ ] Whether data is used for automated decision-making (current answer: no solely automated decisions with legal effect; AI output is assistive).
- [ ] Children's position.
- [ ] Security measures in summary.
- [ ] Effective date, version, change process, contact address and, if appointed, DPO details.

The notice is published in English at `/privacy` and Sinhala at `/si/privacy`, with a visible note that Sinhala translation is professionally reviewed and that the `[OWNER INPUT REQUIRED: governing language in case of conflict]` version prevails.

## 8. Cookies and similar technologies

At launch the intent is **no non-essential cookies**: admin sessions use strictly necessary cookies; locale and theme preferences use first-party functional storage (described if they qualify as cookies); Plausible is cookieless and does not fingerprint. A future non-essential cookie (embedded video, marketing) stays blocked until consent is collected and the notice is updated. A consent banner is therefore not planned at launch, but this is re-validated if any non-essential technology is added.

## 9. Analytics

Plausible runs in aggregate, cookieless mode, ideally proxied first-party. Event names carry no personal data or cross-site identifiers. Server-side funnel events in Postgres are keyed by an opaque enquiry reference, not a profile. If analytics ever becomes personal, the notice and consent model must change first.

## 10. AI providers and subprocessors

AI features send the visitor's message and limited context to a model provider. The notice must disclose:

- that AI is used, which provider categories, what is sent, and that providers are contractually barred from training on API content where such terms exist (with a link to the provider list);
- that conversations are retained briefly and can be deleted, that output is assistive and may be wrong;
- that sensitive or special-category data should not be entered unless explicitly supported and consented.

A public subprocessor list is maintained with provider, purpose, location and safeguard. Proposed categories: AWS (hosting, email), Cloudflare (edge), Plausible (analytics), AI model providers, Langfuse (AI observability), Sentry (errors), Meta WhatsApp (if used), SMS provider. Each requires a DPA or equivalent terms before production.

## 11. International transfers

Data may be processed outside Sri Lanka by cloud and AI providers. The notice must identify the mechanism used (for example contractual clauses or an adequacy decision) and note that some countries may offer different protection. Transfer mechanisms are `[LEGAL REVIEW REQUIRED]` under the applicable law; provider regions are recorded in the subprocessor list.

## 12. Data subject rights

| Right | Implementation |
| --- | --- |
| Access / correction | Verified request by email; export or update of stored data |
| Deletion / portability | Verified request; primary systems deleted (backups per caveat); machine-readable export where feasible |
| Objection / restriction / withdraw consent | Recorded and applied; consent record updated; future processing stops |
| Complaint | Contact provided; supervisory authority route listed if applicable |

Requests are verified without collecting more data than necessary, tracked in `dsar_request`, answered within the target period (proposed 30 days, extendable where law allows), and logged. `[LEGAL REVIEW REQUIRED: statutory deadlines]`.

## 13. Children

The services are aimed at businesses and are not directed at children. The notice states whether minors may use the site and what happens if data from a child is discovered. `[LEGAL REVIEW REQUIRED: age threshold and parental consent approach under applicable law]`.

## 14. Security summary, contact and changes

The notice describes, without operational detail: encryption in transit and at rest, access control, retention limits, malware scanning of uploads and incident response. It must not promise "fully secure" systems.

- Privacy contact: `[OWNER INPUT REQUIRED: privacy email and postal address]`.
- Material changes are versioned, dated and communicated on the site; where consent is the basis, fresh consent is sought, and previous versions remain accessible for accountability.

## 15. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Notice describes features that differ from reality | Misleading statement | Review against implementation before launch |
| No legal counsel | Invalid basis or missing element | Owner engages counsel (Q-06, A-D05) |
| Sinhala translation error | Rights misunderstood | Professional translation + native review |
| Subprocessor list stale | Notice inaccurate | Owner-maintained register reviewed quarterly |
| AI provider terms change | Training on data | Monitor terms, zero-retention settings, provider review |

## 16. Acceptance criteria

- [ ] Counsel reviews and approves the notice and lawful-basis table.
- [ ] Every data field in the inventory has a purpose and retention rule.
- [ ] The English and Sinhala notices match in meaning and both are accessible.
- [ ] Consent, withdrawal and DSAR flows are tested before launch.
- [ ] The subprocessor list is published and current.
- [ ] No compliance or certification claim appears in any policy text.

## Related documentation

- [Data classification](data-classification.md)
- [Data retention](data-retention.md)
- [AI security](ai-security.md)
- [Security strategy](security-strategy.md)
- [Compliance assessment](compliance-assessment.md)
- [Access control](access-control.md)
- [Decision register](../00-project-governance/decision-register.md)
- [Open questions](../00-project-governance/open-questions.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
