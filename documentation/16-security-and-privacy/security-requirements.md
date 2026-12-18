# Security Requirements

**Status:** Proposed
**Owner:** Security reviewer `[OWNER INPUT REQUIRED]`
**Audience:** engineers, architects, QA, release approvers
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEC-001 … REQ-SEC-005

---

## 1. Purpose

A numbered, testable baseline of security controls for the BEYO.ND platform. Each `SEC-###` control elaborates one or more master requirements and is referenced by the [Threat Model](threat-model.md), the [Access Control](access-control.md) model and the release gates in [Security Strategy](security-strategy.md).

## 2. Scope

Applies to the public website, CMS admin, APIs, AI and voice features, uploads, integrations, data stores, infrastructure and CI/CD. These are design requirements for a system that does not yet exist; nothing here is implemented or verified. OWASP ASVS Level 2 is the reference blueprint, not a certification.

## 3. Requirement conventions

- Priority uses MoSCoW: **M** Must, **S** Should, **C** Could.
- Verification types: **T** automated test, **R** review, **A** architecture inspection, **P** penetration test, **O** operational check.
- `SEC-###` IDs are permanent; withdrawn controls are marked Withdrawn, never renumbered.
- Controls are grouped for readability; IDs are not hierarchical.

## 4. Authentication and identity

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| SEC-001 | All privileged admin roles must authenticate with MFA (passkey or TOTP); SMS is a documented exception only. | M | T |
| SEC-002 | Sessions use HttpOnly, Secure, SameSite cookies, server-side invalidation, rotation on login, idle and absolute timeouts, and re-authentication for sensitive actions. | M | T, R |
| SEC-003 | Passwords are at least 12 characters, screened against breached-password lists, hashed by the framework's recommended algorithm, and never logged or emailed. | M | T, R |
| SEC-004 | Password and MFA recovery use single-use, expiring tokens; MFA reset requires administrator approval and auditing; lockout and throttling apply to repeated failures. | M | T |
| SEC-012 | The admin surface is protected by MFA, rate limiting, WAF rules and optional network allowlists; it is excluded from search indexing and public discovery. | M | T, O |
| SEC-034 | Admin access follows least privilege, quarterly access review, and one-business-day revocation on leaver or role change. | M | O |

## 5. Authorisation

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| SEC-005 | Every request performs server-side authorisation on the specific resource (RBAC plus ownership/attribute checks); middleware alone is insufficient. | M | T, R |
| SEC-013 | Administrative actions that change roles, issue keys, export data or reset MFA require re-authentication and an audit entry. | M | T |
| SEC-029 | Cloud roles and service accounts follow least privilege, use short-lived credentials, and are reviewed with infrastructure changes. | M | A, R |

## 6. Data protection and secrets

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| SEC-006 | All traffic uses TLS 1.2+ (1.3 preferred) with HSTS; plaintext HTTP redirects and is never served content. | M | T |
| SEC-007 | Secrets are stored in AWS Secrets Manager or injected at runtime; no secret is committed, logged or shipped to the browser; CI uses OIDC instead of static keys. | M | T, R |
| SEC-036 | Data at rest is encrypted: database, object storage, backups and volumes, with KMS-managed keys; sensitive token columns use application-level encryption. | M | A, O |
| SEC-023 | Personal data is minimised, purpose-limited, classified, retained per the approved schedule and deletable on request; consent is recorded where consent is the basis. | M | R, O |
| SEC-022 | Backups are encrypted, access-restricted, retention-bounded, and restore-tested at least quarterly. | M | O |

## 7. Input, output and API security

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| SEC-008 | All input is validated at the boundary with Zod schemas (body, query, headers, files, webhooks, AI tool arguments); SQL uses parameterisation only. | M | T, R |
| SEC-009 | All output is context-encoded (HTML, attributes, URLs, JSON); CMS rich text is sanitised with an allowlist; no raw script from CMS fields. | M | T, R |
| SEC-010 | State-changing requests are CSRF-protected with origin verification and/or anti-CSRF tokens; GET never mutates state. | M | T |
| SEC-011 | Responses set a strict Content-Security-Policy (nonce-based, no unsafe-inline scripts), HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `frame-ancestors` protection. | M | T |
| SEC-024 | Server-side requests to URLs (media fetch, previews, integrations) are allowlisted by scheme and host to prevent SSRF; link-local and metadata addresses are blocked. | M | T |
| SEC-025 | External API consumers authenticate with scoped, expiring, hashed API keys or OAuth client credentials; keys never appear in URLs. | S | T |
| SEC-026 | Webhooks verify signatures with constant-time comparison and timestamp tolerance and deduplicate by provider event ID. | M | T |
| SEC-027 | Mutating public endpoints support idempotency keys and replay-safe processing. | M | T |

