# Access Control

**Status:** Proposed
**Owner:** Technical lead / security reviewer `[OWNER INPUT REQUIRED]`
**Audience:** CMS administrators, engineers, security reviewers, future portal team
**Last updated:** 2026-12-18
**Related requirements:** REQ-CMS-003, REQ-CMS-004, REQ-SEC-002

---

## 1. Purpose

Defines the authorisation model for BEYO.ND: roles, attributes, permissions, MFA and session policy, privileged access, reviews, offboarding, service accounts and audit. It complements authentication (who you are) with what you may do.

## 2. Scope

Applies to CMS admin, operational tooling, APIs, AI tools and cloud access today, and to the future client portal. It does not cover visitor access, which is anonymous and unauthenticated.

## 3. Model

**RBAC as the backbone, ABAC for context.** A user holds one or more roles; each role grants permissions on resources. Attribute checks then refine: content status (draft/published), locale, ownership, data classification, and request context (MFA completed, re-authentication freshness). Deny wins; there is no implicit allow.

```
request → authenticate → load roles → check permission(resource, action)
        → check attributes (ownership, status, classification)
        → allow | deny (audited)
```

Authorisation is enforced in the service layer for every resource access, never only in the UI or middleware.

## 4. Roles

| Role | Intended holder | Summary |
| --- | --- | --- |
| `owner` | Company owner | Full administrative control; break-glass oversight |
| `administrator` | Technical lead / ops | Users, settings, integrations; no silent content publish |
| `content-editor` | Content team | Create and edit drafts in assigned collections/locales |
| `content-publisher` | Lead editor | Review and publish, schedule, manage redirects |
| `enquiry-manager` | Sales / delivery lead | Read and process enquiries, export with logging |
| `analytics-viewer` | Marketing | Aggregate analytics only; no personal data |
| `ai-operator` | AI lead | Manage prompts/agents, view redacted traces |
| `developer` | Engineers | Deploy and debug; production data access is exceptional |
| `auditor` | External or internal reviewer | Read-only audit logs and configuration |

Future portal roles: `client-admin` (manage own organisation users) and `client-viewer` (read own documents and projects). They are isolated from staff roles.

## 5. Permission matrix (excerpt)

| Resource / action | owner | admin | publisher | editor | enquiry-mgr | analytics | ai-ops |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Content read (draft) | ✓ | ✓ | ✓ | assigned | – | – | – |
| Content publish | ✓ | ✓ | ✓ | – | – | – | – |
| Users & roles | ✓ | ✓ | – | – | – | – | – |
| Enquiry read | ✓ | – | – | – | ✓ | – | – |
| Enquiry export | ✓ | – | – | – | ✓ (logged) | – | – |
| Analytics aggregate | ✓ | ✓ | – | – | – | ✓ | – |
| AI prompts & agents | ✓ | – | – | – | – | – | ✓ |
| Settings / integrations | ✓ | ✓ | – | – | – | – | – |
| Audit log read | ✓ | ✓ | – | – | – | – | – |

The full matrix lives with the RBAC configuration and is exported into the CMS documentation. Custom roles are supported by combining permissions, not by editing code.

## 6. MFA and session policy

- MFA is mandatory for every staff role with any admin access; passkey preferred, TOTP accepted.
- Privileged roles (`owner`, `administrator`) re-authenticate for user, role, key and export actions.
- Session idle 30 minutes, absolute 8 hours, server-side invalidation, rotation on privilege change.
- Concurrent sessions are limited and visible; a user can revoke others.
- Device and country anomalies generate alerts, not automatic blocks (false positives are real for a distributed team).

## 7. Least privilege in practice

- Start with the smallest role; request expansion with a reason.
- Production access is exceptional: no standing database or AWS console access for developers; use scoped roles, time-bound elevation and logging.
- Separation of duties: the person who writes content does not alone approve and publish high-risk pages; the person who requests access does not alone approve it.
- AI tools inherit the invoking user's or session's scope and never an administrator's.

## 8. Break-glass

A sealed emergency account exists for owner use when normal access fails. It uses a hardware key or offline credential stored securely, triggers immediate alerts, is time-limited, and requires a written review within five business days. Every use is logged in `break_glass_log` and rotated afterwards. `[OWNER INPUT REQUIRED: who holds the credential and where]`.

## 9. Access reviews

Quarterly: every admin account, role, API key and service account is reviewed by the role owner and confirmed or removed. Reviews record reviewer, date and outcome. Dormant accounts (90 days) are disabled. Findings feed the risk register.

## 10. Offboarding

Within one business day of leaving (immediately for cause): disable account, revoke sessions and API keys, rotate shared secrets the person knew, transfer content ownership, remove from cloud roles and repositories. A checklist is signed and stored. Returned devices are wiped.

## 11. Admin network protections

Admin routes are separated from the public layout, excluded from indexing, protected by MFA and rate limits, and monitored by WAF rules. An IP allowlist is optional (`[OWNER INPUT REQUIRED: team network reality]`) but recommended for high-risk administration where it does not block legitimate work. Cloudflare Access could front `/admin` in future.

## 12. Service accounts and machine identity

| Account | Credential | Scope | Rotation |
| --- | --- | --- | --- |
| Web ECS task role | IAM role | S3 prefixes, Secrets Manager, SES | Managed by AWS |
| Worker ECS task role | IAM role | Queue, S3 uploads, SES, WhatsApp | Managed |
| CI deploy role | GitHub OIDC → AWS role | ECR push, ECS deploy, Terraform state | No static key |
| Terraform role | OIDC, environment-protected | IaC apply | No static key |
| External integrations | API key / OAuth | Minimal per provider | 90 days or provider policy |

No shared human accounts, no static AWS keys, no credentials in the repository.

## 13. Secrets

Secrets live in AWS Secrets Manager (runtime) and GitHub environment secrets (CI only where unavoidable). They are never printed, never in prompts, and rotated on suspicion or schedule. Local development uses a documented `.env.example` without real values.

## 14. Audit

Logged events: login success/failure, MFA events, session revocation, role and permission change, user creation/disablement, content publish, enquiry export, AI prompt change, API key lifecycle, break-glass, access review completion. Logs are append-only, access-controlled, and retained per [Data Retention](data-retention.md).

## 15. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Few people, broad roles | Excess privilege | Custom roles, reviews, separation where possible |
| Local CMS accounts bypass central IdP | Orphan accounts | Quarterly reconciliation, offboarding checklist |
| Break-glass misuse | Silent takeover | Sealed credential, alerts, five-day review |
| Standing cloud access | Large blast radius | OIDC, scoped roles, time-bound elevation |
| Future portal reuses admin roles | Cross-domain exposure | Separate identity and role namespace |

## 16. Acceptance criteria

- [ ] Role definitions and the full permission matrix are documented.
- [ ] MFA is enforced for all admin users.
- [ ] Authorisation tests exist for every role and resource.
- [ ] Break-glass procedure is sealed, alerted and reviewed.
- [ ] Quarterly access review is scheduled and recorded.
- [ ] Offboarding checklist is completed within one business day.
- [ ] No static cloud keys exist.

## Related documentation

- [Authentication](../15-technical-architecture/authentication.md)
- [ADR-008: Authentication](../15-technical-architecture/architecture-decision-records/ADR-008-authentication.md)
- [Security strategy](security-strategy.md)
- [Threat model](threat-model.md)
- [Security requirements](security-requirements.md)
- [Incident response](incident-response.md)
- [Data classification](data-classification.md)
- [Data retention](data-retention.md)
- [Decision register](../00-project-governance/decision-register.md)
