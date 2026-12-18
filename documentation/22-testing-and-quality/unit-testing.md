# Unit Testing

**Status:** Proposed
**Owner:** QA lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, QA leads
**Last updated:** 2026-12-18
**Related requirements:** REQ-QA-001, REQ-ARC-004, REQ-CMS-003, REQ-AI-002, REQ-CHR-002

## Purpose

This document defines the unit-test level: what is unit tested, which tools
are used, the required patterns, mocking boundaries and coverage thresholds.

## Scope

Covers only L1 unit tests: modules, utils, validation, state machines and
presentation logic that has no I/O. It does not cover service integration
(see [integration-testing.md](integration-testing.md) in this directory) or browser journeys (see
[e2e-testing.md](e2e-testing.md)).

## 1. Tools

- **Vitest** as the test runner and module loader; TypeScript native.
- **React Testing Library (RTL)** for component-level unit tests with jsdom.
- Coverage via `vitest --coverage` (provider to be proposed; no tool is
  chosen yet).

## 2. What to unit test

| Area | Examples |
| --- | --- |
| Modules | Each module exposes a small public interface (`index.ts`); test the interface, not internals |
| Validation | Zod schemas for enquiry, contact, AI tool arguments; reference number generation; file type/size rules |
| State machines | Animation state machine states and transitions (see [Animation specification](../08-digital-character/animation-specification.md)); enquiry state model (see [enquiry workflows](../13-enquiry-and-crm/enquiry-workflows.md)) |
| Utils | Idempotency key generation, formatting helpers, date/number formatting for locales |
| Character/voice control logic | Consent state, start/pause/mute/disable transitions (see [privacy and controls](../08-digital-character/privacy-and-controls.md)) |
| AI guardrails | Prompt guardrails, tool permission checks, refusal logic (see [AI architecture](../10-ai-ecosystem/ai-architecture.md)) |

## 3. Patterns

1. Test the public interface; never import private internals.
2. One behaviour per test; descriptive names (`enquiryReferenceIsUnique`).
3. Arrange, act, assert; no assertions on mock call order unless order matters.
4. Use real implementations for pure logic (validation, state machines);
   mock only at boundaries defined in the architecture.
5. Deterministic: no reliance on wall-clock, randomness or network in unit
   tests; inject dates and random generators.
6. Cover error paths, not only happy paths.

## 4. Mocking boundaries

- Mock at boundaries, not everywhere: modules depend on interfaces (for
  example `EnquiryService`, `AiGateway`, provider adapters). See
  [system architecture](../15-technical-architecture/system-architecture.md).
- Do not mock a module that is under test; test its real behaviour with a
  stubbed dependency.
- Never mock database or provider code; use contract tests for that.

## 5. Coverage thresholds

- Critical modules: at least **80% line and branch coverage**, proposed
  threshold, pending owner confirmation.
- Critical modules include: `modules/enquiry`, `modules/ai` guardrails,
  `modules/character`, validation utils and the i18n message helpers.

## 6. Anti-patterns

- Testing implementation details.
- Snapshot-only tests without behavioural assertions.
- Mocking `fetch`/`axios` globally in unit tests.
- Flaky unit tests (real timers, real network).
- Reaching into private fields.

## Risks

- High coverage can encourage testing trivial code; the threshold must apply
  to critical modules only.
- Choosing Vitest vs Jest is pending; the decision must follow the
  documentation conventions (no technology changes without an ADR).

## Acceptance criteria

- [ ] Unit tests exist for validation, state machines, utils and module
      public interfaces.
- [ ] Mocking is confined to architecture-defined boundaries.
- [ ] Coverage threshold for critical modules is recorded (proposed ≥ 80%).
- [ ] Anti-patterns are listed above and checked in review.

## Related documentation

- [Master requirements](../MASTER_REQUIREMENTS.md)
- [QA strategy](qa-strategy.md)
- [Integration testing](integration-testing.md)
- [System architecture](../15-technical-architecture/system-architecture.md)
- [Documentation conventions](../26-glossary-and-references/documentation-conventions.md)
