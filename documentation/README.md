# BEYO.ND – N-DIMENSIONAL · Documentation

**Project:** Public website for BEYOND Software Creation
**Domain:** `https://beyond.lk`
**Documentation status:** Foundation complete; implementation not started
**Last updated:** 2026-12-18

---

## What this directory is

This directory is the authoritative documentation foundation for the BEYO.ND public
website: an immersive, multilingual, 3D engineering universe for
**BEYOND Software Creation**, operating under the brand identity
**BEYO.ND – N-DIMENSIONAL**.

It is written so that an experienced engineering team, or another capable AI
development agent, can implement the website without re-discovering the intent
behind it.

This is **documentation only**. No website code, infrastructure, 3D assets,
character assets or AI agents are implemented in this repository yet.

## What it is not

- It is not a marketing brochure.
- It is not a technology wish-list: every significant technology choice is
  evaluated and recorded in an Architecture Decision Record.
- It is not a source of invented company facts. Anything not confirmed by the
  owner is labelled `[OWNER INPUT REQUIRED]`, `[DECISION PENDING]` or
  `[RESEARCH REQUIRED]`.

## Repository state at documentation time

| Item | Finding |
| --- | --- |
| Repository | Empty git repository (no commits), project root `beyond-software-creation/` |
| Existing website code | None |
| Official BEYO.ND logo | **Not available in the workspace** → `[OWNER INPUT REQUIRED]` |
| Brand colour values | **Not verified** → palette is provisional until the official logo is supplied |
| Company facts (offices, staff, founding date, contact details) | **Not supplied** → `[OWNER INPUT REQUIRED]` |
| Technology stack | Not previously selected; evaluated in this documentation |

The official logo must be supplied by the owner. It must never be redrawn,
approximated or replaced. See
[`02-brand-identity/brand-asset-inventory.md`](02-brand-identity/brand-asset-inventory.md).

## How to navigate

1. Read [`PROJECT_OVERVIEW.md`](PROJECT_OVERVIEW.md) for the vision in one pass.
2. Read [`MASTER_REQUIREMENTS.md`](MASTER_REQUIREMENTS.md) for the requirement
   baseline and requirement IDs.
3. Use [`DOCUMENTATION_INDEX.md`](DOCUMENTATION_INDEX.md) to reach any document
   by topic.
4. Before implementing, read the architecture set in
   [`15-technical-architecture/`](15-technical-architecture/) and the decisions in
   [`15-technical-architecture/architecture-decision-records/`](15-technical-architecture/architecture-decision-records/).
5. Before designing screens, read
   [`04-information-architecture/`](04-information-architecture/),
   [`05-user-experience/`](05-user-experience/) and
   [`06-design-system/`](06-design-system/).

## Documentation conventions

Every document follows the conventions in
[`26-glossary-and-references/documentation-conventions.md`](26-glossary-and-references/documentation-conventions.md).
The most important ones:

- **Status labels:** `Confirmed`, `Proposed`, `Assumption`, `Pending`,
  `Owner Input Required`, `Research Required`.
- **Fact discipline:** no customer, employee, partner, award, certification,
  testimonial or business result may be stated unless the owner has approved it
  in writing.
- **Terminology:** capitalised product terms are defined in the
  [glossary](26-glossary-and-references/glossary.md) and used consistently.
- **Cross-references:** relative Markdown links; the link audit is described in
  the [completion report](DOCUMENTATION_COMPLETION_REPORT.md).

## Document ownership

| Role | Responsibility |
| --- | --- |
| Owner (BEYOND Software Creation) | Business facts, brand assets, legal details, final approvals |
| Technical lead | Architecture, security, delivery decisions |
| Content lead | English and Sinhala editorial quality |
| Design lead | Brand expression, 3D art direction, accessibility of the visual system |

Owner roles themselves are `[OWNER INPUT REQUIRED]` until named.

## Related documents

- [Project overview](PROJECT_OVERVIEW.md)
- [Master requirements](MASTER_REQUIREMENTS.md)
- [Documentation index](DOCUMENTATION_INDEX.md)
- [Completion report](DOCUMENTATION_COMPLETION_REPORT.md)
