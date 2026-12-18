# Page Inventory

**Status:** Proposed
**Owner:** Information architecture lead · content lead `[OWNER INPUT REQUIRED]`
**Audience:** product, design, engineering, content, SEO, analytics, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-IA-001, REQ-IA-002, REQ-PRT-002, REQ-CMS-002, REQ-I18N-004

---

## 1. Purpose

Registers every public page and detail template of beyond.lk with a stable ID, its
English and Sinhala URLs, audience, purpose, priority, phase, indexability,
content control model, status and the specification that defines it.

## 2. Scope

Includes all pages in the sitemap plus system pages (404, 500, language
fallback). Excludes CMS admin screens, API routes and the separate future
client portal. Template rows represent any number of instances; the instance
list is CMS content, not a sitemap change.

## 3. Legend

| Column | Values |
| --- | --- |
| Type | H hub · S static · D detail template · X experience · F form/flow · L legal · U utility |
| Audience | All · Biz (business decision-maker) · Tech (technical evaluator) · Ind (industry seeker) · Prod (product/portfolio explorer) · AI (AI-assisted user) · Enq (enquirer/client) · Res (researcher/partner) |
| Priority | MoSCoW: M Must · S Should · C Could · W Won't in the initial release |
| Phase | Proposed phase 1–7; the master roadmap owns the final allocation |
| Index | Index · Noindex · Index when published/approved |
| Control | Hybrid = code shell + CMS editorial content · CMS = editorial · Code = developer-controlled |
| Status | `Specified` = documented, not implemented (all rows) |

Every page exists in English at the listed path and in Sinhala with the `/si/`
prefix. `Phase` is a proposal until the roadmap is approved.

## 4. Core pages

