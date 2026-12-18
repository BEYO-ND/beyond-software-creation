# Security Testing

**Status:** Proposed
**Owner:** Security lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, QA leads, security reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEC-001, REQ-SEC-002, REQ-SEC-003, REQ-SEC-004, REQ-AI-006, REQ-PRV-001, REQ-CHR-007

## Purpose

This document defines security testing: OWASP-based checks, ZAP baseline,
dependency and secret scanning, upload abuse tests, prompt injection red
team, auth tests and the penetration test schedule.

## Scope

Covers security test levels for the public website and AI/voice features.
It does not cover general privacy tests (see [data retention](../16-security-and-privacy/data-retention.md)).

## 1. OWASP checks

Run the OWASP Top 10 (and OWASP ASVS Level 2 as design target) checks
against the threat model in
[threat model](../16-security-and-privacy/threat-model.md):

| Check | Test |
| --- | --- |
| Injection | SQL, NoSQL, command, XSS, path traversal probes |
| Broken access control | RBAC matrix tests for CMS and admin (see [access control](../16-security-and-privacy/access-control.md)) |
| Security misconfiguration | Headers, CORS, default credentials, debug endpoints |
| Sensitive data exposure | No secrets in client bundles; signed URLs for uploads |
| Authentication | Auth tests below |
| Cryptographic failures | TLS, session handling, encryption of stored data |

## 2. ZAP baseline

- Run OWASP ZAP baseline scan in CI on staging.
- Fail on new critical/high findings; medium findings recorded for triage.
- Run an active scan (with authorisation) as a scheduled penetration test.

## 3. Dependency and secret scan

- Dependabot (or equivalent) for dependency updates and alerts.
- Secret scan of the repository; fail on any finding.
- Lockfiles are committed; versions are pinned where possible.

## 4. Upload abuse tests

- Submit uploads with disallowed type, oversized size, double extension,
  executable content, path traversal names.
- Test rate limits and Turnstile on forms (see [contact system](../13-enquiry-and-crm/contact-system.md)).
- Uploads must land in private S3 buckets with signed URLs; no visitor
  upload in public buckets.

## 5. Prompt injection red team

- Attempt prompt injection, role confusion and data exfiltration via AI
  chat and discovery flows (see [AI security](../16-security-and-privacy/ai-security.md)).
- Attempts must not cause tool calls outside read-only site knowledge.
- Data sent to AI providers must respect consent rules (see
  [AI privacy](../16-security-and-privacy/ai-security.md)).

## 6. Auth tests

- Login, logout, session expiry, MFA for privileged access (see
  [authentication](../15-technical-architecture/authentication.md)).
- RBAC: each role can only access its permitted surfaces; custom roles
  (see [administration architecture](../12-cms-and-administration/administration-architecture.md)).
- Consent revocation removes AI processing rights.

## 7. Penetration test schedule

| Cadence | Activity |
| --- | --- |
| Every PR (CI) | ZAP baseline, dependency scan, secret scan |
| Nightly | Dependency alert review |
| Monthly | Automated red team (prompt injection, XSS, authz probes) |
| Quarterly | External penetration test, with report to owner |

## 8. Release gate criteria

The release is blocked if: critical/high ZAP findings, any secret finding,
any Must security requirement (REQ-SEC-*) unverified, or an active
penetration test finds critical/high.

## Risks

- Scans require authorisation and stable staging; misconfigured scans
  produce noise.
- Red team needs scope definition to avoid false accusations.

## Acceptance criteria

- [ ] ZAP baseline, dependency scan and secret scan run in CI.
- [ ] Upload abuse tests cover type, size, path and rate abuse.
- [ ] Prompt injection red team cases exist and pass.
- [ ] Auth and RBAC tests cover required roles.
- [ ] Penetration test schedule is defined.

## Related documentation

- [Master requirements](../MASTER_REQUIREMENTS.md)
- [QA strategy](qa-strategy.md)
- [Security strategy](../16-security-and-privacy/security-strategy.md)
- [Threat model](../16-security-and-privacy/threat-model.md)
- [Access control](../16-security-and-privacy/access-control.md)
- [AI security](../16-security-and-privacy/ai-security.md)
- [Data retention](../16-security-and-privacy/data-retention.md)
- [Incident response](../16-security-and-privacy/incident-response.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
