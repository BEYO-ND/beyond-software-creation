# Integration Testing

**Status:** Proposed
**Owner:** QA lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, QA leads
**Last updated:** 2026-12-18
**Related requirements:** REQ-QA-001, REQ-ARC-004, REQ-CMS-001, REQ-CMS-003, REQ-AI-002, REQ-CRM-001

## Purpose

This document defines the integration-test level: how service/API
behaviour, database queries, CMS content fetch, AI tool calls and contract
boundaries are tested, with test data and environments.

## Scope

Covers L3 integration tests: service-level tests that run against a real or
contract-test database, CMS content fetching, AI tool call boundaries and
API contract tests. It does not cover browser journeys (see [e2e-testing.md](e2e-testing.md)
in this directory) or pure unit logic (see [unit-testing.md](unit-testing.md)).

## 1. Environments

| Environment | Purpose | Data |
| --- | --- | --- |
| Local | Integration tests | Seeded synthetic database |
| Staging | Integration tests with contract doubles for externals | Synthetic/anonymised |
| Production-like | Read-only integration validation | Synthetic only (never real visitor data) |

Externals (LLM providers, STT/TTS, email, WhatsApp) are replaced with
contract doubles or recorded fixtures; no test may call a live third party.

## 2. Test areas

| Area | Tests |
| --- | --- |
| Enquiry flow | Multi-step submission, validation, reference number assignment, status transitions, upload URL issuance, acknowledgement outbox (see [contact system](../13-enquiry-and-crm/contact-system.md) and [enquiry workflows](../13-enquiry-and-crm/enquiry-workflows.md)) |
| CMS content fetch | Content retrieval per locale, fallback when a locale is missing, publish/revision behaviour (see [administration architecture](../12-cms-and-administration/administration-architecture.md)) |
| AI tool calls | Tool arguments validated, tool permissions enforced, read-only site knowledge only, output policy applied (see [AI architecture](../10-ai-ecosystem/ai-architecture.md)) |
| Database queries | Repositories for enquiries, content, users, audit logs; query correctness and idempotency |
| Contract tests | API request/response schemas between web app, services and worker |

## 3. Contract testing

- Contract tests use a schema (OpenAPI-style) shared by consumer and provider
  definitions.
- Breaking changes fail CI; contract tests must be updated in the same
  change.
- Webhook and outbox contracts are tested with recorded fixtures and
  idempotency keys.

## 4. Test data

- Seed synthetic data per test; no production or real visitor data in test
  environments.
- Each test declares its own fixtures; shared seeds are versioned and
  documented.
- Uploads use fake files with controlled type/size; see the upload rules in
  [contact system](../13-enquiry-and-crm/contact-system.md).

## 5. Flakiness prevention

1. Tests must not depend on wall-clock, randomness or unordered external
   responses; inject clocks and random generators.
2. Timeouts and retries are configured explicitly; integration tests fail
   rather than hang.
3. A flaky test is triaged: fix it, or mark it as a known issue with a
   documented reason and re-run allowance.
4. Services under test are started from the same code as production.

## Risks

- Contract drift between services without contract tests.
- Test data leakage into shared environments.
- Flaky external doubles causing false failures.

## Acceptance criteria

- [ ] Integration tests cover enquiry flow, CMS content fetch, AI tool
      calls and database queries.
- [ ] Contract tests exist for API and webhook boundaries.
- [ ] Test data is synthetic and isolated per environment.
- [ ] Flaky tests are fixed or explicitly quarantined with reason.

## Related documentation

- [Master requirements](../MASTER_REQUIREMENTS.md)
- [QA strategy](qa-strategy.md)
- [Unit testing](unit-testing.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
- [Contact system](../13-enquiry-and-crm/contact-system.md)
- [Enquiry workflows](../13-enquiry-and-crm/enquiry-workflows.md)
- [AI architecture](../10-ai-ecosystem/ai-architecture.md)
- [Database architecture](../15-technical-architecture/database-architecture.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
