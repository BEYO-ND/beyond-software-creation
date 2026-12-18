# Open Questions

**Status:** Pending
**Last updated:** 2026-12-18

---

## 1. Purpose

Every question that blocks or shapes the work is tracked here with an owner and
a status. Questions are never silently answered by assumption.

## 2. Owner inputs required (blocking design or launch)

| ID | Question | Why it matters | Owner | Status |
| --- | --- | --- | --- | --- |
| Q-01 | Official BEYO.ND logo files (SVG, PNG, monochrome variants) | Colour system and identity derive from it | Owner | `[OWNER INPUT REQUIRED]` |
| Q-02 | Verified company facts: legal name, registration, founding date, offices, team, leadership | About/contact/legal pages | Owner | `[OWNER INPUT REQUIRED]` |
| Q-03 | Official contact channels (email, phone, address, WhatsApp) | Contact and enquiries | Owner | `[OWNER INPUT REQUIRED]` |
| Q-04 | Domain registrar and DNS access for `beyond.lk` | Deployment | Owner / technical lead | `[OWNER INPUT REQUIRED]` |
| Q-05 | Is the domain live today, and what hosts it? | Migration and DNS plan | Technical lead | `[OWNER INPUT REQUIRED]` |
| Q-06 | Legal entity and jurisdiction for terms/privacy | Legal pages | Owner + counsel | `[OWNER INPUT REQUIRED]` |
| Q-07 | Target launch window and budget | Roadmap sequencing | Owner | `[OWNER INPUT REQUIRED]` |
| Q-08 | Which customer/project references may ever be published? | Portfolio credibility | Owner | `[OWNER INPUT REQUIRED]` |
| Q-09 | Preferred CRM system (existing or new)? | Integration architecture | Owner | `[OWNER INPUT REQUIRED]` |
| Q-10 | Existing brand fonts or typography preferences? | Design system | Owner | `[OWNER INPUT REQUIRED]` |
| Q-11 | Which social profiles are official? | SEO/structured data | Owner | `[OWNER INPUT REQUIRED]` |
| Q-12 | Who reviews Sinhala content and who provides legal review? | Quality and compliance | Owner | `[OWNER INPUT REQUIRED]` |
| Q-13 | Cloud account ownership (AWS/Cloudflare) and billing owner? | Infrastructure | Owner | `[OWNER INPUT REQUIRED]` |
| Q-14 | Is there an existing logo usage document? | Brand consistency | Owner | `[OWNER INPUT REQUIRED]` |
| Q-15 | Preferred AI model providers or data-residency limits? | AI architecture | Owner + privacy | `[OWNER INPUT REQUIRED]` |

## 3. Technical decisions pending owner/lead approval

| ID | Question | Recommendation | Status |
| --- | --- | --- | --- |
| Q-20 | Approve Next.js + TypeScript frontend? | Yes (ADR-001) | Pending |
| Q-21 | Approve Payload CMS vs Sanity vs Strapi? | Payload (ADR-004) | Pending |
| Q-22 | Approve AWS + Cloudflare hosting? | Yes (ADR-006) | Pending |
| Q-23 | Approve Plausible for analytics? | Yes (ADR-009) | Pending |
| Q-24 | Approve the character name "ORIN"? | Working name only; trademark clearance needed | Pending |
| Q-25 | Choose speech providers for English and Sinhala? | Evaluation required | Research Required |

## 4. Product questions

- Which products exist today versus are concepts? `[OWNER INPUT REQUIRED]`
- Which research items may be published? `[OWNER INPUT REQUIRED]`
- Is there an existing client portal or CRM to integrate with? `[OWNER INPUT REQUIRED]`
- Should the initial release include the Character entry point if performance
  allows, or defer entirely to Phase 3? (Recommendation: defer unless gates
  pass.)
- What pricing, if any, should be shown for services? (None until supplied.)

## 5. Research questions

- Which speech providers offer acceptable Sinhala STT/TTS quality?
- What is the real WebGL2/WebGPU device distribution of target audiences?
- Which 3D interaction patterns remain accessible and performant on mobile?
- Which CMS best supports bilingual editorial workflows with granular RBAC?
- Which AI evaluation methods reliably detect fabricated company facts?

## 6. Resolution rules

A question closes only when the answer is recorded here with date and source,
and the affected documents are updated. Owner questions are aggregated in the
[completion report](../DOCUMENTATION_COMPLETION_REPORT.md).

## Related documents

- [Decision register](decision-register.md)
- [Assumptions](assumptions.md)
- [Stakeholders](stakeholders.md)
