# Security Strategy

**Status:** Proposed
**Owner:** Technical lead / security reviewer `[OWNER INPUT REQUIRED]`
**Audience:** owner, engineers, reviewers, future auditors
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEC-001 … REQ-SEC-005

---

## 1. Purpose

Sets the security direction for BEYO.ND: principles, governance, secure
development lifecycle, target assurance level, risk appetite, roles, release
gates and roadmap. It is the umbrella for the detailed
[Threat Model](threat-model.md), [Security Requirements](security-requirements.md),
[AI Security](ai-security.md), [Access Control](access-control.md) and
[Incident Response](incident-response.md).

## 2. Scope

Covers the public website, CMS admin, APIs, AI and voice features, uploads,
integrations, data stores and delivery pipeline. It excludes physical security, employment checks and corporate IT beyond the boundaries that touch this system; those remain owner responsibilities.

## 3. Principles

1. **Secure by default** – deny unless explicitly allowed; private buckets,
   least privilege, no public endpoints by accident.
2. **Defence in depth** – edge, application, data and detection layers each
   assume another may fail.
3. **Least privilege** – human roles, service accounts, database roles and AI
   tools all receive the minimum needed.
4. **Fail securely** – abuse checks fail closed; errors reveal nothing sensitive.
5. **Never trust input** – validate at the boundary, encode at output, treat
   files and model output as hostile.
6. **Privacy by design** – minimise data, shorten retention, redact logs.
7. **Assume breach** – segment, log, detect and have a tested response.
8. **Human approval for consequential AI output, and honesty** – estimates and briefs are preliminary until reviewed; capabilities are documented as planned or verified, never claimed without evidence.

## 4. Target assurance level

The design target is **OWASP ASVS Level 2** for the public site and administrative surfaces. Level 2 is appropriate for applications handling personal and business data. ASVS is a verification blueprint, not a certification; no ASVS assessment has been performed yet.

## 5. Zero trust posture

Zero trust is applied where it is proportionate: every request is authenticated and authorised server-side; network location (even "inside the VPC") grants no implicit trust; service-to-service access uses scoped roles; admin sessions require MFA and re-authentication for sensitive actions. Full device-posture or micro-segmentation programmes are not justified at this scale and are marked as future considerations.

## 6. Risk appetite

`[OWNER INPUT REQUIRED: risk appetite statement]`. Proposed default until confirmed:

| Area | Proposed appetite |
| --- | --- |
| Personal data confidentiality | Very low tolerance; breach is a top risk |
| Site availability | Moderate; graceful degradation preferred over expensive HA |
| AI inaccuracy | Low for company facts; moderate for preliminary estimates with labels |
| Accessibility regressions | Very low; release-blocking |
| Dependency risk | Low; patching SLA enforced |
| Cost-driven shortcuts on security | Not acceptable |

## 7. Roles and responsibilities

| Role | Responsibility | Named person |
| --- | --- | --- |
| Owner | Accepts risk, approves policy and budget | `[OWNER INPUT REQUIRED]` |
| Technical lead | Owns architecture and remediation | `[OWNER INPUT REQUIRED]` |
| Security reviewer | Threat model, review, pen-test coordination | `[OWNER INPUT REQUIRED]` |
| Privacy reviewer | Data inventory, notices, DSARs | `[OWNER INPUT REQUIRED]` |
| Developers | Secure coding, tests, fixes | Team |
| Incident commander | Leads response, rotated | `[OWNER INPUT REQUIRED]` |

## 8. Secure development lifecycle

| Phase | Security activity |
| --- | --- |
| Requirements | Abuse cases, data classification, privacy review |
| Design | Threat model per feature touching auth, uploads, AI or personal data |
| Build | TypeScript strict, Zod boundaries, framework-safe APIs, no secrets in code |
| Review | Code review, security checklist, dependency review for new packages |
| Test | Unit/integration, SAST, dependency scanning, ZAP baseline, AI red-team cases |
| Release | Gates below; signed artefacts and SBOM |
| Operate | Monitoring, patching SLA, access reviews, incident drills |
| Retire | Data deletion, key and secret revocation, DNS cleanup |

## 9. Release gates

A release to production requires:

- [ ] No open Critical or High vulnerabilities without an approved, time-bound exception.
- [ ] SAST, secret scanning, dependency and container scans clean or triaged.
- [ ] Threat model updated for new attack surface.
- [ ] Security tests for the changed surfaces passing (authz, uploads, AI tools).
- [ ] No secrets in the diff; IaC plan reviewed for public exposure.
- [ ] Backup verified within the last cycle and restore test current.
- [ ] Owner or delegated approver signs off for production.

## 10. Vulnerability management

Severity is assessed with CVSS plus exploitability and data exposure. Proposed remediation SLA: Critical 24 hours, High 7 days, Medium 30 days, Low 90 days. Dependabot and container scanning create tickets automatically; exceptions are documented with owner, reason and expiry. A public security contact is `[OWNER INPUT REQUIRED: security@ address]`.

## 11. Security testing

Automated: Semgrep SAST, Trivy container scan, Dependabot, secret scanning, ZAP baseline, axe for accessibility-adjacent issues. Manual: Burp-assisted review and an external penetration test before launch and annually or after major change `[OWNER INPUT REQUIRED: budget/provider]`. AI features have a separate red-team plan in [AI Security](ai-security.md).

## 12. Metrics and reporting

Track mean time to patch by severity, open vulnerability count, failed auth anomalies, dependency age, backup restore success, phishing simulation results (when staff exist) and incident metrics. Reviewed monthly by the technical lead and quarterly by the owner.

## 13. Security roadmap

| Phase | Focus |
| --- | --- |
| 0 | Strategy, threat model, requirements, this documentation set |
| 1 | Secure pipeline, auth hardening, headers/CSP, upload controls, dependency gates |
| 2 | Pen test of public site, 3D asset validation, WAF tuning |
| 3 | Admin MFA enforcement, access review process, incident runbooks |
| 4 | AI red team, Langfuse redaction, cost and abuse controls |
| 5+ | Future portal security review, OIDC evaluation, ISO 27001 readiness if client demand justifies it |

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Small team, many roles | Unreviewed changes, burnout | Checklist gates, external review where needed |
| Unknown risk appetite | Inconsistent decisions | Owner input; proposed default in §6 |
| AI surface evolves quickly | New classes of abuse | Red-team cadence, kill switch, least-privilege tools |
| npm supply chain | Malicious dependency | Lockfiles, provenance, allowlist review, Dependabot |
| Pen test deferred | Unknown defects at launch | Budget and schedule it before public release |
| Legal requirements unverified | Wrong notification or controls | Counsel review via [Compliance Assessment](compliance-assessment.md) |

## 15. Acceptance criteria

- [ ] Owner approves the risk appetite and names role holders.
- [ ] Every new feature touching auth, uploads, AI or personal data has a threat model.
- [ ] Release gates are enforced in CI and in the production approval step.
- [ ] Patch SLAs are tracked with evidence.
- [ ] A penetration test is completed before public launch.
- [ ] Security contact and disclosure policy are published.

## Related documentation

- [Threat model](threat-model.md)
- [Security requirements](security-requirements.md)
- [Access control](access-control.md)
- [AI security](ai-security.md)
- [Incident response](incident-response.md)
- [Compliance assessment](compliance-assessment.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
