# ADR-008: Authentication

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, security reviewer, owner
**Related:** [Authentication](../authentication.md), [Access control](../../16-security-and-privacy/access-control.md)

---

## Context

Two identity domains exist:

1. **Administrative/staff access** to the CMS and operational tools today.
2. **Client portal access** in the future (documented, not built now).

Both need MFA, least privilege, auditability and privacy-respecting identity.

## Decision

- **CMS/admin:** Payload's native authentication with password hashing
  (scrypt/argon2 per framework), TOTP MFA for privileged roles, session
  hardening, IP/device anomaly logging, and RBAC.
- **Future portal:** **Auth.js (NextAuth) v5** with the Postgres adapter,
  passkeys (WebAuthn via SimpleWebAuthn) as the preferred factor, TOTP fallback,
  optional email magic links, and OIDC for enterprise SSO later.
- **Public visitors:** no account required. AI conversations use anonymous,
  short-lived session identifiers; no login.
- SMS OTP is a last-resort fallback (SIM-swap risk).

## Alternatives considered

| Option | Assessment |
| --- | --- |
| Clerk | Excellent DX and MFA, but vendor dependency, cost and data processing |
| Auth0/Okta | Enterprise SSO, higher cost and complexity |
| Supabase Auth | Attractive if Supabase hosting is chosen; couples infrastructure |
| Custom JWT | Unjustified security risk |
| Magic links only | Convenient but weak alone for privileged access |

## Consequences

**Positive:** owned identity data, no per-MAU fee, MFA-capable, portable.
**Negative:** we own security hardening; passkey UX needs design.
Mitigation: follow OWASP ASVS, security review, rate limiting, lockouts, audit logs.

## Cost, scaling, security, maintenance

- No identity vendor fee; email delivery cost for magic links.
- Scales with Postgres.
- Security: short sessions, rotation, CSRF protection, secure cookies, MFA
  enforcement, re-authentication for sensitive actions.
- Maintenance: track Auth.js releases; test WebAuthn across devices.

## Validation

Security review of the admin login and a portal prototype (future) with
passkey + TOTP before any client data is accessible.

## Related documents

- [Access control](../../16-security-and-privacy/access-control.md)
- [RBAC](../../12-cms-and-administration/rbac.md)
- [Future portal architecture](../../23-client-portal-future/architecture.md)
