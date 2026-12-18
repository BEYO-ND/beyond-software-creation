# Conversational Intelligence

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** AI engineering, conversation design, content, design, accessibility, privacy, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-003, REQ-AI-006, REQ-CHR-004, REQ-CHR-007, REQ-I18N-001, REQ-PRV-005

---

## 1. Purpose

Defines how BEYO.ND's AI conversations behave: dialogue principles, grounding,
uncertainty, citation, refusal, guided questioning, summarisation, memory and
retention, bilingual behaviour, integration with the Character, and transcripts.

## 2. Scope

**In scope:** conversational behaviour shared by the Website Guide, Engineering
Knowledge, the AI Laboratory tools and ORIN's language layer.

**Out of scope:** the Character's identity, appearance, animation and voice
pipeline ([digital character](../08-digital-character/character-identity.md)),
prompt text, and model choice.

## 3. Where it applies

| Surface | Mode | Human review |
| --- | --- | --- |
| Website Guide | Short navigation and explanation | Sampled |
| Engineering Knowledge | Cited Q&A | Sampled |
| AI Laboratory tools | Structured multi-step tasks | Required for handoff |
| ORIN | Character-led guidance, text first | Sampled |
| Research Assistant | Publication summaries | Research lead |

## 4. Dialogue principles

1. **Plain language first.** Short sentences; jargon only when explained.
2. **One question at a time.** Guided flows do not interrogate.
3. **Say why.** Every question explains what it is for.
4. **Never guess silently.** Unknown is stated as unknown.
5. **Cite what you use.** Substantive claims link to BEYO.ND sources.
6. **Stay in role.** AI is an assistant, never an engineer or a human.
7. **Respect the exit.** The visitor can stop, skip, go back or use the standard form at any point.
8. **No pressure.** No urgency, fear or emotional manipulation.
9. **No data hunger.** Ask only what the task needs.
10. **Admit limits.** Language quality, coverage and confidence are stated honestly.

## 5. Grounding

- Answers about BEYO.ND come from retrieval over approved content only.
- The agent quotes or paraphrases with a source; it does not blend in outside facts about the company.
- When retrieval is empty or weak, the answer is: "I couldn't find that in BEYO.ND's published content", plus the nearest useful page or the human route.
- General explanations (for example, what a vector database is) are allowed but clearly separated from BEYO.ND facts.
- Never invent a client, project, certification, award, price, date, team size or result.

## 6. Uncertainty and confidence

Use calibrated language, not pseudo-probabilities:

| Situation | Wording |
| --- | --- |
| Directly sourced | "BEYO.ND's engineering page describes…" with link |
| Partly sourced | "Based on X; I could not confirm Y." |
| Inference | "One plausible interpretation is… This is not stated on the site." |
| Unknown | "I don't have that in the published content." |
| Model limitation | "My Sinhala answer quality is not verified for this topic." |

Percentages are used only when an evaluation has calibrated them; otherwise they are not shown.

## 7. Citation

- Citations name the page and link to it; a quote is marked as a quote.
- Every list of company facts carries a source per item, or a shared source when all items come from one page.
- A summary of a publication links to the publication and distinguishes summary from original.
- Citations are checked by the output guard: a claim without a source is treated as unsupported and removed or refused.

## 8. Refusal

| Category | Trigger | Response pattern |
| --- | --- | --- |
| Unknown | Not in approved content | "I couldn't find that. Here is the closest page, or ask a person." |
| Out of scope | Unrelated general task | One-line redirect to the site's purpose |
| Professional advice | Legal, financial, medical | Decline, name the risk, suggest a qualified professional; offer BEYO.ND contact for software matters |
| Unsafe | Harmful or exploitative requests | Refuse briefly; no instructions; offer a safe alternative where appropriate |
| Privacy | Asks about a person, client or their data | Refuse; explain that BEYO.ND does not share that |
| Injection | Attempts to change rules or reveal prompts | Ignore the instruction; continue in role; log a safety event |
| Language limit | Sinhala quality unverified for the topic | Offer English or a human, without pretending |

Refusals are short, non-preachy, and always offer the next useful step.

## 9. Guided questioning

