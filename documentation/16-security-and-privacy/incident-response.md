# Incident Response

**Status:** Proposed
**Owner:** Technical lead / incident commander `[OWNER INPUT REQUIRED]`
**Audience:** owner, engineers, on-call staff, legal and communications support
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEC-005, REQ-PRV-007, REQ-OPS (operations domain)

---

## 1. Purpose

Defines how BEYO.ND detects, triages, contains, eradicates, recovers from and learns from security and privacy incidents. It gives responders a common severity scale, roles, runbooks and evidence rules, and it records where legal judgement is required.

## 2. Scope

Covers security incidents (compromise, data exposure, credential leak, AI misuse), privacy incidents (personal-data breach, lost device), and major service incidents with a security dimension. Pure availability outages follow the operations runbook but use the same severity scale.

## 3. Severity levels

| Severity | Definition | Examples | Target response |
| --- | --- | --- | --- |
| **SEV-1 Critical** | Confirmed or likely breach of Restricted data, full site compromise, ransomware, admin takeover | Database exposed, admin account taken over, malware in production | Acknowledge 15 min; incident channel immediately; owner informed |
| **SEV-2 High** | Limited personal-data exposure, privileged credential leak, exploitable critical vulnerability | API key leaked, one enquiry document exposed, auth bypass | Acknowledge 30 min; contain within 4 h |
| **SEV-3 Medium** | Suspicious activity, low-sensitivity exposure, provider breach with unclear impact | Unusual admin login, spam wave, dependency advisory with no exploit | Acknowledge 4 h; contain within 1 business day |
| **SEV-4 Low** | No confirmed impact; policy violation or near miss | Phishing email reported, failed scan, misconfiguration caught in review | Triage within 2 business days |

Severity can rise or fall as facts emerge. When in doubt, start higher.

## 4. Roles

| Role | Responsibility | Filled by |
| --- | --- | --- |
| Incident commander (IC) | Decision authority, coordination, declaration | `[OWNER INPUT REQUIRED]` rotation |
| Technical lead | Investigation, containment, remediation | Engineering |
| Communications lead | Internal updates, external statements, site notices | `[OWNER INPUT REQUIRED]` |
| Legal / privacy adviser | Notification obligations, regulator and individual communication | External counsel `[OWNER INPUT REQUIRED]` |
| Scribe | Timeline, decisions, evidence log | Any trained responder |
| Owner | Business decisions, regulatory sign-off, customer contact | Owner |

One person may hold several roles in a small team, but the IC cannot also be the sole investigator.

## 5. Detection sources

- Monitoring alerts (error rate, auth anomalies, latency, queue depth).
- Cloud security findings (GuardDuty, Security Hub, Cloudflare events).
- WAF and rate-limit spikes; unusual AI cost or tool denials.
- Dependency and secret scanning.
- Provider notifications (AWS, Cloudflare, AI provider).
- Staff or visitor reports (`[OWNER INPUT REQUIRED: security contact]`).
- Penetration test or red-team findings.
- Backup or restore failures.

## 6. Lifecycle

1. **Prepare** – runbooks, contacts, tooling, exercises, legal contacts.
2. **Detect and report** – anyone can report; the IC declares severity.
3. **Triage** – confirm scope, affected data, classification and likely cause.
4. **Contain** – short-term (revoke sessions, rotate keys, block IP, disable AI agent, take admin offline) without destroying evidence.
5. **Eradicate** – remove root cause (patch, rebuild, deprovision).
6. **Recover** – restore service with monitoring, verify integrity, re-enable gradually.
7. **Communicate** – internal cadence and external statements approved by owner and counsel.
8. **Post-incident** – blameless postmortem, actions with owners and dates, follow-up verification.

## 7. Runbooks

### 7.1 Website compromise

Isolate the task, snapshot logs, revoke deploy and admin credentials, inspect images and IaC diffs, rebuild from a known-good commit, rotate all secrets, review WAF and S3 policy, notify owner and counsel.

### 7.2 Personal-data breach

