# User Journeys

**Status:** Proposed
**Owner:** Design lead `[OWNER INPUT REQUIRED]`
**Audience:** design, product, engineering, content, analytics, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-UX-002, REQ-UX-003, REQ-UX-004, REQ-IA-004, REQ-CRM-001

---

## 1. Purpose

Maps how different visitors move through the BEYO.ND experience: what they intend, how they feel, where they touch the product and what must exist for the journey to succeed. Journeys bridge personas and wireframes.

## 2. Scope

Eight journeys cover the primary entry paths. Emotion words are hypotheses, not measured data. Each stage lists intent, emotion, touchpoints, opportunity and requirements.

## 3. J1 – First-time business owner

| Stage | Intent | Emotion | Touchpoints | Opportunity | Requirements |
| --- | --- | --- | --- | --- | --- |
| Arrive | "Is this for my business?" | Curious, wary of jargon | Search result, Home hero | Plain statement + Sinhala switch | REQ-UX-001, REQ-I18N-001 |
| Orient | "What do they do?" | Hopeful | Engineering summary, Industries | Problem-first cards | REQ-IA-001 |
| Relate | "Do they know my sector?" | Reassured or lost | Industry hub | Show 3–6 concrete problems | REQ-BUS-005 |
| Judge | "Can I trust them?" | Cautious | About, Contact, Privacy | Honest proof labels | REQ-BUS-006 |
| Act | "How do I ask?" | Ready or hesitant | Enquiry CTA | Short first step, save and resume | REQ-UX-004 |

## 4. J2 – Technical evaluator

| Stage | Intent | Emotion | Touchpoints | Opportunity | Requirements |
| --- | --- | --- | --- | --- | --- |
| Arrive | "Engineering or marketing?" | Sceptical | Search result, Engineering page | Architecture-level language early | REQ-BUS-004 |
| Inspect | "Show me depth." | Focused | Division pages, ADR summaries | Trade-offs and boundaries named | REQ-ARC-003 |
| Verify | "Is it real?" | Cautious | R&D, Publications, Products | Lifecycle status visible | REQ-PRT-002 |
| Stress-test | "What about security and AI?" | Demanding | Security, AI Laboratory | Documented limits, human review | REQ-AI-003, REQ-SEC-001 |
| Contact | "Who will answer?" | Pragmatic | Technical enquiry route | Route to an engineer, not a bot | REQ-CRM-001 |

## 5. J3 – Industry seeker

| Stage | Intent | Emotion | Touchpoints | Opportunity | Requirements |
| --- | --- | --- | --- | --- | --- |
| Arrive | "Do you serve my industry?" | Uncertain | Search, Industries index | Industry names in plain language | REQ-SEO-004 |
| Scan | "Which is closest to me?" | Comparing | Industry grid | Consistent hub cards | REQ-BUS-005 |
| Read | "Do you understand it?" | Evaluating | Industry hub | Problems, capability map, cautions | REQ-IA-001 |
| Branch | "What about my specific issue?" | Curious | Related insight, division | Genuinely relevant cross-links | REQ-IA-004 |
| Act | "Can we talk?" | Hopeful | Enquiry with industry pre-filled | Reduce typing | REQ-CRM-001 |

## 6. J4 – Product explorer

| Stage | Intent | Emotion | Touchpoints | Opportunity | Requirements |
| --- | --- | --- | --- | --- | --- |
| Arrive | "What have you made?" | Curious | Products index, Home | Separate products from projects | REQ-PRT-001 |
| Browse | "What exists vs what is coming?" | Interested, wary | Product cards | Lifecycle status on every card | REQ-PRT-002 |
| Examine | "What would it do for me?" | Evaluating | Product detail | Problem, concept, status, limits | REQ-PRT-003 |
| Experiment | "Can I try it?" | Playful | Demo or experience | Label demo and simulation | REQ-EXP-005 |
| Act | "I want this." | Motivated | Interest CTA | Register interest without spam | REQ-CRM-001 |

## 7. J5 – AI assessment user

