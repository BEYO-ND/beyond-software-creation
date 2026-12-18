# Incident Management

**Status:** Proposed
**Owner:** Incident commander `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-OPS-002, REQ-SEC-005

---

## 1. Purpose

How BEYO.ND detects, responds to, communicates and learns from incidents
affecting the website, data, AI features or visitors.

## 2. Scope

Availability incidents, security events, data exposure, privacy incidents,
content errors, AI misbehaviour, provider outages and brand-damaging failures.
Planned maintenance is excluded but follows a change process.

## 3. Severity levels

| Severity | Definition | Examples | Response |
| --- | --- | --- | --- |
| SEV-1 Critical | Site or data fundamentally compromised | Data breach, full outage, ransomware, active defacement | Immediate all-hands, owner notified |
| SEV-2 High | Major function unavailable or sensitive risk | Enquiries failing, admin inaccessible, AI leaking restricted data | Within 1 hour |
| SEV-3 Medium | Degraded but usable | Sinhala page errors, 3D scenes failing, slow AI | Same business day |
| SEV-4 Low | Minor defect or cosmetic | Typo, layout glitch | Backlog |

Response times are proposed until the owner approves targets.

## 4. Roles

| Role | Responsibility |
| --- | --- |
| Incident commander | Coordinates, decides, owns communication |
| Technical responder | Investigates and fixes |
| Communications lead | Internal and external updates |
| Scribe | Timeline and evidence |
| Privacy/legal advisor | Notification obligations |
| Owner | Business decisions, approvals |

At launch one person may fill several roles, but SEV-1 requires a second person
for communication.

## 5. Detection sources

- Synthetic uptime checks.
- Error tracking (Sentry).
- Metrics and alerts (Grafana/CloudWatch).
- Security scans and reports.
- Enquiry delivery failures.
- Visitor reports via support.
- AI evaluation alerts and guardrail triggers.
- Provider status pages.

## 6. Response process

1. **Acknowledge** – open an incident channel and record time.
2. **Assess** – severity, affected systems, data involved.
3. **Contain** – disable feature, rotate secrets, block traffic, roll back.
4. **Communicate** – internal first, then external statement if required.
5. **Eradicate** – remove the cause.
6. **Recover** – restore service from clean state, verify.
7. **Monitor** – watch for recurrence.
8. **Postmortem** – blameless review within 5 business days (SEV-1/2).
9. **Close** – actions tracked to completion.

## 7. Containment playbook (quick actions)

| Scenario | First actions |
| --- | --- |
| Website defacement | Snapshot evidence, roll back deployment, rotate credentials, review access |
| Data exposure | Disable affected endpoint, rotate keys, preserve logs, notify privacy lead |
| Admin account compromise | Revoke sessions, reset credentials, require MFA, review audit logs |
| AI misuse/prompt injection | Disable agent/tool, review traces, patch prompts/permissions |
| Provider outage | Switch adapter/fallback, show status message |
| DDoS | Cloudflare WAF rules, rate limits, cache |
| Bad content published | Unpublish, fix, note in audit log |
| Lost device with access | Revoke device sessions, rotate secrets, review access |

## 8. Communication

- **Internal:** incident channel, status updates every 30–60 minutes for
  SEV-1/2.
- **External status page:** required for public communication
  `[OWNER INPUT REQUIRED: status page provider]`.
- **Language:** English and Sinhala for visitor-facing notices where feasible.
- **Tone:** factual, no speculation, no blame, next update time stated.
- **Legal notification:** only with privacy/legal advice; never promise a
  timeline before obligations are assessed.

Template (English):

> We are investigating an issue affecting [feature] since [time]. [What we know].
> We will update at [time]. For urgent enquiries contact [channel].

Template (Sinhala) – requires native review before use.

## 9. Evidence and logging

- Preserve logs, screenshots and timelines.
- Do not delete systems before evidence is captured.
- Chain of custody for serious security incidents.
- Postmortem links to the incident record and audit trail.

## 10. Postmortem template

- Summary, impact, duration, severity.
- Timeline (detection → acknowledgement → containment → recovery).
- Root cause and contributing factors.
- What went well / what did not.
- Action items with owner and due date.
- Customer/regulatory impact assessment.
- Document updates required.

## 11. Testing

- Tabletop exercise per quarter (proposed).
- Restore drill combined with DR.
- Security incident simulation before portal/AI launch.
- On-call contact test monthly.

## 12. Risks

| Risk | Mitigation |
| --- | --- |
| Slow detection | Synthetic checks, alerts, monitoring |
| Blame culture hiding facts | Blameless postmortems |
| Unclear notification duties | Privacy lead + legal review |
| One-person response | Documented runbooks, backups |
| Evidence lost | Preserve-before-fix rule |

## 13. Acceptance criteria

- [ ] Severity definitions approved.
- [ ] On-call contacts exist.
- [ ] Status page and templates ready.
- [ ] Tabletop exercise completed before launch.
- [ ] Postmortem process adopted.

## Related documents

- [Operational model](operational-model.md)
- [Monitoring](../21-infrastructure-and-devops/monitoring.md)
- [Incident response (security)](../16-security-and-privacy/incident-response.md)
- [Support procedures](support-procedures.md)
