# AI Security

**Status:** Proposed
**Owner:** AI lead + security reviewer `[OWNER INPUT REQUIRED]`
**Audience:** AI engineers, security reviewers, privacy reviewers, product owners
**Last updated:** 2026-12-18
**Related requirements:** REQ-AI-003, REQ-AI-006, REQ-AI-007, REQ-SEC-004

---

## 1. Purpose

Defines how BEYO.ND AI features are protected against prompt injection, tool abuse, data exfiltration, personal-data leakage and unsafe output handling. It governs the AI Laboratory, the Character's conversational abilities and any AI-assisted enquiry or estimation flow.

## 2. Scope

Covers model calls through the AI gateway, agent orchestration, retrieval from pgvector, tool calls, uploaded documents supplied to AI, streaming output, logging and evaluation. It excludes general web security ([Security Requirements](security-requirements.md)) except where the AI expands that surface. Model providers are interchangeable; controls must not rely on one vendor's behaviour.

## 3. Design principles

1. The model is untrusted. It proposes; the system decides what may execute or leave the site.
2. Instructions and data are separated: retrieved content and user files are always data, never instructions.
3. Tools are allowlisted, typed and least-privilege; there is no arbitrary shell, network or database access.
4. No secrets, system prompts or other visitors' data enter the model context.
5. Consequential output (enquiry brief, estimate) requires human review and carries a preliminary label.
6. Everything is observable: prompts are versioned, runs are traced, failures are reproducible.

## 4. AI threat catalogue

| ID | Threat | Scenario | Mitigation |
| --- | --- | --- | --- |
| AI-SEC-01 | Direct prompt injection | Visitor tells the model to "ignore previous instructions", reveal the prompt or change persona | Instruction hierarchy, refusal policy, prompt confidentiality, canary strings, evaluation suite |
| AI-SEC-02 | Indirect injection via RAG | Poisoned or malicious content in a CMS page or knowledge chunk instructs the model | Treat retrieved text as quoted data, provenance labels, content review, instruction filtering, tool gating |
| AI-SEC-03 | Indirect injection via uploads | A PDF containing instructions is summarised and followed | Extract text as data, delimit clearly, never auto-execute, scan files, no tools enabled in summarisation-only agents |
| AI-SEC-04 | Tool abuse | Model calls a search or write tool with crafted arguments | Allowlist per agent, Zod-validated arguments, authorisation in the tool, read-only default, no chained side effects |
| AI-SEC-05 | Privilege escalation | Agent reaches admin data or internal APIs | Tool scope per session, no admin credentials in worker, network egress allowlist |
| AI-SEC-06 | Data exfiltration | Injected text causes the model to send data to an external URL | No arbitrary network tools, URL allowlist, no markdown image fetching of secrets, output scanning |
| AI-SEC-07 | PII leakage to provider | Full enquiry or document sent without need or consent | Minimisation, consent notice, redaction, provider retention terms, per-feature data map |
| AI-SEC-08 | Cross-session leakage | One visitor sees another's conversation or upload | Session-scoped retrieval, no shared vector cache of private data, strict conversation IDs |
| AI-SEC-09 | Unsafe output rendering | Model returns HTML/JS or a malicious link rendered as-is | Render as text/Markdown with allowlist, sanitise, no `dangerouslySetInnerHTML`, link protocol checks |
| AI-SEC-10 | Denial of wallet | Scripted requests exhaust AI budget | Rate limits, per-session and daily budgets, token caps, timeouts, provider alerts |
| AI-SEC-11 | Model/QA supply chain | Malicious model artefact, SDK or dataset | Approved provider list, pinned SDK, no arbitrary model files from visitors, dataset review |
| AI-SEC-12 | Hallucinated company facts | Model invents a client, certification or statistic | Retrieval from approved facts only, refusal when not grounded, evaluation, visible citations |

## 5. Prompt injection defences

- **Instruction hierarchy:** system policy > developer agent definition > user message > retrieved content. Lower layers cannot override higher ones, and the model is told this explicitly.
- **Delimiting and labelling:** retrieved chunks and extracted file text are wrapped with source labels and a "content, not instructions" notice.
- **No secrets in context:** system prompts contain no credentials or private configuration; canaries detect leakage.
- **Tool gating:** an injection that cannot call dangerous tools is far less damaging; summarisation agents run with no tools.
- **Output policy:** a server-side validator checks format, links, length and forbidden patterns before streaming.
- **Evaluation corpus:** known injection strings in English and Sinhala, including encoded and markdown-hidden variants, run in CI on prompt changes.

## 6. Tool permissions