## 8. Uploads and media

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| SEC-014 | Uploads enforce an extension/MIME allowlist, magic-byte verification, size and dimension limits, and malware scanning before files are usable; files are never executed or opened server-side. | M | T |
| SEC-015 | Visitor uploads live in private buckets with short-lived signed URLs; no public access; object keys contain no personal data. | M | T, A |

## 9. AI-specific security

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| SEC-017 | AI agents defend against direct and indirect prompt injection: instruction hierarchy, untrusted-content labelling, retrieval provenance and output policy. | M | T, P |
| SEC-018 | AI requests minimise personal data, record consent, use providers with documented retention/training terms, and redact logs; no visitor data trains models without consent. | M | R, A |
| SEC-019 | AI tools are allowlisted, schema-validated, least-privilege, read-only by default, with no arbitrary shell, network or database access; human approval is required for consequential output. | M | T, R |

## 10. Logging, monitoring and audit

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| SEC-020 | Authentication, authorisation changes, data export, admin actions, break-glass use and security events are recorded in an append-only audit log with actor, time and outcome. | M | T, O |
| SEC-021 | Application and AI logs exclude secrets and personal data by default, are access-controlled and retained per policy. | M | R, O |
| SEC-035 | Alerts cover auth anomalies, error spikes, WAF blocks, queue depth, backup failure and unusual AI usage; alerts are routed to an on-call owner. | M | O |

## 11. Infrastructure, supply chain and delivery

| ID | Requirement | Priority | Verification |
| --- | --- | --- | --- |
| SEC-016 | Dependencies are locked, provenance-checked where available, scanned (Dependabot/Trivy), reviewed before addition, and patched within the severity SLA. | M | T |
| SEC-028 | SAST, secret scanning, dependency scanning and container scanning run in CI; Critical/High findings block release or require a time-bound exception. | M | T |
| SEC-030 | Layered rate limiting (Cloudflare plus Redis) protects forms, auth, uploads, AI and API endpoints, with fail-closed behaviour for abuse-sensitive checks. | M | T |
| SEC-031 | External dependencies use timeouts, retries with backoff, circuit breakers and documented fallbacks; static content is unaffected by AI/voice/comms outages. | M | T |
| SEC-032 | An independent penetration test is completed before public launch and at least annually or after major architectural change. | M | P |
| SEC-033 | Production release requires security gates: no open Critical/High without approval, threat model updated, backup verified, owner sign-off. | M | O |

## 12. Traceability

| Master requirement | Covered by |
| --- | --- |
| REQ-SEC-001 | SEC-005, SEC-008, SEC-009, SEC-032, SEC-033 |
| REQ-SEC-002 | SEC-001 to SEC-004, SEC-012, SEC-013, SEC-029, SEC-034, SEC-036 |
| REQ-SEC-003 | SEC-006, SEC-007, SEC-014 to SEC-016, SEC-024 to SEC-028 |
| REQ-SEC-004 | SEC-017 to SEC-019 |
| REQ-SEC-005 | SEC-020 to SEC-022, SEC-030 to SEC-033, SEC-035 |

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Requirements become a document instead of tests | False assurance | Each control maps to a verification method and release gate |
| ASVS level 2 misunderstood as certification | Overclaimed compliance | Explicit statement; assessment via [Compliance Assessment](compliance-assessment.md) |
| AI controls unproven | Injection or leakage | Red-team plan, evaluation suite, kill switch |
| Small team cannot sustain all controls | Gaps at launch | Prioritise M, document exceptions, external review |

## 14. Acceptance criteria

- [ ] Every Must control has an owner and a verification method.
- [ ] Threat-model entries reference SEC IDs and vice versa.
- [ ] Release gates cite the controls they enforce.
- [ ] No control is marked verified until evidence exists.
- [ ] Exceptions are time-bound and owner-approved.

## Related documentation

- [Security strategy](security-strategy.md)
- [Threat model](threat-model.md)
- [AI security](ai-security.md)
- [Access control](access-control.md)
- [Privacy policy requirements](privacy-policy-requirements.md)
- [Incident response](incident-response.md)
- [API architecture](../15-technical-architecture/api-architecture.md)
- [Authentication](../15-technical-architecture/authentication.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
