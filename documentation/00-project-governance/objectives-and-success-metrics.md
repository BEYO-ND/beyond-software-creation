# Objectives and Success Metrics

**Status:** Proposed · targets marked `[OWNER INPUT REQUIRED]` until approved
**Owner:** BEYOND Software Creation
**Last updated:** 2026-12-18

---

## 1. Purpose

To define what success means at business, brand, product, engineering and
operational levels, and how it will be measured without invasive tracking.
Baselines are unknown because the site is new; the first release establishes
them.

## 2. Business objectives

| ID | Objective | Rationale | Metric | Target |
| --- | --- | --- | --- | --- |
| BO-1 | Generate qualified enquiries | Website is a commercial front door | Qualified Enquiries / month | `[OWNER INPUT REQUIRED]` |
| BO-2 | Establish enterprise credibility | Competes for serious clients | Returning+direct traffic, branded search, consultation bookings | `[OWNER INPUT REQUIRED]` |
| BO-3 | Represent both Sri Lanka and international markets | Equal strategic importance | Share of enquiries by region | Balanced, no region below 30% (proposed) |
| BO-4 | Support future products and research | Extensible platform | Content items published, product interest events | `[OWNER INPUT REQUIRED]` |
| BO-5 | Reduce manual qualification effort | AI-assisted discovery | Enquiry completeness score, time-to-first-response | Baseline then improve |

## 3. Brand objectives

- Visitors correctly associate BEYO.ND with advanced engineering, not a generic
  agency (measured by moderated recall tests).
- The brand feels premium, intelligent, futuristic, scientific, experimental,
  confident and friendly (attribute testing against the brand guidelines).
- English and Sinhala audiences report comparable clarity and trust
  (bilingual comprehension testing).

## 4. Product objectives

| ID | Objective | Metric | Measurement |
| --- | --- | --- | --- |
| PO-1 | Every visitor can find what BEYO.ND does within 2 minutes | Comprehension task success ≥ 80% | Usability test |
| PO-2 | Content is reachable without 3D | Task completion in fallback mode 100% | A11y/fallback test |
| PO-3 | Enquiry form completion is frictionless | Start-to-submit completion rate | Funnel events |
| PO-4 | AI experiences are useful and honest | Helpfulness rating, "preliminary" label comprehension | In-product survey + eval |
| PO-5 | The character is helpful, not annoying | Dismiss/mute rate below threshold; satisfaction | Events + survey |
| PO-6 | Sinhala experience is complete | Content equivalence ≥ 95% of English pages at launch | CMS coverage report |

## 5. Engineering quality objectives

| Attribute | Objective | Verification |
| --- | --- | --- |
| Accessibility | WCAG 2.2 AA | Automated + manual audit per release |
| Performance | Core Web Vitals "good" on representative mobile (p75) | Lighthouse CI + field data |
| Security | No open critical/high findings at release | Security review, ZAP/Burp, dependency scans |
| Privacy | Every data field has purpose, retention and lawful basis | Data inventory review |
| Reliability | `[OWNER INPUT REQUIRED: availability target]` | Monitoring |
| Maintainability | Test coverage thresholds per critical module | CI |
| SEO | All indexable pages have unique metadata and valid structured data | SEO audit |
| i18n | `hreflang` reciprocity, correct language tags, professional translation | i18n audit |

## 6. Experience objectives

- **Immersion with meaning:** ≥ 80% of testers can explain the purpose of a 3D
  scene after using it.
- **Performance under immersion:** 3D scenes meet their frame budget on the
  reference mid-tier device (see
  [`../19-performance-and-accessibility/performance-budgets.md`](../19-performance-and-accessibility/performance-budgets.md)).
- **Graceful degradation:** on devices without WebGL, every page still provides
  complete information.
- **Trust:** ≥ 90% of testers say they know how their data is used after viewing
  the privacy microcopy in the enquiry flow.

## 7. Measurement sources

| Source | Purpose | Privacy posture |
| --- | --- | --- |
| Plausible Analytics (proposed) | Anonymous traffic and events | Cookie-free, no personal profiles |
| Server-side enquiry events | Funnel and operations | First-party, retention-limited |
| Consent-gated product surveys | Helpfulness and comprehension | Optional, anonymised by default |
| Search Console / Bing Webmaster | Search performance | Search-provider data |
| Synthetic monitoring | Uptime and performance | No personal data |
| Usability and accessibility tests | Qualitative insight | Participant consent |

## 8. Anti-metrics (what we refuse to optimise)

- Time-on-site as a vanity goal.
- Scroll depth without comprehension.
- Enquiry volume without qualification.
- AI usage volume without usefulness.
- Personal profiling or cross-site tracking.
- Character engagement at the cost of visitor control.

## 9. Baselines and targets

Baselines do not exist yet. After the first 90 days of the initial release:
set targets from observed data, review with the owner, and update this document.
Until then, every numeric target remains `[OWNER INPUT REQUIRED]` or is marked
"proposed".

## 10. Acceptance criteria

- [ ] Owner approves business targets and the 90-day baseline approach.
- [ ] Analytics events required by every metric exist in the event taxonomy.
- [ ] Metrics can be reported without collecting unnecessary personal data.

## Related documents

- [Analytics strategy](../20-analytics/analytics-strategy.md)
- [Conversion measurement](../20-analytics/conversion-measurement.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
- [Master roadmap](../25-roadmap-and-delivery/master-roadmap.md)