| Stage | Intent | Emotion | Touchpoints | Opportunity | Requirements |
| --- | --- | --- | --- | --- | --- |
| Arrive | "Can AI help me frame this?" | Curious, cautious | Assessment CTA | Explain what the AI does and does not do | REQ-AI-001 |
| Consent | "What happens to my input?" | Uncertain | Consent panel | Purpose, retention, opt-out in plain language | REQ-PRV-002 |
| Answer | "What do you need to know?" | Engaged | Structured questions | Progressive, skippable, saveable | REQ-UX-004 |
| Review | "Is this output serious?" | Judging | Draft brief | Preliminary label + visible assumptions | REQ-AI-004 |
| Decide | "Send it to a human?" | Ready | Submit for review | Human review is the next step | REQ-AI-005 |
| Fallback | "I don't want AI." | Relieved | Standard form link | Non-AI path always visible | REQ-UX-006 |

## 8. J6 – Enquiry submitter

| Stage | Intent | Emotion | Touchpoints | Opportunity | Requirements |
| --- | --- | --- | --- | --- | --- |
| Start | "How much effort is this?" | Hesitant | Enquiry page | Show steps and a time estimate | REQ-UX-004 |
| Describe | "What do I say?" | Unsure | Problem fields, examples | Helpful prompts, optional uploads | REQ-CRM-002 |
| Share contact | "Who gets this?" | Cautious | Contact step | Explain each field, link privacy | REQ-PRV-001 |
| Review | "Did I get it right?" | Careful | Summary step | Edit before submit | REQ-UX-004 |
| Submit | "Is it sent?" | Anxious | Turnstile, success page | Reference number + email copy | REQ-CRM-002 |
| Follow up | "What now?" | Waiting | Status page, acknowledgement | Acknowledgement and next step in both languages (no response time promised until approved) | REQ-INT-002 |

## 9. J7 – Sinhala visitor

| Stage | Intent | Emotion | Touchpoints | Opportunity | Requirements |
| --- | --- | --- | --- | --- | --- |
| Arrive | "Is this really in Sinhala?" | Hopeful, sceptical | `/si/` result, language switch | Full parity, not a stub | REQ-I18N-001 |
| Read | "Can I understand the technical part?" | Engaged | Industry / division page | Terms explained, correct typography | REQ-A11Y-005 |
| Explore | "Is the depth the same?" | Reassured | `/si/` navigation | Same pages and links | REQ-I18N-004 |
| Act | "Can I write in Sinhala?" | Ready | Bilingual form | Sinhala labels and validation | REQ-I18N-002 |
| Return | "Will the reply be in Sinhala?" | Cautious | Emails, notifications | Bilingual templates | REQ-INT-002 |

## 10. J8 – Returning client

| Stage | Intent | Emotion | Touchpoints | Opportunity | Requirements |
| --- | --- | --- | --- | --- | --- |
| Arrive | "What has changed?" | Familiar | Home, Insights | New research visible | REQ-SEO-004 |
| Check | "Where is my enquiry?" | Focused | Status page, saved reference | No login, no PII in URL | REQ-CRM-002 |
| Learn | "What did they publish?" | Curious | Publications, Products | Client-appropriate content | REQ-PRT-004 |
| Engage | "I have a new problem." | Confident | Enquiry, consultation | Pre-fill from a permitted reference | REQ-CRM-004 |
| Enter | "Is the portal ready?" | Expectant | Portal entry point | Explain what exists today | REQ-IA-001 |

## 11. Cross-journey observations

1. **Every journey needs an exit and a next step.** No journey ends on a loading state or empty page.
2. **Trust is requested before action.** Privacy, accessibility and honest labels appear before forms.
3. **Language switching must preserve context.** Leaving `/si/` returns to the same page, not the home page.
4. **The AI path is parallel, never the only path.**

## 12. Risks and open questions

- The enquiry flow length is unknown until tested.
- Sinhala form quality depends on native review.
- The status page needs a reference format and anti-enumeration design.

## 13. Acceptance criteria

- [ ] Each journey is represented in the IA and wireframes.
- [ ] Every stage has at least one documented touchpoint.
- [ ] Fallback paths exist for AI, 3D and language.
- [ ] Analytics events cover stage transitions.
- [ ] Journeys are tested with at least one accessibility persona each.

## Related documentation

- [UX strategy](ux-strategy.md)
- [User personas](user-personas.md)
- [Interaction design](interaction-design.md)
- [Wireframe specifications](wireframe-specifications.md)
- [Target audiences](../01-business-strategy/target-audiences.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
