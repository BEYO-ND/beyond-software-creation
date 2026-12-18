# Target Audiences

**Status:** Proposed · segments Assumption until validated by research
**Owner:** Owner (BEYOND Software Creation) · marketing `[OWNER INPUT REQUIRED]`
**Audience:** marketing, content, design, SEO, product
**Last updated:** 2026-12-18
**Related requirements:** REQ-BUS-003, REQ-BUS-004, REQ-SEO-005, REQ-I18N-001

---

## 1. Purpose

Defines who the website is for, what brings each audience in, what they fear and object to, how they decide and what language they need. It keeps the dual audience – business decision-makers and technical evaluators – from collapsing into one generic "visitor".

## 2. Scope

Covers audience segments and decision roles. Persona depth is in [`buyer-personas.md`](buyer-personas.md); UX and accessibility personas are in [`../05-user-experience/user-personas.md`](../05-user-experience/user-personas.md).

## 3. Segment profiles

Every row is a hypothesis to validate, not a researched fact. `[ASSUMPTION: segments reflect the owner brief and common enterprise buying patterns]`

| Segment | Trigger | Primary pain | Main objection | Decision role | Language need |
| --- | --- | --- | --- | --- | --- |
| Business owners / proprietors | Costly operational problem, growth ceiling | Cannot tell which vendor is serious | "Is this company real?" | Economic buyer | Plain English or Sinhala |
| CEOs / managing directors | Transformation mandate, board pressure | Jargon and wasted spend | "Will this move the business?" | Economic buyer, sponsor | Executive English; Sinhala for local boards |
| CTOs / technical directors | Architecture review, modernisation, security, AI initiative | Marketing depth without engineering substance | "Can they actually engineer this?" | Technical buyer, veto holder | Precise technical English |
| Operations managers | Manual process, integration pain, error rate | Solutions designed without understanding daily work | "Will this disrupt operations?" | Champion, pilot user | Process language, Sinhala common |
| Enterprise transformation leads | Programme mandate, AI governance pressure | Fragmented vendors, unclear ownership | "Can you govern this safely?" | Champion, budget influencer | Governance and risk vocabulary |
| Technical researchers / partners | Research interest, collaboration, due diligence | Thin technical content, unverifiable originality | "Is this real research?" | Influencer, evaluator | Technical English with citations |
| Sinhala-speaking decision-makers | Referral, local search, language preference | Machine-translated copy, English-only forms | "Is the Sinhala version real?" | Any role | Reviewed Sinhala, terms explained |
| Procurement / finance reviewers | Vendor selection process | Unverifiable claims, unclear legal details | "Where is the paperwork?" | Gatekeeper | Formal, factual English |
| Talent and media (secondary) | Curiosity, brand search | Thin company information | "Who is behind this?" | Observer | Clear, factual English |

## 4. Common pains and objection handling

| Objection | Honest response strategy |
| --- | --- |
| "Are you a real company?" | Show verified company facts when supplied; never fill gaps with fiction |
| "You are too broad." | Explain divisions and how a problem routes to a combination |
| "Where is your proof?" | Show method and labelled concepts; state clearly what is not yet public |
| "What will this cost?" | Explain the engagement model; pricing `[OWNER INPUT REQUIRED]` |
| "Can you support us locally?" | Describe actual support arrangements when supplied |
| "Is the AI doing the work?" | Show human review, preliminary labels and the non-AI path |
| "Will it work on my phone / for my team?" | Point to accessibility, Sinhala parity and fallbacks |

## 5. Decision roles

| Role | Cares about | Content priority |
| --- | --- | --- |
| Economic buyer | Outcome, risk, cost, trust | Value proposition, industries, consultation |
| Technical buyer | Architecture, security, quality | Engineering divisions, R&D, security |
| Champion | Daily fit, adoption, internal selling | Industry pages, workflow examples, shareable summaries |
| Gatekeeper | Legal, privacy, procurement, accessibility | Privacy, terms, security, accessibility statement |
| End user | Usability, language, training | Forms, Sinhala experience, product clarity |
| Influencer | Credibility, originality | Research, publications, technical depth |

## 6. Regional differences

These are hypotheses for validation, not stereotypes.

| Dimension | Sri Lanka focus | International focus |
| --- | --- | --- |
| Language | Sinhala often expected; English still common in enterprise | English default; other languages out of scope for now |
| Trust signals | Real local contactability; local references when available | Legal entity details, global standards, data handling |
| Communication | WhatsApp commonly expected; phone | Email, scheduling, documentation |
| Procurement | Relationship-led; smaller deal sizes possible | Formal vendor review, security questionnaires |
| Pricing | Currency and payment method matter | Currency and invoicing method matter |
| Time zones | Working hours stated clearly | Async-friendly communication |
| Compliance | Sri Lanka privacy and legal context | GDPR-style questions may arrive; answers must be validated, not claimed |
| Content depth | Plain language plus credibility | Technical depth plus standards |

Never imply offices, staff or clients in a region that do not exist. `[OWNER INPUT REQUIRED: regional presence and support arrangements]`

## 7. Who the site is not for (this release)

- Consumers seeking retail services or templates.
- Recruiters and vendors (a polite, documented response path exists).
- Visitors wanting staff augmentation only.
- Anyone expecting a client portal – only an entry point exists (see [`../23-client-portal-future/future-portal-vision.md`](../23-client-portal-future/future-portal-vision.md)).

## 8. Language needs

1. English-first content written for international readability.
2. Sinhala at `/si/`, reviewed by native speakers; no final machine translation.
3. Technical product names kept consistent across languages.
4. Forms, validation, emails and notifications bilingual.
5. Correct language metadata in both locales.

## 9. Risks and open questions

- Segments are inherited from the brief and not researched. `[RESEARCH REQUIRED: 10–15 target-buyer interviews]`
- Sinhala readers' willingness to consume technical content in Sinhala is unknown.
- Regional assumptions may not match international evaluation style.
- Procurement audiences may need documents that do not exist yet.
- There is no customer list to test against; the owner must supply permitted references.

## 10. Acceptance criteria

- [ ] Each primary audience has a persona and a mapped journey.
- [ ] Content templates exist for non-technical and technical depth.
- [ ] `/si/` covers the same audience intents as `/`.
- [ ] No copy implies a regional presence that is not confirmed.
- [ ] Assumptions are labelled and tracked for validation.

## Related documentation

- [Buyer personas](buyer-personas.md)
- [Company positioning](company-positioning.md)
- [Industry strategy](industry-strategy.md)
- [Value proposition](value-proposition.md)
- [User personas](../05-user-experience/user-personas.md)
- [Stakeholders](../00-project-governance/stakeholders.md)
