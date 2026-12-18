# Threat Model

**Status:** Proposed
**Owner:** Security reviewer `[OWNER INPUT REQUIRED]`
**Audience:** engineers, architects, security and privacy reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEC-001, REQ-SEC-004, REQ-AI-006, REQ-PRV-005

---

## 1. Purpose

Identifies assets, trust boundaries and credible threats against the BEYO.ND platform, with mitigations and residual risk. It drives the controls in [Security Requirements](security-requirements.md) and is reviewed whenever a container, integration, AI tool or data flow is added.

## 2. Scope

Covers the topology in [System Architecture](../15-technical-architecture/system-architecture.md): edge, web app, CMS admin, APIs, AI and voice gateways, uploads, integrations, database, storage, CI/CD and third parties. Out of scope: physical office security, employee devices beyond lost-device response, and the future client portal, which is modelled separately before build.

## 3. Methodology

STRIDE per element and boundary, informed by OWASP Top 10, API Security Top 10, LLM Top 10 and MITRE ATT&CK web/cloud patterns. Each threat records likelihood (L), impact (I) and residual risk after mitigation. Spoofing, Tampering, Repudiation, Information disclosure, Denial of service and Elevation of privilege are considered for every boundary; a threat is listed where it is credible, not to fill a grid.

## 4. Assets

| ID | Asset | Classification |
| --- | --- | --- |
| A1 | Enquiry personal data and uploaded documents | Confidential / personal |
| A2 | AI conversations and session identifiers | Personal / internal |
| A3 | Admin credentials, MFA secrets, sessions, API keys | Restricted |
| A4 | Published content and brand assets | Public / internal drafts |
| A5 | AI prompts, knowledge base, evaluation data | Internal |
| A6 | Database and object backups | Confidential |
| A7 | Source code and CI/CD credentials | Confidential |
| A8 | Visitor trust and company reputation | Business critical |
| A9 | Availability of the public site | Business critical |

## 5. Trust boundaries and data flow

Boundaries: (TB1) internet → Cloudflare; (TB2) Cloudflare → AWS origin; (TB3) public web → CMS admin; (TB4) web → Postgres, Redis, S3; (TB5) web/worker → AI, voice, communication providers; (TB6) browser → third-party analytics; (TB7) GitHub → AWS; (TB8) staff device → admin; (TB9) future portal → shared services.

```mermaid
flowchart LR
    V[Visitor browser] -->|TB1| CF[Cloudflare edge]
    CF -->|TB2| WEB[Next.js web]
    STAFF[Staff device] -->|TB8| ADMIN[CMS admin]
    WEB -->|TB3| ADMIN
    WEB -->|TB4| DB[(Postgres)]
    WEB -->|TB4| S3[(S3)]
    WORK[Worker] -->|TB5| AI[AI / voice providers]
    WORK -->|TB5| COMMS[Email / WhatsApp]
    WEB -->|TB5| AI
    WEB -->|TB6| PL[Plausible]
    GH[GitHub Actions] -->|TB7| AWS[AWS account]
```

## 6. Likelihood and impact

| Level | Likelihood | Impact |
| --- | --- | --- |
| High | Known automated attacks or likely mistake | Breach, outage, legal exposure |
| Medium | Requires skill or specific conditions | Limited exposure or degraded service |
| Low | Insider or rare combination | Minor, contained |

Residual risk is accepted by the owner (`[OWNER INPUT REQUIRED]`); no residual High risk ships without explicit review.

## 7. Threats by container

