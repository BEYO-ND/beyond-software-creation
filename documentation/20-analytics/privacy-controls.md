# Privacy controls

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** privacy reviewers, engineers, content leads
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRV-001, REQ-PRV-002, REQ-PRV-003

## 1. Purpose

This document defines the privacy controls for analytics: cookieless design,
no cross-site tracking, no fingerprinting, data retention, consent for
surveys and the data protection terms with the analytics provider.

## 2. Scope

Covers analytics and survey measurement for the public website. Enquiry,
consultation and document data are governed by the
[data classification](../16-security-and-privacy/data-classification.md)
and [data retention](../16-security-and-privacy/data-retention.md) policies.

## 3. Cookieless design

- The analytics provider (Plausible direction per
  [ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md))
  sets no cookies.
- The analytics script is proxied first-party through our domain.
- No consent banner is planned for cookieless anonymous analytics; the
  privacy notice discloses analytics instead. This position is re-validated
  with counsel and must change if any non-essential cookie or identifier is
  introduced.

## 4. No cross-site tracking and no fingerprinting

- No cross-site tracking: analytics does not read or write identifiers on
  other sites.
- No fingerprinting: no canvas, WebGL, font, screen, timezone or
  user-agent-derived persistent identifiers are used to identify a
  visitor across page loads.

## 5. Data retention of analytics

- Analytics data is retained only for the minimum period needed for the
  reporting purposes; aggregate retention is short and documented in
  [data retention](../16-security-and-privacy/data-retention.md).
- Deletions on request remove analytics records where applicable.

## 6. Consent for surveys

- Surveys are consent-gated: no survey is loaded or answered without
  explicit, granular consent.
- Consent is revocable; survey responses may be withdrawn.

## 7. Data protection terms

- A data processing agreement (DPA) with the analytics provider is
  required before any data is processed; legal review is required.
- No personal data is sent to the analytics provider.

## 8. Opt-out

Because the design is cookieless, no opt-out toggle is possible for
essential anonymous analytics; the privacy notice explains the choice.
Any future change to a cookie-based provider requires a new decision
recorded in the decision register.

## 9. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-ANALYTICS-01 | Provider adds tracking | Tool configuration review and cookieless policy check |
| R-ANALYTICS-02 | Survey loaded without consent | Consent gate enforced before load |

## 10. Acceptance criteria

- [ ] Analytics sets no cookies and performs no cross-site tracking.
- [ ] No fingerprinting is used.
- [ ] Surveys are consent-gated.
- [ ] A DPA with the analytics provider is required.

## 11. Related documentation

- [Analytics strategy](analytics-strategy.md)
- [Event taxonomy](event-taxonomy.md)
- [Conversion measurement](conversion-measurement.md)
- [Reporting dashboard](reporting-dashboard.md)
- [ADR-009](../15-technical-architecture/architecture-decision-records/ADR-009-analytics.md)
- [Privacy policy requirements](../16-security-and-privacy/privacy-policy-requirements.md)