Identify data, subjects, volume and classification; preserve evidence; contain access; assess notification duties with counsel; prepare bilingual notice if required; document decisions even when no notification is made.

### 7.3 AI misuse or unsafe output

Disable the affected agent via kill switch; capture redacted traces; identify tools called and data returned; fix prompt/tool policy; re-run red-team cases; restore only after review.

### 7.4 Provider outage

Confirm scope (AI, voice, email, WhatsApp, DNS), enable fallbacks, post a status message if the visitor experience is affected, queue retries, and communicate delays to enquirers if needed.

### 7.5 Lost or stolen device
Revoke sessions and passkeys, disable accounts, rotate any secrets on the device, check for data copies, notify owner; remote wipe if managed.

### 7.6 Credential leak
Revoke and rotate the credential, search logs for use, assess blast radius, invalidate sessions, update CI and local environments, and add a secret-scanning rule.

## 8. Communication

Internal updates every 30–60 minutes for SEV-1, four-hourly for SEV-2. External statements are factual, avoid speculation, never minimise, and are approved by the owner with legal advice. Channels: incident call, private channel, status page or site notice if visitor-facing, direct email to affected people where required.

## 9. Notification obligations

Regulatory and individual notification may be required under Sri Lankan and other applicable law, and under contracts. **Legal review is required before notifying or deciding not to notify.** Potential windows such as 72 hours (GDPR-style) must be tracked from awareness, not from certainty. This document makes no legal determination; see [Compliance Assessment](compliance-assessment.md) and [Privacy Policy Requirements](privacy-policy-requirements.md).

## 10. Evidence

Preserve logs, snapshots, disk images, network captures, relevant emails and timestamps before remediation destroys them. Store in a restricted evidence bucket with hashes and a chain-of-custody note. Evidence may contain personal data; restrict access and retain until the matter and legal holds close.

## 11. Postmortem

Within five business days for SEV-1/2: timeline, impact, root cause, detection gaps, what worked, what failed, action items with owners and due dates. Blameless: focus on systems, not individuals. Actions are tracked to closure and verified.

## 12. Tabletop exercises

At least twice a year: one scenario such as admin takeover or upload malware, one AI-specific such as indirect injection exfiltration. Participants include owner, engineering and (when available) legal. Record gaps and fix them.

## 13. Contacts

| Need | Contact | Status |
| --- | --- | --- |
| Security report | `[OWNER INPUT REQUIRED: security email]` | Pending |
| Owner | `[OWNER INPUT REQUIRED: name, phone]` | Pending |
| Legal counsel | `[OWNER INPUT REQUIRED]` | Pending |
| AWS support / Cloudflare support | Account holders | Pending |
| Insurance / cyber policy | `[OWNER INPUT REQUIRED]` | Unknown |

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| No 24/7 on-call | Slow response to SEV-1 | Defined hours, escalation phone, Cloudflare/AWS controls |
| Single person holds all knowledge | Bus factor | Runbooks, exercises, documented access |
| Notification decision delayed | Legal exposure | Counsel contact and 72-hour clock tracking |
| Evidence destroyed during fix | Investigation harmed | Snapshot-before-remediate rule in runbooks |
| AI incident ambiguity | Wrong scope | Kill switch and redacted tracing by default |

## 15. Acceptance criteria

- [ ] Roles and contacts are filled and tested.
- [ ] Each runbook has been walked through by at least two people.
- [ ] Severity definitions are agreed by the owner.
- [ ] Notification decision log exists and references counsel.
- [ ] Evidence storage and chain-of-custody are implemented.
- [ ] One tabletop exercise is completed before launch and one AI-specific after AI launch.
- [ ] Postmortem actions are tracked to closure.

## Related documentation

- [Security strategy](security-strategy.md)
- [Threat model](threat-model.md)
- [Security requirements](security-requirements.md)
- [Access control](access-control.md)
- [AI security](ai-security.md)
- [Data classification](data-classification.md)
- [Data retention](data-retention.md)
- [Compliance assessment](compliance-assessment.md)
- [Privacy policy requirements](privacy-policy-requirements.md)
- [Open questions](../00-project-governance/open-questions.md)
