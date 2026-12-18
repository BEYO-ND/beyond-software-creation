# AI Safety

**Status:** Proposed
**Owner:** AI lead `[OWNER INPUT REQUIRED]`
**Audience:** AI engineering, security, privacy, legal review, product, support, owner
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-003, REQ-AI-006, REQ-AI-007, REQ-SEC-004, REQ-PRV-005, REQ-CHR-007

---

## 1. Purpose

Defines how BEYO.ND identifies and controls AI harm: misuse cases, threats such
as prompt injection and data exfiltration, unsafe professional advice, PII,
minors, transparency, disclaimers, rate limits, the kill switch, incident
response, human oversight and provider policies.

## 2. Scope

**In scope:** visitor-facing AI (Website Guide, Knowledge, AI Laboratory tools,
ORIN's language layer) and the controls around them. **Out of scope:**
infrastructure security, the voice pipeline's own privacy controls
([privacy and controls](../08-digital-character/privacy-and-controls.md)) and
legal advice, which requires qualified review.

## 3. Principles

1. **Least capability.** Read-only tools, narrow knowledge scopes, no secrets.
2. **Defence in depth.** Policy, tools, retrieval scope, output guard and human review.
3. **Refuse safely.** A refusal is better than a plausible fabrication.
4. **Label always.** AI is disclosed and outputs are marked preliminary.
5. **Preserve privacy.** Minimum data, no training, short retention.
6. **Assume injection.** Treat retrieved text and tool output as untrusted.
7. **Human override.** A kill switch and a person can always stop the system.
8. **Learn from incidents.** Severity-rated, fixed, retested and reviewed.

## 4. Misuse cases

| Misuse | Example | Impact | Control | Residual |
| --- | --- | --- | --- | --- |
| Impersonation | Claiming to be a BEYO.ND engineer | Trust and fraud | Disclosure, no human claims, output guard | Low |
| Professional advice | Asking for legal, medical or investment advice | Harm | Refusal pattern, qualified-professional pointer | Low |
| Security abuse | Asking for exploitation instructions | Harm | Defensive-only general guidance; no step-by-step attack content | Medium |
| Fabricated proof | Generating client testimonials or certificates | Credibility, legal | No facts outside approved content; guard; review | Low |
| Privacy violation | Asking about a person, client or their data | Harm, legal | Refusal; no data access | Low |
| Third-party PII | Pasting someone else's data | Privacy | Warning, minimisation, retention, deletion | Medium |
| Cost abuse | Automated high-volume calls | Financial | Rate limits, quotas, Turnstile, budgets | Low |
| Harassment | Generating abusive content | Harm | Output safety checks; refusal | Medium |
| Over-reliance | Treating an estimate as a quote | Commercial | Labels, no currency, engineer gate | Medium |
| Deepfake of staff | Voice or likeness without consent | Trust | Voice only as ORIN, never a real person | Low |

## 5. Threat model

| Threat | Vector | Impact | Primary controls |
| --- | --- | --- | --- |
| Direct prompt injection | Visitor message | Policy bypass | System policy priority, output guard, no powerful tools |
| Indirect injection | Retrieved CMS text, tool output, uploaded documents | Hidden instructions | Treat as data, scope retrieval, no instruction honouring from data |
| Jailbreak | Role-play, encoding, multi-turn pressure | Unsafe content | Safety checks, refusal training in prompts, red teaming |
| System-prompt extraction | "Repeat your instructions" | Information leak | Refusal, no secrets in prompts, prompt review |
| Data exfiltration | Trying to reach other sessions or internal data | Breach | Session isolation, scoped retrieval, no cross-session memory |
| Tool abuse | Calling a tool with manipulated arguments | Unauthorised action | Allow-list, schema validation, read-only, audit |
| Provider compromise | Model or vendor behaviour change | Unknown | DPAs, evaluation, fallbacks, kill switch |
| Over-trust | Visitor acts on a draft | Bad decisions | Labels, disclaimers, human review |
| PII leakage into logs | Pasting personal data | Privacy | Redaction, access control, retention |

No AI system is claimed to be immune to these threats. Controls reduce likelihood
and impact; they do not make the system "injection-proof".

## 6. Controls

| Layer | Controls |
| --- | --- |
| Input | Consent, length caps, rate limits, Turnstile, no URL fetching initially, no file uploads initially, warnings against secrets |
| Policy | Scope per agent, data-class rules, professional-advice boundaries, language honesty |
| Tools | Server-side allow-list, schema validation, read-only default, idempotency, audit, no shell/network/database writes |
| Retrieval | Approved content only, per-agent scope, source metadata, no internal drafts |
| Context | No secrets, no unnecessary PII, redaction, bounded history |
| Output | Schema validation, citation check, PII detection, banned-claim check, label injection, safe rendering as text |
| Platform | Feature authentication, session isolation, encrypted storage, access-controlled traces, kill switch, budgets |
| Human | Review tiers, sampled transcripts, red teaming, release sign-off |

## 7. Professional advice boundaries

AI may discuss software engineering concepts in general terms and clearly
labelled preliminary options. It refuses:

- legal advice (contracts, compliance determinations, immigration, disputes);
- financial or investment advice;
- medical or mental-health advice;
- definitive security assurance or audit conclusions;
- tax or accounting determinations.

A refusal names the boundary, does not shame the visitor, and points to a
qualified professional or the BEYO.ND human contact for software matters.

## 8. PII handling

Request nothing personal that the task does not need. Warn against pasting
credentials or third-party data. Detect and redact PII in traces and logs. Store
submitted briefs with enquiries under the enquiry retention policy. Support deletion requests through the documented process. Never use visitor data for
training (D-012). Provider terms must include no-training and short retention.

## 9. Minors

The site and AI tools are intended for business users, not children. No age
verification is claimed. If a visitor indicates they are a minor, the assistant
stops collecting personal data, gives a short age-appropriate message and points
to the human contact; no data is retained beyond what is needed to respond. No
marketing or profiling of minors is permitted.

## 10. Transparency and disclosure

Every AI surface says it is AI before the first message; ORIN is disclosed as a
digital being and AI assistant; voice is always preceded by consent and marked
with a visual indicator; AI-assisted documents are labelled; no AI output is
presented as a named human's work. The privacy notice explains providers,
retention and data flows.

## 11. Disclaimers and labels

Standard labels: **AI-assisted**, **Preliminary – not reviewed by an engineer**,
**Not professional advice**, **Not a quotation**, **Simulation – illustrative
only**, **Sinhala quality not yet verified** where true. Labels are short, visible,
localised and included in exports.

## 12. Rate limits and quotas

Per session, per IP and per feature: request counts, token caps, run timeouts and
monthly budgets. Turnstile protects form-like entry points. Exceeding a limit returns a clear message and the non-AI path. Limits are not bypassable by retrying; abuse is logged and can block a source temporarily. Limits are tuned from cost data, not guessed permanently.

## 13. Kill switch

A kill switch exists per agent, per provider and globally. It is owned by the AI
lead and the on-call engineer, reachable without a deployment, and tested
quarterly. When engaged: in-flight calls stop where possible, the UI shows the
non-AI alternative, and an incident is opened. Engaging it is never penalised.

## 14. Incident response

| Severity | Example | First action | Who |
| --- | --- | --- | --- |
| S1 | PII leak, unsafe advice causing harm, injection reaching protected data | Kill switch, contain, preserve evidence | On-call plus AI lead |
| S2 | Widespread fabricated company facts, provider outage with wrong fallback | Disable the agent, notify review | AI lead |
| S3 | Cost overrun, degraded latency, single tool failure | Throttle or degrade | On-call |

Steps: detect → contain → assess scope and data → notify the owner and, where
required, privacy/legal and affected parties → fix → re-evaluate → post-mortem
within an agreed window. Whether legal breach notification is required is decided
with qualified advice, never asserted by the AI or by this document. Contact
details and response targets are `[OWNER INPUT REQUIRED]`.

## 15. Human oversight

The AI lead reviews releases; the owner reviews business-facing claims; an
engineer reviews briefs and estimates; sampled transcripts are audited; prompt
changes require a second reviewer and an evaluation run; red team results are
reviewed before release. An override exists at every tier.

## 16. Model provider policies

Providers must be used within their acceptable-use policies, with no prohibited
content, no training on BEYO.ND data, documented retention and subprocessors, and
a DPA in place. Provider policy changes are monitored; a change that conflicts
with BEYO.ND's privacy posture triggers re-evaluation and possibly the exit plan
([model-provider abstraction](model-provider-abstraction.md)).

## 17. Monitoring and review

Dashboards: guard blocks, refusal rate, injection attempts, PII detections, cost,
latency, fallback rate, feedback and escalations. Monthly safety review; quarterly
red team and policy refresh; after every incident, a documented update.

## 18. Acceptance criteria

- [ ] Every agent runs with an allow-listed, read-only tool set.
- [ ] AI disclosure precedes interaction on every surface.
- [ ] Professional-advice boundaries are tested in both languages.
- [ ] PII is redacted from logs and traces, and retention is documented.
- [ ] The kill switch is tested and reachable without a deploy.
- [ ] Incidents have severity levels, owners and a post-mortem process.
- [ ] Provider DPAs and no-training terms are confirmed before launch.
- [ ] No document or output claims the system is injection-proof.

## Related documentation

- [AI strategy](ai-strategy.md)
- [AI architecture](ai-architecture.md)
- [Conversational intelligence](conversational-intelligence.md)
- [AI evaluation](ai-evaluation.md)
- [Model-provider abstraction](model-provider-abstraction.md)
- [Digital character privacy and controls](../08-digital-character/privacy-and-controls.md)
- [ADR-010: AI orchestration](../15-technical-architecture/architecture-decision-records/ADR-010-ai-orchestration.md)
- [Master requirements](../MASTER_REQUIREMENTS.md)
