# Business Objectives

**Status:** Proposed · numeric targets `[OWNER INPUT REQUIRED]`
**Owner:** Owner (BEYOND Software Creation)
**Audience:** owner, leadership, marketing, analytics, product
**Last updated:** 2026-12-18
**Related requirements:** REQ-BUS-001 … REQ-BUS-006, REQ-ANL-002

---

## 1. Purpose

Translates positioning intent into measurable business goals: what the website is for commercially, how the funnel is structured and which KPI families matter. Targets are absent until the owner supplies them; the first release establishes baselines.

## 2. Scope

Covers business objectives, funnel stages, a north-star candidate and KPI families. It does not define analytics events in detail (see [`../20-analytics/analytics-strategy.md`](../20-analytics/analytics-strategy.md)) or delivery dates (see [`../25-roadmap-and-delivery/master-roadmap.md`](../25-roadmap-and-delivery/master-roadmap.md)).

## 3. Objective hierarchy

Vision → strategic goals → business objectives (BO-1 … BO-6) → website objectives → KPI families → analytics events → reports.

## 4. Commercial goals

| ID | Objective | Rationale | Primary metric family | Target |
| --- | --- | --- | --- | --- |
| BO-1 | Generate qualified enquiries | The site is the commercial front door | Qualified Enquiries / month | `[OWNER INPUT REQUIRED]` |
| BO-2 | Establish enterprise credibility | Buyers must trust BEYO.ND with serious systems | Branded search, direct return, consultation bookings | `[OWNER INPUT REQUIRED]` |
| BO-3 | Win Sri Lanka and international markets equally | Equal strategic importance is confirmed | Enquiry share by region | `[OWNER INPUT REQUIRED]` |
| BO-4 | Create a platform for products and research | The site must grow beyond a brochure | Product interest events, published content | `[OWNER INPUT REQUIRED]` |
| BO-5 | Improve qualification before human contact | Small team, complex enquiries | Enquiry completeness, time-to-first-response | Baseline then improve |
| BO-6 | Make bilingual reach real | Sinhala is a complete experience | Sinhala sessions and enquiry share | `[OWNER INPUT REQUIRED]` |

A target stays a placeholder until the owner approves a number. A metric without a target still defines what will be measured.

## 5. North-star candidate

Proposed: **Qualified Enquiries per month** – enquiries passing the definition below.

| Attribute | Definition |
| --- | --- |
| Type | Lagging commercial indicator |
| Definition | A non-spam Enquiry with a stated problem, reachable contact and plausible service fit |
| Disqualifiers | Spam, recruitment, vendor pitches to BEYO.ND, "idea only" requests marked as such |
| Why not pageviews | Popularity does not prove trust or fit |
| Why not enquiries alone | Volume without qualification rewards noise |
| Companion input metric | Qualified Conversations started (consultation bookings) |
| Status | Proposed `[DECISION PENDING: owner confirms north star]` |

## 6. Funnel stages

| Stage | Visitor question | Website evidence | Event family | Exit criterion |
| --- | --- | --- | --- | --- |
| Discover | "Who is this?" | Search, Insights, referrals | `page_view` | Lands on a relevant page |
| Understand | "What do they do?" | Home, Philosophy, Engineering | `capability_view` | Can restate one capability |
| Explore | "Is my area covered?" | Industries, Products, Projects | `industry_view`, `product_view` | Finds own industry or need |
| Evaluate | "Are they credible and deep?" | Division pages, R&D, Publications, About | `depth_engagement` | Opens a second depth page |
| Trust | "Will they handle this responsibly?" | Security, Privacy, Accessibility, Contact | `trust_page_view` | Reaches contact or enquiry |
| Act | "How do I start?" | Enquiry, Consultation, AI assessment | `enquiry_started`, `enquiry_submitted` | Enquiry or booking created |
| Follow-up | "What happens next?" | Acknowledgement, status page | server-side `enquiry_acknowledged` | Response within promised window |
| Return | "I'm back." | Saved context, `/si/` | `return_visit` | Repeat session |

