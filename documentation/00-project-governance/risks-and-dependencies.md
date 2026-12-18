# Risks and Dependencies

**Status:** Proposed (living register)
**Last updated:** 2026-12-18

---

## 1. Purpose

To identify what could prevent BEYO.ND from delivering a premium, trustworthy,
accessible website, and to define mitigation and ownership. Scores are
qualitative until the owner sets risk appetite.

Probability: L / M / H. Impact: L / M / H. Exposure = combination.

## 2. Risk register

| ID | Risk | Prob. | Impact | Exposure | Mitigation | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| R-01 | Official logo/brand assets arrive late, blocking identity and colour work | H | H | Critical | Provisional palette clearly labelled; brand work modular; owner escalation | Owner |
| R-02 | Verified company facts are unavailable, delaying launch pages | H | H | Critical | Pages gated on owner checklist; placeholders forbidden in public release | Owner |
| R-03 | 3D experiences fail performance budgets on mobile | M | H | High | Adaptive quality, LOD, compressed assets, HTML fallbacks, Phase 2 spikes | 3D lead |
| R-04 | Character voice quality in Sinhala is inadequate | H | M | High | Evaluation-first; English voice + Sinhala text fallback; no provider lock-in | AI/character lead |
| R-05 | AI outputs fabricate company facts or overstate certainty | M | H | High | Retrieval grounding, refusals, evaluation suite, human review, disclaimers | AI lead |
| R-06 | Privacy/legal notices cannot be finalised without counsel | M | H | High | Owner to appoint reviewer; draft plain-language notices; launch gate | Privacy lead |
| R-07 | Accessibility regressions in immersive experiences | M | H | High | DOM equivalents, automated + manual tests, release gate | Design/QA |
| R-08 | Scope creep adds features to Phase 1 | H | M | High | Scope levels, owner approval, roadmap gates | Project lead |
| R-09 | Bilingual content drifts (English ahead of Sinhala) | H | M | High | CMS equivalence tracking, translation workflow, publication gate | Content lead |
| R-10 | Cloud/vendor costs exceed expectations at scale | M | M | Medium | Budgets, cost controls, serverless-to-container evaluation | Technical lead |
| R-11 | Vendor lock-in (AI, voice, CMS) | M | M | Medium | Adapter interfaces, open formats, exit plans | Architect |
| R-12 | Security vulnerability in uploads, admin or AI tools | M | H | High | Threat model, secure SDLC, pen testing, least privilege | Security lead |
| R-13 | Dependency supply-chain compromise | M | H | High | Lockfiles, provenance, scanning, minimal dependencies | Engineering |
| R-14 | Documentation drifts from implementation | M | M | Medium | ADRs, review process, traceability, update on change | Project lead |
| R-15 | Key-person dependency | M | M | Medium | Documentation, code review, no single owner of critical knowledge | Owner |
| R-16 | SEO dilution from thin or duplicated bilingual pages | M | M | Medium | Canonical + hreflang, content quality, translation not MT-only | SEO lead |
| R-17 | Legal claims about company capabilities overstated | L | H | High | Claims checklist, owner approval, no invented metrics | Owner |
| R-18 | Poor low-bandwidth experience in regional markets | M | M | Medium | Performance budgets, adaptive media, CDN | Engineering |
| R-19 | AI provider policy or pricing changes | M | M | Medium | Provider abstraction, cost caps, evaluation | Architect |
| R-20 | Unclear ownership of domain and cloud accounts | M | H | High | Owner confirms registrar/accounts; recovery contacts documented | Owner |

## 3. Dependencies

| ID | Dependency | Provides | Owner | Needed by |
| --- | --- | --- | --- | --- |
| D-01 | Official logo and brand assets | Identity, palette, typography decisions | Owner | Brand finalisation / Phase 1 |
| D-02 | Verified company facts and legal details | About, Contact, Privacy, Terms | Owner | Phase 1 content freeze |
| D-03 | Domain registration and DNS access | Deployment, email | Owner | Phase 1 staging/production |
| D-04 | Cloud accounts and billing | Infrastructure | Owner | Phase 1 staging |
| D-05 | Sinhala translator + reviewer | Bilingual launch | Owner | Phase 1 content freeze |
| D-06 | Legal/privacy counsel | Notices, terms, consent model | Owner | Phase 1 launch gate |
| D-07 | Speech provider trials | Character voice design | Technical lead | Phase 3 |
| D-08 | 3D artist / asset pipeline | 3D universe | Owner/design | Phase 2 |
| D-09 | Photography / project media or explicit absence | Portfolio and about pages | Owner | Phase 1/5 |
| D-10 | AI provider accounts and budget | AI laboratory | Owner | Phase 4 |

## 4. Risk process

1. Risks are reviewed at each phase gate and when a new ADR is accepted.
2. New risks get the next ID; closed risks stay recorded with resolution.
3. Security and privacy risks require a named reviewer before release.
4. Risk status: Open · Mitigating · Accepted · Closed.

## 5. Current top risks

The three highest-exposure items are owner-dependent: brand assets, company
facts and privacy/legal review. Architecture can proceed in parallel, but the
initial public release cannot launch without them.

## Related documents

- [Assumptions](assumptions.md)
- [Open questions](open-questions.md)
- [Decision register](decision-register.md)
- [Master roadmap](../25-roadmap-and-delivery/master-roadmap.md)