| ID | Page | EN URL | SI URL | Type | Audience | Purpose | Priority | Phase | Index | Control | Status | Spec |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PG-001 | Home | `/` | `/si/` | H | All | Express the three identities and route every audience | M | 1 | Index | Hybrid | Specified | home.md (PG-001) |
| PG-002 | Philosophy | `/philosophy/` | `/si/philosophy/` | S | Biz, Tech | Demonstrate "beyond dimensions" | M | 1 | Index | Hybrid | Specified | philosophy.md (PG-002) |
| PG-003 | About | `/about/` | `/si/about/` | S | All | Explain who BEYO.ND is, honestly | M | 1 | Index | Hybrid | Specified | about.md (PG-003) |
| PG-004 | Engineering | `/engineering/` | `/si/engineering/` | H | Tech, Biz | Index divisions and the capability model | M | 1 | Index | Hybrid | Specified | engineering.md (PG-004) |
| PG-005 | Solutions | `/solutions/` | `/si/solutions/` | H | Biz | Problem-first entry into capabilities | M | 1 | Index | Hybrid | Specified | solutions.md (PG-005) |
| PG-006 | Industries | `/industries/` | `/si/industries/` | H | Ind, Biz | Show sector understanding without implied clients | M | 1 | Index | Hybrid | Specified | industries.md (PG-006) |
| PG-007 | Products | `/products/` | `/si/products/` | H | Prod, Tech | Honest product and experiment states | M | 1 | Index | Hybrid | Specified | products.md (PG-007) |
| PG-008 | Projects | `/projects/` | `/si/projects/` | H | Prod, Biz | Portfolio of work and experiments with lifecycle status | M | 1 | Index | Hybrid | Specified | projects.md (PG-008) |
| PG-009 | Case Studies | `/projects/case-studies/` | `/si/projects/case-studies/` | H | Biz, Tech | Approved, permissioned case studies only | S | 1 | Index (empty state until approved) | Hybrid | Specified | projects.md (PG-009) |
| PG-010 | Research & Development | `/research/` | `/si/research/` | H | Tech, Res | Research themes, experiments and publications | M | 1 | Index | Hybrid | Specified | research-and-development.md (PG-010) |
| PG-011 | Technology Laboratory | `/laboratory/` | `/si/laboratory/` | X | Tech, Res | Bounded experimental prototypes | S | 2 | Index | Hybrid | Specified | research-and-development.md (PG-011) |
| PG-012 | Interactive Ecosystem | `/ecosystem/` | `/si/ecosystem/` | X | Tech, Biz | Explore how disciplines connect | S | 2 | Index | Hybrid | Specified | interactive-ecosystem.md (PG-012) |
| PG-013 | Business Intelligence | `/business-intelligence/` | `/si/business-intelligence/` | S | Biz | How BEYO.ND frames business problems | M | 1 | Index | Hybrid | Specified | business-intelligence.md (PG-013) |
| PG-014 | Insights | `/insights/` | `/si/insights/` | H | All | Engineering writing and announcements | M | 1 | Index | Hybrid | Specified | insights.md (PG-014) |
| PG-015 | Publications | `/publications/` | `/si/publications/` | H | Tech, Res | Research papers and reports | M | 1 | Index | Hybrid | Specified | insights.md (PG-015) |
| PG-016 | AI Experiences | `/ai/` | `/si/ai/` | H | AI, Biz | Explain the bounded AI Laboratory | S | 4 | Index | Hybrid | Specified | ai-experiences.md (PG-016) |
| PG-017 | Business Assessment | `/ai/business-assessment/` | `/si/ai/business-assessment/` | F | AI, Biz | Structured, preliminary problem assessment | S | 4 | Index | Hybrid | Specified | ai-experiences.md (PG-017) |
| PG-018 | Solution Concept Generator | `/ai/solution-concept-generator/` | `/si/ai/solution-concept-generator/` | F | AI, Tech | Preliminary solution concepts with assumptions | S | 4 | Index | Hybrid | Specified | ai-experiences.md (PG-018) |
| PG-019 | Project Estimator | `/ai/project-estimator/` | `/si/ai/project-estimator/` | F | AI, Biz | Preliminary effort ranges, never a quotation | S | 4 | Index | Hybrid | Specified | ai-experiences.md (PG-019) |
| PG-020 | Project Discovery | `/ai/project-discovery/` | `/si/ai/project-discovery/` | F | AI, Biz | Structured discovery brief for human review | S | 4 | Index | Hybrid | Specified | ai-experiences.md (PG-020) |
| PG-021 | Consultation | `/consultation/` | `/si/consultation/` | F | Biz, Enq | Book a conversation with a person | M | 1 (scheduling 6) | Index | Hybrid | Specified | consultation.md (PG-021) |
| PG-022 | Contact | `/contact/` | `/si/contact/` | F | Enq, All | Structured project enquiry and secure upload | M | 1 | Index | Hybrid | Specified | contact.md (PG-022) |
| PG-023 | Enquiry received | `/contact/received/` | `/si/contact/received/` | U | Enq | Confirm submission, reference and next steps | M | 1 | Noindex | Hybrid | Specified | contact.md (PG-023) |
| PG-024 | Enquiry status | `/contact/status/` | `/si/contact/status/` | U | Enq | Reference-based progress without login | M | 1 | Noindex | Hybrid | Specified | contact.md (PG-024) |
| PG-025 | Client Portal entry | `/portal/` | `/si/portal/` | S | Enq | Explain the portal and link out; no login here | S | 1 | Index | Hybrid | Specified | client-portal-entry.md (PG-025) |
| PG-026 | Privacy | `/privacy/` | `/si/privacy/` | L | All | Transparent data practices | M | 1 | Index | CMS | Specified | legal-pages.md (PG-026) |
| PG-027 | Terms | `/terms/` | `/si/terms/` | L | All | Terms of use | M | 1 | Index | CMS | Specified | legal-pages.md (PG-027) |
| PG-028 | Security | `/security/` | `/si/security/` | L | All, Tech | Security practices and disclosure | M | 1 | Index | Hybrid | Specified | legal-pages.md (PG-028) |
| PG-029 | Accessibility | `/accessibility/` | `/si/accessibility/` | L | All | Commitment, known limitations, feedback | M | 1 | Index | Hybrid | Specified | legal-pages.md (PG-029) |
| PG-030 | Search | `/search/` | `/si/search/` | U | All | Find content across the site | M | 1 | Noindex | Hybrid | Specified | utility-pages.md (PG-030) |
| PG-031 | System status | `/status/` | `/si/status/` | U | All, Enq | Current service status and incidents | S | 1 | Noindex | Hybrid | Specified | utility-pages.md (PG-031) |
| PG-032 | Not found | `/404` | – | U | All | Recover from a broken link | M | 1 | Noindex | Code | Specified | utility-pages.md (PG-032) |
| PG-033 | Server error | error boundary | – | U | All | Recover from a failure without leaking detail | M | 1 | Noindex | Code | Specified | utility-pages.md (PG-033) |
| PG-034 | Language fallback | `/si/{path}` state | – | U | All | Honest untranslated-content state | M | 1 | Noindex | Hybrid | Specified | utility-pages.md (PG-034) |

