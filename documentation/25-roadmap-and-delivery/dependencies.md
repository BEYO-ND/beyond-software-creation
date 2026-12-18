# Dependencies

**Status:** Proposed
**Owner:** Project lead `[OWNER INPUT REQUIRED]`
**Last updated:** 2026-12-18
**Related requirements:** REQ-RM-001

---

## 1. Purpose

Maps what must exist before each phase or feature can proceed, distinguishes hard blockers from soft ordering, and identifies the owner-dependent critical path.

## 2. Dependency types

| Type | Meaning | Example |
| --- | --- | --- |
| Owner (hard) | Only the owner can supply | Logo, legal details |
| Owner (soft) | Can proceed with a documented placeholder | Brand photography |
| Technical | System or decision required | Design system before 3D UI |
| Content | Copy, translations, media | Sinhala review |
| External | Vendor, account, approval | Domain access, DPAs |
| Organisational | Named people or approvals | Security reviewer |

## 3. Phase dependencies

| Phase | Depends on | Hard? | Notes |
| --- | --- | --- | --- |
| 0 Foundation | Owner brief | Done | Documentation phase |
| 1 Core site | Logo (hard for final brand), company facts (hard for launch pages), domain/DNS, cloud accounts, Sinhala reviewer, legal review | Mostly hard | Can build with provisional tokens; cannot launch without facts/legal |
| 2 3D | Phase 1 design system, 3D asset production, performance device lab | Hard | Art assets are owner/commissioned |
| 3 Character | Phase 2 runtime, speech provider trials, ORIN name clearance, privacy review | Hard | Voice can launch English-first |
| 4 AI | Phase 1 content and CMS, AI infra, DPAs, guardrails, evaluation data | Hard | Human review process required |
| 5 Portfolio | Owner project/product inventory, written permissions, demos | Hard | No item without permission |
| 6 CRM | Phase 1 enquiry system, owner CRM choice, communication providers | Soft/hard | Can run with manual pipeline |
| 7 Innovation | Everything above | Soft | Quarterly increments |

## 4. Feature dependency map

```mermaid
flowchart LR
  DS[Design system] --> P1[Phase 1 pages]
  CMS[CMS content] --> P1
  P1 --> D3[3D runtime]
  D3 --> CH[Character]
  P1 --> AI[AI agents]
  AI --> EST[Estimator]
  AI --> DISC[Discovery]
  D3 --> EXP[Experiences]
  CH --> EXP
  AI --> PORT[Portfolio demos]
  P1 --> CRM[CRM]
  CRM --> SCHED[Scheduling]
  AUTH[Portal auth] -.future.-> PORTAL[Portal]
```

## 5. Owner-dependent critical path

These block launch of specific capabilities:

1. **Official logo** → final palette → final component visuals → launch.
2. **Company facts and legal entity** → About, Contact, Privacy, Terms → launch.
3. **Domain and DNS access** → staging/production deployment.
4. **Cloud accounts/billing** → infrastructure.
5. **Sinhala translator + reviewer** → `/si/` launch.
6. **Privacy/legal review** → launch.
7. **Named security reviewer** → security gate.
8. **Portfolio permissions** → portfolio content (not required for Phase 1).
9. **Speech provider approval/budget** → Character voice (not Phase 1).
10. **CRM choice** → Phase 6 automation.

## 6. Technical dependency notes

- 3D scenes depend on the design tokens and UI chrome.
- AI features depend on grounded, approved content and the CMS pipeline.
- Voice depends on the AI gateway and the Character rig.
- Uploads depend on private storage and file scanning.
- Search depends on content indexing and Sinhala tokenisation testing.
- Scheduling depends on a provider adapter.
- Analytics depends on the event taxonomy and consent design.

## 7. Dependency management

- Each dependency has an owner and status in the project tracker.
- Hard blockers are escalated early; they are not absorbed silently.
- A soft dependency may be bypassed with a documented placeholder that cannot ship as a fabricated fact.
- Dependabot/Renovate handles software dependencies; this document handles project dependencies.

## 8. Status

| Dependency | Status |
| --- | --- |
| Owner brief | Available |
| Logo | `[OWNER INPUT REQUIRED]` |
| Company facts | `[OWNER INPUT REQUIRED]` |
| Domain/DNS access | `[OWNER INPUT REQUIRED]` |
| Cloud accounts | `[OWNER INPUT REQUIRED]` |
| Sinhala reviewer | `[OWNER INPUT REQUIRED]` |
| Legal reviewer | `[OWNER INPUT REQUIRED]` |
| Security reviewer | `[OWNER INPUT REQUIRED]` |
| 3D assets | `[OWNER INPUT REQUIRED]` |
| Speech provider budget | `[OWNER INPUT REQUIRED]` |

## 9. Acceptance criteria

- [ ] Every hard dependency has an owner and status.
- [ ] Blockers are reflected in the roadmap.
- [ ] No phase gate passes with an unresolved hard dependency.

## Related documents

- [Master roadmap](master-roadmap.md)
- [Risks and dependencies](../00-project-governance/risks-and-dependencies.md)
- [Open questions](../00-project-governance/open-questions.md)
- [Release checklists](release-checklists.md)