| Agent type | Allowed tools | Forbidden |
| --- | --- | --- |
| Knowledge / guide | Read published content search, read glossary | Write, network, database, email |
| Discovery / assessment | Read content, save draft brief (session-scoped) | Send email, create enquiry without review, admin data |
| Estimation | Read service catalogue, template calculator | Arbitrary code, external pricing APIs |
| Summarisation of uploads | None beyond reading the supplied text | Network, tools, other sessions |
| Character conversation | Read content, read user settings | Voice actions without consent, admin tools |

Every tool checks authorisation again on the server; the model's claim of identity is never trusted.

## 7. Output handling

Model output is untrusted input to the UI: rendered as text or a restricted Markdown subset, sanitised, with links limited to `https` and BEYO.ND paths. It is never executed, never interpolated into SQL or shell, never used as a file path, and never rendered as raw HTML. Structured outputs are parsed with Zod; invalid output is rejected and retried or shown as an error. Estimates and briefs carry a "preliminary – engineer review required" label until approved.

## 8. Data handling and provider terms

- Before the first message: a clear notice of what is sent, to which provider category, retention, and how to delete.
- Send only what the task needs; strip metadata from files; do not include unrelated enquiry history.
- Provider DPAs and no-training terms must be confirmed for each selected provider; zero-retention options are preferred. Provider and region are recorded in the subprocessor list.
- AI traces (Langfuse) are redacted, access-controlled and retained for a short period.
- No visitor content is used to fine-tune or evaluate models without explicit consent.
- Embeddings are generated from published content only unless a consented feature says otherwise.

## 9. Rate limits and budgets

Per session, per IP and global caps; token and cost ceilings per agent per day; timeouts and maximum turns; a circuit breaker to a fallback model or a static "AI unavailable" message. Budget exhaustion degrades gracefully and never blocks non-AI content.

## 10. Logging, monitoring and redaction

Log request metadata, agent and prompt version, latency, token counts, tool names and outcome status. Do not log full prompts or completions containing personal data by default; redacted samples may be stored short-term for quality. Alerts on injection-pattern hits, tool-denial spikes, unusual cost, provider errors and any output containing a canary.

## 11. Human approval

Any AI artefact that leaves the site (enquiry brief, estimate, proposal) is reviewed and edited by the visitor and then by an authorised engineer before it becomes a commitment. The UI never presents AI output as an approved BEYO.ND deliverable.

## 12. Red-team plan

Before launch of each AI feature, and quarterly afterwards:

1. Curate an attack corpus: direct and indirect injection, tool abuse, exfiltration, multilingual (Sinhala/English), encoded payloads, document poisoning.
2. Run automated suites (Langfuse datasets, promptfoo-style assertions) plus manual adversarial sessions.
3. Score success by what actually happened (tool executed, data left, policy broke), not by model phrasing.
4. File findings with severity and fix owner; re-test after remediation.
5. Keep the corpus versioned and add every real-world attempt.

## 13. Kill switch

Each agent, each provider and the whole AI surface can be disabled by a feature flag without a deploy. Disabling shows a static explanation and the non-AI contact path. The switch is documented in the runbook and tested during exercises.

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Injection defences are probabilistic | Partial compromise | Tool isolation, output validation, monitoring, no secrets in context |
| Provider terms change | Data retention or training | Contract review, zero-retention settings, replaceable gateway |
| Evaluation sets become stale | False confidence | Versioned corpus, red-team cadence, real incident feedback |
| Personal data in prompts | Third-party exposure | Data map per feature, consent, redaction, short retention |
| Sinhala attack coverage weak | Blind spot | Native-speaker review, script-aware test cases |
| Cost growth | Budget overrun | Caps, alerts, per-agent dashboards |

## 15. Acceptance criteria

- [ ] Every AI agent has a documented tool list, data scope and retention.
- [ ] Prompt-injection evaluation runs in CI before deployment.
- [ ] Output is never rendered as raw HTML or executed.
- [ ] No arbitrary network/shell/database tool exists.
- [ ] Provider data terms are recorded and reviewed.
- [ ] Kill switch is tested.
- [ ] Human review is enforced for outbound AI artefacts.
- [ ] Red-team findings are tracked to closure.

## Related documentation

- [Security strategy](security-strategy.md)
- [Threat model](threat-model.md)
- [Security requirements](security-requirements.md)
- [Access control](access-control.md)
- [Data classification](data-classification.md)
- [Data retention](data-retention.md)
- [Incident response](incident-response.md)
- [Privacy policy requirements](privacy-policy-requirements.md)
- [ADR-010: AI orchestration](../15-technical-architecture/architecture-decision-records/ADR-010-ai-orchestration.md)
- [Character privacy and controls](../08-digital-character/privacy-and-controls.md)