## 5. Detail templates

| ID | Template | EN URL | SI URL | Type | Audience | Purpose | Priority | Phase | Index | Control | Status | Spec |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TPL-001 | Engineering Division | `/engineering/{division}/` | `/si/engineering/{division}/` | D | Tech, Biz | Explain one discipline, capabilities and fit | M | 1 | Index | Hybrid | Specified | engineering.md (TPL-001) |
| TPL-002 | Industry hub | `/industries/{industry}/` | `/si/industries/{industry}/` | D | Ind, Biz | Frame sector problems and map capabilities | M | 1 | Index | Hybrid | Specified | industries.md (TPL-002) |
| TPL-003 | Product detail | `/products/{product}/` | `/si/products/{product}/` | D | Prod, Tech | Problem, concept, status, limits, interest | M | 1+ | Index when published | Hybrid | Specified | products.md (TPL-003) |
| TPL-004 | Project detail | `/projects/{project}/` | `/si/projects/{project}/` | D | Prod, Biz | One project with transparent lifecycle | M | 1 | Index when published | Hybrid | Specified | projects.md (TPL-004) |
| TPL-005 | Case study detail | `/projects/case-studies/{case-study}/` | `/si/projects/case-studies/{case-study}/` | D | Biz, Tech | Permissioned outcome story | S | 1 | Index when approved | Hybrid | Specified | projects.md (TPL-005) |
| TPL-006 | Insight article | `/insights/{article}/` | `/si/insights/{article}/` | D | All | Readable engineering writing | M | 1 | Index | Hybrid | Specified | insights.md (TPL-006) |
| TPL-007 | Publication detail | `/publications/{publication}/` | `/si/publications/{publication}/` | D | Tech, Res | Abstract, citation and download | M | 1 | Index | Hybrid | Specified | insights.md (TPL-007) |

## 6. Summary

| Measure | Count |
| --- | --- |
| Core pages | 34 |
| Detail templates | 7 |
| Indexable entries | 34 (7 conditional on publication or permission) |
| `noindex` entries | 7 |
| Proposed Phase 1 | 34 |
| Proposed Phase 2 | 2 (PG-011, PG-012) |
| Proposed Phase 4 | 5 (PG-016 to PG-020) |
| Engineering Division instances | 8 proposed, depend on owner confirmation |
| Industry hub instances | 12 named, extensible |

## 7. Notes and open questions

- Product, project, case study, article and publication instances cannot be counted until the owner supplies content. `[OWNER INPUT REQUIRED: product and project content]`
- The Engineering Division count and names are a proposal; the owner may group them differently. `[OWNER INPUT REQUIRED: official division set]`
- Phase 3 (Character) adds no page: it is a global layer with entry points on selected pages.
- Phase 6 adds consultation scheduling inside PG-021 and CRM status detail inside PG-024, not new public pages.
- Phase 7 adds the separate portal, which is outside this inventory.
- Should `/status/` be indexed after launch? Currently `noindex` (volatile operational content).
- Should `/portal/` stay indexable if it is a thin entry page? Currently yes, for returning clients; revisit after launch.

## Related documentation

- [Sitemap](sitemap.md)
- [Navigation system](navigation-system.md)
- [Content hierarchy](content-hierarchy.md)
- [Home page specification](page-specifications/home.md)
- [Scope and boundaries](../00-project-governance/scope-and-boundaries.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
