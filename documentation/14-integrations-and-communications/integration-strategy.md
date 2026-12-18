# Integration Strategy

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** architects, engineers, security, operations, procurement
**Last updated:** 2026-12-18
**Related requirements:** REQ-INT-001, REQ-INT-004, REQ-ARC-004, REQ-INF-005, REQ-SEC-003

---

## 1. Purpose

Sets the principles and lifecycle for every external integration BEYO.ND uses:
how adapters are designed, how vendors are assessed and replaced, how secrets
and sandboxes are handled, and how integrations are observed and retired.
It keeps the website independent of any single provider.

## 2. Scope

Applies to email, WhatsApp, SMS, scheduling, CRM, captcha, storage, analytics,
error tracking, AI and voice providers at the level of their integration
contract. Provider-specific transport details are in
[API integration architecture](api-integration-architecture.md); events are in
[webhook specifications](webhook-specifications.md).

## 3. Principles

1. **Adapter interfaces.** Business code calls a BEYO.ND interface; a vendor SDK lives only inside its adapter.
2. **Idempotency.** Every side effect has an idempotency key; retries are safe.
3. **Outbox.** Events are written in the same transaction as the business change and delivered asynchronously.
4. **Observability.** Each integration emits structured logs, metrics, traces and failure alerts.
5. **Graceful degradation.** A provider outage never takes down the public site; features degrade with a clear message.
6. **Least privilege.** Credentials are scoped to the one function that needs them.
7. **Replaceable by default.** A documented exit path exists before a provider is adopted.
8. **Sandbox first.** No integration is developed against production accounts or real visitor data.

## 4. Integration inventory

| Capability | Direction | Provider class | Interface | Criticality | Fallback |
| --- | --- | --- | --- | --- | --- |
| Transactional email | Outbound | SES (architecture direction) | `EmailProvider` | High | Retry queue, secondary provider optional |
| Email events | Inbound | SES/SNS notifications | Webhook | Medium | Reconciliation poll |
| WhatsApp Business | Out/in | Meta Cloud API | `WhatsAppProvider` | Medium | Email / SMS with consent |
| SMS | Outbound | SMS adapter | `SmsProvider` | Medium | Email |
| Scheduling | In/out | Cal.com or Calendly adapter | `SchedulingAdapter` | Medium | Contact form |
| CRM | Outbound | HubSpot / Zoho / Pipedrive / custom | `CrmAdapter` | Medium | Null adapter |
| Captcha | Outbound verify | Cloudflare Turnstile | `CaptchaVerifier` | High | Rate limit + honeypot, human route |
| Object storage | In/out | S3-compatible | `ObjectStore` | High | Clear error, retry |
| Analytics | Outbound | Plausible | `AnalyticsSink` | Low | No-op |
| Error tracking | Outbound | Sentry | Observability | Low | Logs |
| AI providers | Outbound | Multiple | `AiGateway` | Feature-level | Static fallback |
| Voice providers | Outbound | Multiple | `VoiceSession` | Feature-level | Text alternatives |

No provider is final except where the architecture direction already fixes it
(SES for email, Meta Cloud API for WhatsApp, Turnstile for captcha, S3 for
storage). Vendor choices are evaluated in
[provider evaluation](provider-evaluation.md).

## 5. Build versus buy

| Capability | Recommendation | Reason |
| --- | --- | --- |
| Enquiry storage and workflow | Build | Core differentiation, small surface |
| Email delivery | Buy | Deliverability is hard; commodity |
| WhatsApp | Buy (Meta API) | No alternative to the network |
| SMS | Buy | Regulated telecom access |
| Scheduling | Buy + adapter | Calendar complexity, time zones |
| CRM | Buy or custom | Depends on owner's existing system |
| Payments | Not in scope | Excluded from the public site |
| AI orchestration | Build thin, use providers | Control of prompts, guardrails, evals |
| Error tracking, analytics | Buy | Commodity, privacy-reviewed |

## 6. Vendor risk

Each vendor is assessed on: data residency, subprocessors, DPA and retention,
security certifications (verified, never assumed), availability history,
pricing model, exit and export, Sinhala/Unicode support, and API stability.
High-risk vendors (personal data, visitor uploads, AI processing) require a
privacy and security review before adoption. Vendor reviews are recorded with a
date and reviewer. `[RESEARCH REQUIRED: current vendor terms and data locations]`

## 7. Secrets management

- Secrets live in AWS Secrets Manager (or the approved equivalent), injected at runtime.
- No secrets in source, client bundles, logs or screenshots.
- Per-environment credentials: local, preview, staging, production.
- Rotation schedule and owner per secret: `[OWNER INPUT REQUIRED: rotation policy]`.
- Webhook signing secrets are separate per provider and per environment.
- Leaked secret procedure: revoke, rotate, audit usage, document.

## 8. Testing and sandboxes

| Level | Practice |
| --- | --- |
| Unit | Adapter mapping with recorded fixtures |
| Contract | Shared interface test suite run against every adapter |
| Sandbox | Provider test accounts, test numbers, test email addresses |
| Webhook | Fake signer and replay corpus; never production payloads |
| Failure | Timeout, 429, 500 and malformed payload simulations |
| E2E | Staging with synthetic data only |

Production data is never copied to lower environments; if a realistic case is
needed, it is synthesised.

## 9. Observability

Per integration: request count, latency (p50/p95), error rate by taxonomy,
retry count, circuit state, queue depth, webhook verification failures and
outbox lag. Alerts fire on sustained error rate or lag; every alert links to the
runbook for that provider.

## 10. Deprecation and exit

1. Mark the integration deprecated internally with an end date.
2. Confirm data export and deletion from the vendor.
3. Build or enable the replacement adapter; run both in shadow if risky.
4. Migrate configuration and templates.
5. Revoke credentials, remove SDK, delete vendor data.
6. Record the decision and update affected documents.

A provider that cannot export data in an open format fails the exit test and is
not adopted for high-risk data.

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Vendor lock-in | Cost and migration pain | Adapters, open formats, export tests |
| Provider outage | Delayed communications | Outbox, retries, fallbacks, alerts |
| Credential leak | Major breach | Secrets manager, least privilege, rotation |
| Unreviewed subprocessors | Privacy breach | DPA review, subprocessor list |
| Hidden pricing changes | Budget shock | Usage alerts, monthly review |
| Sandbox/production confusion | Accidental messages | Separate credentials, visible environment labels |

## 12. Acceptance criteria

- [ ] Every integration in the inventory has an interface and a fallback.
- [ ] Every adapter passes the shared contract test suite.
- [ ] No business module imports a vendor SDK.
- [ ] Secrets are absent from the repository and client bundles.
- [ ] Each vendor has a documented risk review and exit route.
- [ ] Alerts and runbooks exist for high-criticality integrations.

## Related documentation

- [API integration architecture](api-integration-architecture.md)
- [Webhook specifications](webhook-specifications.md)
- [Communication architecture](communication-architecture.md)
- [Provider evaluation](provider-evaluation.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
