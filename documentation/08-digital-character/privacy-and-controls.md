# Privacy and Controls

**Status:** Proposed · retention values Owner Input Required
**Owner:** Privacy lead · Character Lead (role)
**Audience:** privacy, security, product, design, frontend, AI engineering
**Last updated:** 2026-12-18
**Related requirements:** REQ-CHR-006, REQ-CHR-007, REQ-PRV-002, REQ-PRV-004, REQ-PRV-005, REQ-AI-007

---

## 1. Purpose

Defines every control a Visitor has over ORIN, what data leaves the device, who
receives it, how long anything is kept, and how consent is obtained and
withdrawn. The Character must be safe to ignore, safe to try, and safe to leave.

## 2. Scope

Covers the Character and voice experiences. General site privacy is governed by
the privacy documents under `16-security-and-privacy/` and the site privacy
policy.

## 3. Principles

1. **Off by default.** No autoplay, no auto-open, no auto-listening.
2. **Explicit consent.** Microphone and AI processing require a clear action.
3. **Minimal data.** Send only what the task needs.
4. **Granular controls.** Mute is not the same as close.
5. **Revocable.** Stop, delete and switch to text at any time.
6. **No training.** Visitor data is never used for model training
   (REQ-AI-007, D-012).
7. **Honest.** ORIN says it is an AI, and the notice says where data goes.

## 4. Control Inventory

| Control | Where | Effect | Default |
| --- | --- | --- | --- |
| Start | Launcher / stage | Begins a session, text first | Off |
| Pause | Conversation panel | Stops speech and generation; keeps state | – |
| Resume | Conversation panel | Continues the session | – |
| Mute | Panel / keyboard `M` | Audio off; captions remain | – |
| Disable audio | Settings | Voice output unavailable for the session | – |
| Disable animation | Settings | Static pose; voice/text still available | Follows OS |
| Text / voice toggle | Panel / `T` | Chooses input/output mode | Text |
| Language switch | Panel / `L` | English ↔ Sinhala | Page locale |
| Captions | Panel | Always on when audio plays | On |
| Transcript | Panel | Full readable conversation | Available |
| Clear conversation | Panel | Deletes the session content | – |
| Delete conversation | Panel | Requests deletion of any stored copy | – |
| Close | Panel / `Esc` | Ends session, releases mic | – |

Every control has a visible label, a keyboard path and a screen-reader name.
Controls are never colour-only or icon-only.

## 5. Session Lifecycle

1. **Invitation:** a small launcher, dismissible, no auto-open.
2. **Consent:** panel explains AI nature, data use, retention and language
   quality; Visitor chooses text or voice.
3. **Active:** microphone indicator visible; stop always available.
4. **Pause/idle:** after 2 minutes of inactivity ORIN offers to end; it does not
   listen while idle.
5. **End:** mic released, audio stopped, transcript offered for copy/download.
6. **Retention:** per the table below.

## 6. Data Flows and Recipients

| Data | Sent to | Purpose | Stored by BEYO.ND |
| --- | --- | --- | --- |
| Microphone audio | STT provider | Convert speech to text | No by default |
| Transcript text | LLM provider | Generate the answer | Per retention policy |
| Answer text | TTS provider | Synthesise speech | No |
| Language and locale | Providers | Routing and voice selection | Session only |
| Aggregate errors/latency | BEYO.ND monitoring | Reliability | Non-identifying |
| Visitor preferences | Browser local storage | Remember mute/language | On device |

Provider recipients are named in the UI notice when known and listed in the
privacy policy. Every provider requires a data processing agreement, no-training
terms, region selection where available, and the shortest retention option.
Providers are `[OWNER INPUT REQUIRED: final provider list]` pending selection.

## 7. Retention and Deletion

| Item | Proposed default | Status |
| --- | --- | --- |
| Raw audio | Not stored | Proposed |
| Live transcript | Session memory only | Proposed |
| Stored conversation log | Off by default | Proposed |
| If enabled, conversation log | 30 days | `[OWNER INPUT REQUIRED: retention period]` |
| Aggregate metrics | 12 months | `[OWNER INPUT REQUIRED]` |
| Enquiry content (if submitted) | Per enquiry privacy policy | Pending |

Deletion: "Delete conversation" removes the stored copy and returns a reference;
email deletion requests are handled through the documented DSAR workflow,
within the retention window. Deletion of provider-side data depends on provider
capabilities and is described honestly.

## 8. Consent

Consent is:

- Specific: mic, AI processing and optional log storage are separate.
- Informed: purpose, recipients, retention and language quality are stated.
- Revocable: stop/close ends processing; delete removes stored content.
- Not bundled: refusing voice must not block text help.

Consent screens are available in English and Sinhala, with native review of the
Sinhala text before launch. Consent text is versioned.

## 9. Minors

ORIN is a professional-site guide, not a children's product. No personal data is
knowingly collected from children. Proposed handling: if a Visitor says they are
under 16, ORIN keeps the exchange brief and general, points to the public pages,
and does not offer voice sessions or enquiry drafting. Age thresholds and
guardian consent require legal advice `[RESEARCH REQUIRED: legal review of minors
policy in Sri Lanka and international markets]`.

## 10. Sensitive Data

ORIN asks Visitors not to share passwords, payment details, medical records or
other sensitive data, and can detect common patterns and warn. It never requests
such data. Uploads are not part of the Character conversation in the initial
scope.

## 11. Security Measures

- TLS everywhere; ephemeral tokens; keys server-side.
- Rate limits and abuse protection on session creation.
- No audio or transcript in application logs by default.
- Access to retained logs is role-restricted and audited.
- Prompt-injection and data-exfiltration tests are part of release gates.
- Data is processed in documented regions where providers allow it.

## 12. Transparency

A short "How ORIN works" panel states: it is an AI, which providers process which
data, how long content is kept, how to delete it, and how Sinhala quality is
rated. It links to the privacy policy and the AI principles documents.

## 13. Accessibility of Controls

- All controls keyboard reachable, labelled and visible at 200% zoom.
- Transcript is a semantic list with speaker labels.
- Language switch announces the new language to screen readers.
- Reduced-motion preference is honoured without disabling controls.
- Sinhala UI strings are reviewed for correct rendering and language metadata.

## 14. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Mic left open | Privacy breach | Indicator, idle timeout, close releases track |
| Provider retains audio | Compliance risk | DPA, zero-retention settings, documented honestly |
| Consent fatigue | Ignored notices | Short plain text, granular choices |
| Sinhala consent unclear | Uninformed consent | Native legal review |
| Retention drift | Excess data | Config as code, audit |

## 15. Acceptance Criteria

- [ ] No audio plays or mic opens without an explicit Visitor action.
- [ ] Every control in the inventory exists and is keyboard accessible.
- [ ] Data-flow table matches the privacy policy and provider DPAs.
- [ ] Retention values are approved and enforced in configuration.
- [ ] Deletion path is tested end-to-end.
- [ ] Minors guidance has legal sign-off before launch.
- [ ] Sinhala consent and notice copy is natively reviewed.

## Related documentation

- [Voice architecture](voice-architecture.md)
- [Conversational behaviour](conversational-behaviour.md)
- [Character identity](character-identity.md)
- [Accessibility fallbacks](../07-three-dimensional-experience/accessibility-fallbacks.md)
- [Decision register](../00-project-governance/decision-register.md)
- [MASTER_REQUIREMENTS](../MASTER_REQUIREMENTS.md)
