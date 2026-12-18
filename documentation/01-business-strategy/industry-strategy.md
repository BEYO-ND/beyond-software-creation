# Industry Strategy

**Status:** Proposed · industry priorities `[OWNER INPUT REQUIRED]`
**Owner:** Owner (BEYOND Software Creation) · content lead `[OWNER INPUT REQUIRED]`
**Audience:** content, marketing, design, SEO, CMS implementers
**Last updated:** 2026-12-18
**Related requirements:** REQ-BUS-005, REQ-IA-001, REQ-CMS-002, REQ-SEO-004

---

## 1. Purpose

Defines how BEYO.ND presents industry understanding without inventing clients or
case studies, how the industry hub model stays extensible through the CMS, and
what "good" industry content means.

## 2. Scope

Covers the industry hub concept, the twelve named industries plus future
additions, per-industry problem framing, the CMS workflow for adding an industry
and content-quality rules. Named client work is out of scope until the owner
approves references.

## 3. Principles

1. **Understanding, not claimed experience.** An industry page demonstrates how
   BEYO.ND thinks about a sector's problems; it never implies a client.
2. **Problems before services.** Start with the business tension, then connect
   capabilities.
3. **One model, many industries.** Every industry uses the same hub template, so
   quality does not depend on bespoke code.
4. **Open and bilingual by design.** Hospitality is an example, not the limit;
   every hub exists in English and Sinhala with equivalent intent.
5. **Caution in regulated sectors.** No legal, medical or financial advice.

## 4. Industry hub model

Each industry hub contains, in priority order:

| Priority | Block | Purpose | Required |
| --- | --- | --- | --- |
| P0 | Plain-language framing | What is changing in this industry | Yes |
| P0 | Problem patterns | 3–6 complex problems worth solving | Yes |
| P1 | Capability map | Which Engineering Divisions apply and why | Yes |
| P1 | Solution patterns | Architecture-level approaches, not products | Yes |
| P1 | Relevant products / research | Links only when genuinely relevant | Optional |
| P2 | Regulatory and operational context | Constraints to respect, with sources | Optional |
| P2 | Discovery questions + enquiry CTA | Prepares the buyer; industry pre-filled | Yes |

Hub URL pattern is owned by the IA specification
(see [`../04-information-architecture/page-inventory.md`](../04-information-architecture/page-inventory.md)).
`[DECISION PENDING: slug conventions per locale]`

## 5. Per-industry problem framing

The table below frames problems for discussion. It does **not** claim prior work,
clients or results in any industry.

| Industry | Complex problems worth framing | Relevant capability areas | Content caution |
| --- | --- | --- | --- |
| Hospitality & tourism | Fragmented guest data, manual bookings, seasonal staffing, multilingual guests, property operations | Software engineering, automation, data intelligence, AI, cloud | The example industry in the brief – still no implied client |
| Healthcare | Appointment and records workflows, consent, interoperability, operational visibility, safe automation | Enterprise software, security, data intelligence, AI with strict review | No medical advice; privacy is paramount |
| Manufacturing | Production visibility, machine data, maintenance planning, quality tracking, supply coordination | Automation, data intelligence, cloud, cybersecurity, emerging tech | No invented factory results |
| Logistics & supply chain | Route and fleet visibility, exception handling, partner integration, document friction | Software, automation, data, AI, cloud | Avoid made-up savings percentages |
| Retail & e-commerce | Channel integration, inventory accuracy, customer insight, fraud, POS and back-office links | Software, data intelligence, AI, security | No invented conversion figures |
| Finance | Workflow automation, risk controls, reporting, integration with core systems, data governance | Enterprise software, security, data, AI with human review | Not financial advice; compliance not claimed |
| Professional services | Client and matter management, knowledge reuse, billing integration, proposal automation | Software, data, AI, cloud | Do not imply specific firms |
| Education & research | Learning systems, research data, administration, multilingual access, accessibility | Software, data, AI, cloud | Student privacy and accessibility emphasised |
| Agriculture & agritech | Field data, traceability, advisory, logistics, low-connectivity access | Data intelligence, automation, AI, cloud, emerging tech | No claims of farmer outcomes |
| Construction & real estate | Project coordination, document control, procurement, site reporting, asset operations | Software, data, automation, cloud | Safety-critical framing treated carefully |
| Industrial operations | Monitoring, maintenance, safety, control integration, operational intelligence | Automation, data, cybersecurity, emerging tech | OT/IT security boundaries stated |
| Technology-intensive sectors | Platform engineering, AI adoption, architecture, scaling, security | All divisions | Avoid generic "tech" content |

Additional sectors (for example government, non-profit, media, energy,
telecommunications) are added using the same model when the owner prioritises
them. `[OWNER INPUT REQUIRED: industry priority order]`

Capability areas map to the Engineering Divisions: software engineering →
Enterprise Platforms and Digital Products; automation and AI → Intelligence &
Automation; cloud → Cloud & Infrastructure; data intelligence → Data & Connected
Systems; integration → Integration Engineering; security → Cybersecurity &
Secure Engineering; emerging technology → Research & Emerging Technology. See
[Engineering Divisions](../04-information-architecture/engineering-divisions.md).

## 6. Adding an industry via the CMS

The workflow must not require a code change.

1. Create an `Industry` entry: name, slug, summary, hero copy, SEO metadata,
   locale variants, status (`Draft` → `Review` → `Published`).
2. Add problem patterns (ordered, each with a title, plain description,
   optional capability links).
3. Link Engineering Divisions and optional products/research by reference,
   not by copy-pasting titles.
4. Add optional regulatory notes with a source and a "not advice" label, plus
   discovery questions and an enquiry routing key.
5. Editorial review: English, then Sinhala translation with native review.
6. Run accessibility and SEO checks in the preview; publish. The hub appears
   in navigation only if marked `Featured`; renames keep redirects and broken
   references are blocked.

## 7. Industry content quality rules

| Rule | Good | Bad |
| --- | --- | --- |
| No implied clients | "Teams in this sector often face…" | "We helped a leading hotel group…" |
| Evidence discipline | Cite sources for external statistics | "70% of hotels fail at digital" |
| Capability honesty | "We can design an integration architecture…" | "We guarantee 30% savings" |
| Regulatory care | "Consider consent requirements; seek local counsel" | "This is fully compliant" |
| Specificity | Named workflows and constraints | Empty "digital transformation" copy |

## 8. Risks and open questions

- An industry page without real projects may feel thin; problem framing and
  solution patterns must carry the quality.
- Regulated industries create legal risk if copy gives advice.
- Industry taxonomies differ between Sri Lanka and international contexts; the
  CMS should support synonyms for SEO.
- Twelve industries plus future additions multiply translation work.
- The owner must confirm which industries are priorities and may be named.

## 9. Acceptance criteria

- [ ] Every listed industry has a hub page in both locales.
- [ ] Adding an industry requires CMS content only, verified by a dry run.
- [ ] No industry page implies a client, result or certification.
- [ ] Capability links resolve to Engineering Division pages.
- [ ] Enquiry routing captures the industry without exposing personal data.

## Related documentation

- [Company positioning](company-positioning.md)
- [Target audiences](target-audiences.md)
- [Value proposition](value-proposition.md)
- [Project overview](../PROJECT_OVERVIEW.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Decision register](../00-project-governance/decision-register.md)
