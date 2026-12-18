# ADR-012: Form Abuse Protection

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, security reviewer, privacy reviewer
**Related:** [Contact system](../../13-enquiry-and-crm/contact-system.md), [API security](../../16-security-and-privacy/security-requirements.md)

---

## Context

Public forms (contact, project enquiry, document upload, AI discovery, newsletter) attract spam, bots and abuse, while privacy-first principles argue against invasive fingerprinting.

## Decision

Layered, privacy-respecting protection:

1. **Cloudflare Turnstile** (invisible/managed challenge) on public forms.
2. **Server-side rate limiting** per IP and per session in Redis, with progressive delays.
3. **Honeypot fields** and **time-to-complete** heuristics.
4. **Strict validation and size limits** (Zod, MIME allowlist, magic-byte checks).
5. **Email verification** for high-risk actions where needed.
6. **WAF rules** at Cloudflare for volumetric attacks.
7. Never block legitimate users silently: show a human-readable reason and a non-AI contact path.

## Alternatives considered

| Option | Assessment |
| --- | --- |
| Google reCAPTCHA | Effective, but Google data processing and privacy concerns |
| hCaptcha | Privacy-leaning, still a third-party challenge |
| Turnstile only | Good, but defence in depth is better |
| No CAPTCHA + rate limit | User-friendly, weaker against distributed bots |
| Proof-of-work challenge | Privacy-friendly, adds friction and implementation effort |

## Consequences

**Positive:** low friction, privacy-conscious, layered.
**Negative:** dependency on Cloudflare; accessibility of challenges must be tested.
Mitigation: Turnstile provides accessible alternatives; a fallback rate-limited path exists.

## Cost, scaling, security, maintenance

- Turnstile is free; Cloudflare plan cost varies.
- Scales at the edge.
- Security: server verifies tokens; never trust client-only checks.
- Maintenance: review challenge configuration quarterly.

## Validation

Test with screen readers, keyboard-only users, and a bot simulation; measure false positives during staging.

## Related documents

- [Contact system](../../13-enquiry-and-crm/contact-system.md)
- [Security requirements](../../16-security-and-privacy/security-requirements.md)
- [Accessibility standards](../../19-performance-and-accessibility/accessibility-standards.md)
