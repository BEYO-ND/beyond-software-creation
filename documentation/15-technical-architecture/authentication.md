# Authentication

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, security reviewers, CMS administrators, future portal team
**Last updated:** 2026-12-18
**Related requirements:** REQ-SEC-002, REQ-CMS-004, REQ-PRV-001

---

## 1. Purpose

Defines how people and machines prove identity to BEYO.ND systems: CMS and operational staff today, future client-portal users, API consumers, and anonymous visitors interacting with AI features. It implements [ADR-008](architecture-decision-records/ADR-008-authentication.md) and feeds [Access Control](../16-security-and-privacy/access-control.md).

## 2. Scope

Covers factors, sessions, password policy, recovery, lockout, CSRF, future OIDC, audit and threats. It does not cover role permissions or AI consent. No implementation exists; parameters are proposed defaults subject to security review.

## 3. Identity domains

| Domain | Users | Mechanism | Status |
| --- | --- | --- | --- |
| Admin / staff | BEYO.ND team | Payload native auth, MFA, RBAC | Launch |
| Public visitor | Anyone | No account; anonymous short-lived AI session | Launch |
| Client portal | Clients | Auth.js v5, passkeys, TOTP, Postgres adapter | Future |
| API consumer | Partners / systems | Scoped API keys or OAuth client credentials | Future |
| CI/CD | Machines | GitHub OIDC to AWS, no static keys | Launch |

These domains never share session cookies. A portal session cannot access the
admin, and an admin session is not a client identity.

## 4. Factors and MFA

- **Passkeys (WebAuthn)** are preferred for the future portal and SHOULD be offered to admins when supported.
- **TOTP** is required for privileged admin roles at launch; **recovery codes** (single use, hashed) are issued on enrolment.
- **Email magic links** never suffice alone for privileged access; **SMS OTP** is a last resort requiring an owner-approved exception.
- MFA is mandatory for roles that can publish, manage users, view enquiries or change settings.

## 5. Password policy

- Minimum 12 characters; maximum at least 64 to support passphrases.
- No forced composition rules; screen against a breached-password list instead.
- Hashing is delegated to the framework (Payload/Auth.js) with its current
  recommended algorithm (scrypt/argon2); never custom cryptography.
- Passwords are never logged, emailed or placed in URLs.
- Rotation is not forced periodically; it is forced on suspected compromise.
- Password managers are encouraged; paste is enabled.

## 6. Session management

| Property | Admin (proposed) | Future portal (proposed) |
| --- | --- | --- |
| Transport | HttpOnly, Secure, SameSite=Lax cookie | Same |
| Session store | Server-side (Payload/Postgres) | Postgres via Auth.js adapter |
| Idle timeout | 30 minutes for privileged roles | 24 hours |
| Absolute timeout | 8 hours | 7 days (reduced for sensitive views) |
| Rotation | On login and privilege change | On login and privilege change |
| Re-authentication | Required for user, role, secret and export actions | Required for profile and document changes |
| Concurrent sessions | Limited, visible and revocable | Listed and revocable |

Session identifiers are high-entropy and rotated after successful authentication. Cookies use the `__Host-` prefix where possible. Logout invalidates the server-side session, not only the cookie. Sessions are invalidated on password change, MFA reset or role change.

## 7. Account lifecycle

- Accounts are created by an administrator with explicit role assignment; no public admin sign-up.
- Joiner process: identity verified, role approved, MFA enrolled before first privileged use.
- Leaver process: disable account within one business day (immediately on security grounds), revoke sessions and API keys, review content ownership.
- Quarterly access reviews confirm that every admin account is still needed.
- Dormant accounts are disabled after 90 days without login.

## 8. Recovery

Password reset uses a single-use, high-entropy token delivered by email, valid for 30 minutes, invalidated by use or password change. MFA reset cannot be self-service: it requires identity verification, administrator approval, notification to the account owner and an audit entry. Recovery never reveals whether an account exists. Lost-device recovery follows the same approval path with a cool-off period.

## 9. Lockout and throttling

- Progressive delay and a temporary lock after repeated failures (proposed: five attempts, 15-minute lock), per account and per IP.
- Turnstile may be shown after repeated failures; lockout messages never disclose whether the account exists.
- Alerts fire on distributed failure patterns, new-country logins and impossible-travel signals.

## 10. CSRF and browser protections

Server actions verify the request origin. State-changing route handlers require a same-site cookie plus an origin check, or an explicit CSRF token for cookie-authenticated forms. `GET` never mutates state. Cookies are `SameSite=Lax` or `Strict` where flows allow, `HttpOnly` and `Secure`. Sensitive responses set `Cache-Control: no-store`.

## 11. Future OIDC and SSO

Enterprise clients may require SSO. The plan is standard OIDC with PKCE, strict issuer/audience validation, state and nonce checks, and just-in-time role mapping from approved claims. SAML is out of scope until a client contract requires it. No custom JWT scheme will be built.

## 12. API and machine authentication

API keys are random, hashed at rest, scoped, expiring and revocable; only the prefix is shown after creation. CI/CD uses GitHub OIDC federation to AWS roles with short-lived credentials. Service-to-service calls stay inside the private network with signed job context. Static long-lived AWS access keys are prohibited.

## 13. Audit events

Authentication events are append-only and retained per
[Data Retention](../16-security-and-privacy/data-retention.md): login success
and failure, MFA challenge, MFA reset, password change, session revocation,
role change, account disable, API key creation/revocation, break-glass use.
Records include actor, IP hash, user agent, timestamp and outcome; never the
credential itself.

## 14. Threat considerations

| Threat | Mitigation |
| --- | --- |
| Credential stuffing | Breached-password screening, throttling, MFA, Turnstile |
| Phishing | Passkeys where possible, short sessions, re-auth for sensitive actions |
| Session fixation | Rotation on login, server-side invalidation |
| Session theft | HttpOnly/Secure cookies, short idle timeout, anomaly alerts |
| SIM swap | SMS not used for privileged recovery |
| Malicious insider | Least privilege, separation of duties, audit trail, break-glass review |
| Account enumeration | Uniform responses and timings |
| MFA fatigue | Number matching for push (if ever used), rate limits, no repeated prompts |

## 15. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| MFA not yet supported by every CMS surface | Weak privileged access | Compensating network controls, vendor support tracking, upgrade path |
| Small team shares admin roles | Excess privilege | Custom roles, quarterly review, break-glass discipline |
| Passkey UX adds friction | Users disable it | Progressive enrolment, clear recovery path |
| Email is the recovery root | Account takeover via email | Strong email account security, admin approval for MFA reset |
| Future portal inherits admin mistakes | Cross-domain exposure | Separate identity domain and cookie scope from day one |

## 16. Acceptance criteria

- [ ] All privileged admin roles require MFA.
- [ ] Session timeouts, rotation and revocation are enforced and tested.
- [ ] Password reset and MFA reset flows are documented with audit entries.
- [ ] CSRF protections are verified for every state-changing surface.
- [ ] No shared admin accounts exist.
- [ ] Future portal uses a separate identity domain from the admin.
- [ ] Authentication event logging contains no credentials.

## Related documentation

- [ADR-008: Authentication](architecture-decision-records/ADR-008-authentication.md)
- [Architecture overview](architecture-overview.md)
- [API architecture](api-architecture.md)
- [Access control](../16-security-and-privacy/access-control.md)
- [Security requirements](../16-security-and-privacy/security-requirements.md)
- [Threat model](../16-security-and-privacy/threat-model.md)
