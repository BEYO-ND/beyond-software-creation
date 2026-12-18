# ADR-009: Analytics

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, privacy reviewer, owner
**Related:** [Analytics strategy](../../20-analytics/analytics-strategy.md), [Privacy controls](../../20-analytics/privacy-controls.md)

---

## Context

The business needs to understand anonymous traffic, journeys, funnels, interest and AI effectiveness without building personal profiles or creating a cookie-consent burden.

## Decision

Use **Plausible Analytics** (cloud or self-hosted) with:

- No cookies, no cross-site tracking, no personal identifiers.
- First-party proxying of the script through our domain.
- Custom event names for meaningful actions (no personal data in event properties).
- Server-side conversion events stored in our own Postgres for enquiry funnels.
- Consent-gated surveys for qualitative feedback.
- PostHog session replay **not** used.

## Alternatives considered

| Option | Assessment |
| --- | --- |
| Google Analytics 4 | Powerful but privacy-heavy, consent-dependent, complex |
| Matomo (self-hosted) | Capable, heavier ops, cookie configuration |
| Umami | Good open-source lightweight alternative |
| PostHog | Strong product analytics; replay raises consent/privacy issues |
| Fathom | Similar privacy-first model; less flexible events |

## Consequences

**Positive:** simple, privacy-friendly, aggregate reporting, low cost, no consent banner for essential anonymous analytics (still disclosed in privacy notice).
**Negative:** less granular than GA/PostHog; no user-level funnels. Mitigation: server-side funnel events for commercial flows.

## Cost, scaling, security, maintenance

- Low cost; self-hosting adds ops.
- Security: script proxied first-party, no sensitive query data.
- Maintenance: minimal.
- Lock-in: low; event taxonomy is ours and can move to another tool.

## Validation

Verify event taxonomy against Plausible capabilities; test consent behaviour and proxy setup before launch.

## Related documents

- [Event taxonomy](../../20-analytics/event-taxonomy.md)
- [Conversion measurement](../../20-analytics/conversion-measurement.md)
- [Privacy controls](../../20-analytics/privacy-controls.md)