| ID | Container | Threat and scenario (STRIDE) | L / I | Mitigation | Residual | Req |
| --- | --- | --- | --- | --- | --- | --- |
| TM-EDGE-01 | Edge | Volumetric or bot flood overwhelms origin (D) | H / M | Cloudflare DDoS, WAF, rate limits, origin shielding | Low | SEC-030 |
| TM-EDGE-02 | Edge | Cache poisoning or host-header confusion (S/T) | M / M | Strict host validation, one canonical origin, TLS | Low | SEC-024 |
| TM-EDGE-03 | Edge | Admin surface reachable from the internet (I/E) | M / H | MFA, WAF rules, rate limit, optional IP allowlist | Medium | SEC-012 |
| TM-WEB-01 | Web | XSS through CMS rich text or search snippet (T/E) | M / H | Sanitise on render, allowlist, escaping, CSP, tests | Low | SEC-009, SEC-011 |
| TM-WEB-02 | Web | CSRF against a form or action (S) | M / M | SameSite cookies, origin checks, CSRF tokens | Low | SEC-010 |
| TM-WEB-03 | Web | Personal data leaks into URL, cache or logs (I) | M / H | No PII in URLs, `no-store`, redaction | Low | SEC-021 |
| TM-WEB-04 | Web | Expensive AI or search requests exhaust capacity (D) | H / M | Rate limits, budgets, queueing, WAF | Medium | SEC-030 |
| TM-ADM-01 | Admin | Credential stuffing or phishing of staff (S) | H / H | MFA, throttling, breached-password screening | Low | SEC-001, SEC-003 |
| TM-ADM-02 | Admin | Editor reads or publishes beyond role (E) | M / H | Server-side RBAC, resource checks, audit | Low | SEC-005 |
| TM-ADM-03 | Admin | Content or role change goes unlogged (R) | M / M | Append-only audit log | Low | SEC-020 |
| TM-ADM-04 | Admin | Arbitrary script injected through a CMS field (T) | M / H | No raw script fields, sanitisation, review | Low | SEC-009 |
| TM-API-01 | API | Missing object-level authorisation (E) | M / H | Service-layer checks, tests per role | Low | SEC-005 |
| TM-API-02 | API | Mass assignment or unvalidated input (T) | H / M | Strict Zod schemas, allowlists | Low | SEC-008 |
| TM-API-03 | API | Endpoint enumeration and abuse (D) | H / M | Rate limits, idempotency, Turnstile | Medium | SEC-030 |
| TM-API-04 | API | Forged webhook event (S) | M / H | Signature, timestamp window, dedupe | Low | SEC-026 |
| TM-AI-01 | AI | Direct prompt injection overrides policy (T) | H / H | Instruction hierarchy, output policy, evaluation | Medium | SEC-017 |
| TM-AI-02 | AI | Indirect injection via RAG content or upload (T) | M / H | Retrieved text treated as data, provenance, tool gating | Medium | SEC-017 |
| TM-AI-03 | AI | PII sent to a model provider beyond need (I) | M / H | Minimisation, consent notice, provider terms, redaction | Medium | SEC-018 |
| TM-AI-04 | AI | Agent invokes a tool beyond its task (E) | M / H | Allowlisted tools, least privilege, argument validation | Low | SEC-019 |
| TM-AI-05 | AI | Secrets or system prompt leaked in output (I) | M / M | No secrets in prompts, canaries, output filter | Medium | SEC-021 |
| TM-VOICE-01 | Voice | Audio retained without consent (I) | M / H | Explicit consent, short retention, no default recording | Low | SEC-018 |
| TM-VOICE-02 | Voice | Session hijack or injected audio commands (S/T) | L / M | Short-lived tokens, origin checks, same tool gating | Medium | SEC-019 |
| TM-UP-01 | Uploads | Malware or polyglot file uploaded (T) | H / H | Private quarantine, magic bytes, AV before use | Low | SEC-014 |
| TM-UP-02 | Uploads | Visitor document publicly readable (I) | M / H | Private bucket, signed URLs, no public prefix | Low | SEC-015 |
| TM-UP-03 | Uploads | Storage exhaustion or decompression bomb (D) | M / M | Quotas, size and pixel limits, timeouts | Low | SEC-030 |
| TM-INT-01 | Integrations | Forged email/SMS callback (S) | M / M | HMAC signature, timestamp, dedupe | Low | SEC-026 |
| TM-INT-02 | Integrations | Enquiry content sent to the wrong recipient (I) | M / H | Template review, stored recipient, tests | Low | SEC-018 |
| TM-INT-03 | Integrations | Provider outage delays acknowledgements (D) | M / M | Retries, DLQ, alert, alternate provider | Low | SEC-031 |
| TM-DB-01 | Database | Credential leak or over-broad role (I/E) | M / H | Secrets Manager, least privilege, private TLS | Low | SEC-007 |
| TM-DB-02 | Database | SQL injection (T) | M / H | Parameterised queries, ORM, no dynamic SQL | Low | SEC-008 |
| TM-DB-03 | Database | Admin alters audit records (R) | L / H | Append-only grants, separate role, offsite ship | Low | SEC-020 |
| TM-STO-01 | Storage | Bucket made public by mistake (I) | M / H | Block Public Access, IaC review, alarms | Low | SEC-015 |
| TM-STO-02 | Storage | Malicious 3D asset or shader (T) | M / M | Format and size validation, no user shaders | Low | SEC-014 |
| TM-CI-01 | CI/CD | Malicious npm package (T) | H / H | Lockfile, provenance, review, Dependabot, allowlist | Medium | SEC-016 |
| TM-CI-02 | CI/CD | Over-privileged token or action (E) | M / H | Least-privilege permissions, SHA-pinned actions, OIDC | Low | SEC-016 |
| TM-CI-03 | CI/CD | Secret leaked in logs or repository (I) | M / H | Secret scanning, masking, no long-lived keys | Low | SEC-007 |
| TM-TP-01 | Third party | AI provider retains or trains on data (I) | M / H | Provider terms, zero-retention options, DPAs, minimise | Medium | SEC-018 |
| TM-TP-02 | Third party | Subprocessor change goes unnoticed (R) | L / M | Provider notices, subprocessor register | Medium | SEC-018 |

## 8. Assumptions and limitations

The model assumes Cloudflare and AWS managed controls work as documented, that no production data exists yet, and that the AI provider set may change. It does not deeply cover the future client portal or insider collusion, which require owner-level controls.

## 9. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Model drifts from implementation | False assurance | Re-run at each major change and before pen test |
| Likelihood estimates are subjective | Wrong prioritisation | Calibrate after incidents and findings |
| AI threats evolve quickly | Missed attack class | Quarterly AI red-team review |
| Residual Medium risks accepted silently | Unmanaged exposure | Explicit owner sign-off in the decision register |

## 10. Acceptance criteria

- [ ] Every container in the system architecture appears in the model.
- [ ] Each threat has a mitigation and a related requirement.
- [ ] Residual risks are accepted or escalated by the owner.
- [ ] The model is updated before a new trust boundary is added.
- [ ] Pen-test findings map back to threat IDs.

## Related documentation

- [Security strategy](security-strategy.md)
- [Security requirements](security-requirements.md)
- [AI security](ai-security.md)
- [Access control](access-control.md)
- [Incident response](incident-response.md)
- [Data classification](data-classification.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