## 7. KPI families

| Family | Example measures | Guardrail |
| --- | --- | --- |
| Reach | Organic sessions, branded search, referring domains | No purchased traffic in reports |
| Meaningful engagement | Capability views per session, depth pages per visitor | Not scroll depth alone |
| Industry and product interest | Hub views, product detail views | No carousel autoplay inflation |
| Lead quality | Qualified Enquiries, completeness, source mix | Never optimise raw volume |
| AI usefulness | Assessment completion, helpfulness, preliminary-label comprehension | Usage volume is not success |
| Bilingual parity | Sinhala coverage, Sinhala enquiry share, hreflang health | Translation quality gate |
| Service quality | Time-to-first-response, consultation show rate | Operations data, not vanity |
| Experience guardrails | Core Web Vitals, a11y defects, 3D fallback rate, errors | Regression blocks release |

Every family needs an owner-approved target: `[OWNER INPUT REQUIRED]`. Proposed direction is recorded in [`../00-project-governance/objectives-and-success-metrics.md`](../00-project-governance/objectives-and-success-metrics.md) and must stay consistent with this document.

## 8. Website objectives

| ID | Website objective | Traces to |
| --- | --- | --- |
| WO-1 | A visitor can explain what BEYO.ND does within two minutes | BO-2 |
| WO-2 | A business owner finds their industry and a relevant capability without technical knowledge | BO-1 |
| WO-3 | A technical evaluator finds architecture-level depth | BO-2 |
| WO-4 | A Sinhala visitor receives an equivalent experience | BO-6 |
| WO-5 | An enquiry is completable in one sitting, with a non-AI alternative | BO-5 |
| WO-6 | Every page offers a purposeful next step | BO-1 |
| WO-7 | The immersive layer never blocks content | Guardrail |

## 9. Measurement links

| Question | Source | Document |
| --- | --- | --- |
| Which pages lead to enquiries? | Plausible events + server-side records | [Conversion measurement](../20-analytics/conversion-measurement.md) |
| Which capabilities attract interest? | Capability view events | [Event taxonomy](../20-analytics/event-taxonomy.md) |
| Is the Sinhala experience used? | Locale-dimensioned events | [Language strategy](../17-internationalization/language-strategy.md) |
| Are AI experiences useful? | In-product feedback + evaluation logs | [AI evaluation](../10-ai-ecosystem/ai-evaluation.md) |
| Is quality regressing? | Lighthouse CI, axe, RUM | [Performance budgets](../19-performance-and-accessibility/performance-budgets.md) |
| What did the market say? | CRM and consultation notes | [Enquiry and CRM](../13-enquiry-and-crm/contact-system.md) |

## 10. Review cadence

Weekly during launch for funnel health; monthly KPI review with the owner; quarterly revisit of positioning and audience assumptions; after 90 days set numeric targets from baselines and record the decision in [`../00-project-governance/decision-register.md`](../00-project-governance/decision-register.md).

## 11. Risks and open questions

- Without CRM or baseline data, early numbers will be noisy.
- Regional attribution uses privacy-safe self-declared location, not IP profiling.
- An enquiry-based north star may undervalue long enterprise cycles; companion metrics mitigate this.
- The owner must confirm whether consultation bookings count as qualified conversations.
- Aggressive targets before proof exists could push the team toward overclaiming.

## 12. Acceptance criteria

- [ ] Owner approves the objective set, north-star candidate and targets.
- [ ] Every objective maps to a KPI family and analytics event.
- [ ] Guardrail metrics are enforced in release checks.
- [ ] Targets remain clearly marked as placeholders.
- [ ] This document does not contradict the governance success metrics.

## Related documentation

- [Company positioning](company-positioning.md)
- [Target audiences](target-audiences.md)
- [Value proposition](value-proposition.md)
- [Objectives and success metrics](../00-project-governance/objectives-and-success-metrics.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
