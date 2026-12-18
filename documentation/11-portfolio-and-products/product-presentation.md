# Product Presentation

**Status:** Proposed
**Owner:** Product manager `[OWNER INPUT REQUIRED]`
**Audience:** content, product, design, engineering, SEO, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-PRT-002, REQ-PRT-003, REQ-BUS-006, REQ-SEO-005

---

## 1. Purpose

Defines how BEYO.ND products and experiences are presented. A visitor must be
able to tell within one screen whether something is an idea, a prototype or a
released product, what it actually does, and what it does not do. Concepts are
never dressed as shipped products.

## 2. Scope

Covers the Product detail template (TPL-003) and product cards in both locales.
Client projects are covered by [project presentation](project-presentation.md);
the commercial product catalogue is owner-supplied `[OWNER INPUT REQUIRED: product catalogue]`.
Pricing, checkout and accounts are outside this documentation set.

## 3. Detail template

| # | Section | Required | Notes |
| --- | --- | --- | --- |
| 1 | Breadcrumb, name, lifecycle badge | Yes | Badge plus one-sentence status explanation |
| 2 | One-line value statement | Yes | Who it helps and with what |
| 3 | Status and availability block | Yes | What exists today, what does not |
| 4 | Problem and concept | Yes | Why it exists |
| 5 | Capabilities | Yes | Each with a "does" statement |
| 6 | What it does not do | Yes | Limits, exclusions, unsupported cases |
| 7 | Who it is for / not for | Yes | Prevents mis-selling |
| 8 | Technical architecture | Optional | Generic, non-sensitive overview |
| 9 | Demonstration | Optional | Labelled, described, with fallback |
| 10 | Documentation links | Optional | Public docs only, each checked |
| 11 | Pricing and availability | Conditional | Only owner-supplied facts |
| 12 | Roadmap | Optional | Directional, no dates without approval |
| 13 | Related research and products | Optional | Published entries only |
| 14 | Register interest / discuss | Yes | Consent, non-AI alternative |

## 4. Value and capabilities

- The value statement names a beneficiary and an outcome, not a buzzword.
- Capabilities are written as verifiable verbs: "captures enquiries", not
  "revolutionises engagement".
- Each capability has a status qualifier: available, in prototype, planned or
  conceptual.
- Claims of speed, accuracy or scale require an owner-approved measurement;
  otherwise the page says "designed for" rather than "delivers".
- Capability lists never imply a customer, deployment or revenue.

## 5. Technical architecture

Architecture is presented at the level of components and data flow: interface,
application services, data stores, integrations and hosting. Diagrams are
generic, labelled and described in text. Secrets, internal hostnames, security
configurations and vendor contract details are never shown. A short
"Technology principles" list is preferred to an exhaustive stack dump.

## 6. Demonstration

Demos follow [demonstration strategy](demonstration-strategy.md): synthetic data
only, visible lifecycle label, text description, captions or transcript,
keyboard access, performance budget and a static fallback. A demo of a Concept
is labelled "Concept demonstration – illustrative only" and must not simulate
availability, payments or account creation.

## 7. Status and availability

| Lifecycle | Allowed presentation | Forbidden presentation |
| --- | --- | --- |
| Concept | "Concept", problem, intended capability | Trial button, pricing, "buy", availability dates |
| Research | "Research", questions and findings | Product schema, purchase intent |
| Prototype | "Prototype", demo, known limits | Production SLA, customer claims |
| In Development | Scope, status, interest registration | "Coming soon" dates without owner approval |
| Released | Availability statement, support, docs, pricing if supplied | Invented adoption or ratings |

Only a Released product may use `Product` structured data, and only without
offers or ratings unless the owner supplies them.

## 8. Documentation links

Link only to documentation that exists, is public and matches the current status.
Link text names the document ("Installation guide"), not "click here". Broken or
outdated documentation links are treated as a publication defect. Internal
documentation is never linked from the public site.

## 9. Pricing

Pricing appears only when the owner supplies it. Until then the page shows
"Pricing not published" with an interest route, never a placeholder number, a
struck-through fake price or a currency guess. Licensing, trial terms and refund
policy are owner facts and require the same approval.

## 10. Concept labelling

A Concept page carries the badge, the standard disclaimer, a muted visual
treatment and no purchase-oriented call to action. It may describe the intended
value and invite feedback. It must not include a fake interface screenshot, an
invented release date or language such as "launching soon" without an owner
decision.

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Concept perceived as shipped | Reputation and expectations | Mandatory badge and disclaimer, no buy affordance |
| Invented pricing or availability | Commercial and legal harm | Owner-supplied facts only |
| Overstated capabilities | Trust loss | Capability status qualifiers and review |
| Demo mistaken for live system | Misleading evidence | Synthetic data label and watermark |

## 12. Acceptance criteria

- [ ] Every product page shows a lifecycle status and an availability statement.
- [ ] Concepts have no purchase affordance and carry the concept disclaimer.
- [ ] Pricing appears only when supplied and approved by the owner.
- [ ] Architecture diagrams are generic and accessible.
- [ ] Demos are labelled, described and usable by keyboard.
- [ ] Documentation links resolve and are public.

## 13. Related documentation

- [Portfolio strategy](portfolio-strategy.md)
- [Portfolio content model](portfolio-content-model.md)
- [Project presentation](project-presentation.md)
- [Demonstration strategy](demonstration-strategy.md)
- [Products page specification](../04-information-architecture/page-specifications/products.md)
- [Content models](../12-cms-and-administration/content-models.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