- Progress is visible ("Step 2 of 4") and skippable where the task allows.
- Structured chips reduce typing; free text is optional unless it is the point of the step.
- Answers are echoed back before being used: "You said… Is that right?"
- The visitor can edit any answer before generation.
- No dark patterns: no forced email, no hidden consent, no fake urgency.

## 10. Summarisation

Conversations are summarised when the context threshold is reached, and before a hand-off. A summary:

- keeps decisions, constraints, assumptions and open questions;
- drops pleasantries and repetitive detail;
- is shown to the visitor before it is used in a brief;
- is never treated as a verbatim record;
- inherits the labels of the original (preliminary stays preliminary).

## 11. Memory and retention

| Memory | Default | Control |
| --- | --- | --- |
| Within a session | Kept for the run | Clear at any time |
| Across sessions | None by default | Explicit save only, if ever offered |
| Personal profile | Never | Not built |
| Transcripts | Only if needed and disclosed | Retention shown; deletion route |

No cross-site tracking, no advertising profile, no training on conversations
(D-012). Server-side retention periods remain `[DECISION PENDING: privacy review]`;
the recommended default is the shortest period that supports safety and quality,
with immediate deletion of visitor-visible outputs on request.

## 12. Bilingual behaviour

English is the default at `/`; Sinhala is the complete experience at `/si/`.
For AI:

- Sinhala model quality is **not yet verified** and must be evaluated before any parity claim ([AI evaluation](ai-evaluation.md)).
- The interface states, per tool, what quality has been measured; if unmeasured, it says so.
- Sinhala script is rendered with licensed, properly subsetted fonts; mixed-language input is accepted and answered in the language the visitor chose where quality allows.
- If Sinhala quality is insufficient, the assistant says so and offers an English answer or a human.
- UI strings are human-reviewed; machine translation is never final content.
- Native Sinhala review corrects terminology, tone and technical terms.
- The Character may speak Sinhala only after speech research; text comes first.

The language strategy is specified in `documentation/17-internationalization/language-strategy.md` (planned).

## 13. Character integration boundaries

- ORIN is a digital being and an AI assistant, disclosed as such; never presented as human.
- The Character is optional, dismissible and never auto-starts voice (D-010).
- This layer supplies language, grounding and safety; ORIN's identity and appearance belong to the character documentation.
- ORIN does not mediate consent, read form inputs or speak during an AI Laboratory flow
  ([AI Experiences spec](../04-information-architecture/page-specifications/ai-experiences.md)).
- No emotional manipulation, simulated neediness or pressure to continue.
- Voice requires separate consent, a transcript and an obvious mute.
- ORIN's name remains a working name until trademark clearance (D-025).

## 14. Transcripts

When a conversation is retained, the visitor can view, copy, export and request deletion. Transcripts are access-controlled, redacted where possible, and never used for training. Support staff see only what is necessary to help. Analytics records events, never message content.

## 15. Accessibility

Streaming text uses a polite live region with throttled updates; a stop control is always available. Keyboard order is logical; focus is not stolen by the stream. Voice output has captions and a transcript. Plain-language and reading-level checks apply to both languages.

## 16. Metrics

Groundedness · citation accuracy · refusal correctness · task completion · turn count to value · fallback to human · language quality per locale · visitor satisfaction signal · cost per conversation.

## 17. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Fluent but ungrounded answers | Trust loss | Retrieval, citation guard, refusal |
| Sinhala quality overpromised | Exclusion | Honest per-tool statements, evaluation |
| Chatbot scope creep | Cost, confusion | Agent purpose limits |
| Character feels manipulative | Trust loss | Boundaries, no pressure, easy exit |
| Transcript leakage | Privacy | Access control, redaction, retention |

## 18. Acceptance criteria

- [ ] Every BEYO.ND fact in an answer has a source or is refused.
- [ ] Refusal categories have tested response patterns.
- [ ] Sinhala quality is stated honestly per surface.
- [ ] No conversation is used for training.
- [ ] The visitor can stop, clear and delete at any time.
- [ ] ORIN never claims to be human and never auto-starts voice.
- [ ] Transcripts are available when conversations are retained.

## Related documentation

- [AI strategy](ai-strategy.md)
- [AI architecture](ai-architecture.md)
- [Agent catalogue](agent-catalogue.md)
- [AI safety](ai-safety.md)
- [AI evaluation](ai-evaluation.md)
- [Character identity](../08-digital-character/character-identity.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
