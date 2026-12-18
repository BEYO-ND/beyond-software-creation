# Voice Architecture

**Status:** Proposed · Sinhala speech quality Research Required
**Owner:** Voice/AI engineering lead (role) · Technical lead
**Audience:** backend/frontend engineers, AI engineers, security and privacy
**Last updated:** 2026-12-18
**Related requirements:** REQ-CHR-005, REQ-CHR-008, REQ-PRV-005, REQ-INT-001

---

## 1. Purpose

Specifies the technical voice pipeline for ORIN: capture, VAD, speech-to-text,
conversation orchestration, text-to-speech, streaming transport, provider
abstraction, noise handling, fallbacks, latency budgets, consent and cost
controls. No speech provider is selected yet.

## 2. Scope

Voice input and output mechanics. Behaviour rules are in
[conversational behaviour](conversational-behaviour.md); personality in
[voice personality](voice-personality.md); viseme mapping in
[lip-synchronization](lip-synchronization.md); data controls in
[privacy and controls](privacy-and-controls.md).

## 3. Pipeline Overview

```mermaid
flowchart LR
    MIC[Microphone] --> VAD[VAD + echo handling]
    VAD --> STT[Streaming STT]
    STT --> ORCH[Conversation orchestrator]
    ORCH --> LLM[LLM provider abstraction]
    ORCH --> TOOLS[Approved read-only tools]
    LLM --> TTS[Streaming TTS]
    TTS --> LIPSYNC[Viseme events / amplitude]
    TTS --> OUT[Audio out]
    LIPSYNC --> CHR[Character apertures]
    OUT --> CHR
    ORCH --> TXT[Transcript + captions]
```

Rules:

- Text path is always available and is the default on constrained devices.
- Audio never autoplays; microphone opens only after explicit consent.
- Every provider sits behind an adapter with a common interface.

## 4. Components

| Component | Responsibility | Key requirements |
| --- | --- | --- |
| Capture | `getUserMedia` with explicit constraints | Consent, device selection, stop/release |
| VAD | Detect speech start/end | 300–500 ms end-of-speech, barge-in |
| STT | Streaming and final transcript | Language tags, confidence, partials |
| Orchestrator | Turn management, prompt, tools, guardrails | Bounded tools, grounding |
| LLM | Generate response | Provider abstraction, streaming |
| TTS | Speak with viseme/word events | Low first-byte latency, voice consistency |
| Transport | WebSocket or WebRTC audio; SSE text | Reconnect, backpressure |

## 5. Provider Abstraction

Adapters expose `SttAdapter`, `TtsAdapter` and `RealtimeTransport` with
normalised sample rates (16 kHz in, 24 kHz out), language codes (`en`, `si`),
a shared error taxonomy and event shapes. Switching providers must not change
orchestrator logic.

Adapters normalise: sample rates (target 16 kHz input, 24 kHz output), language
codes (`en`, `si`), error taxonomy, and event shapes. Switching providers must
not change orchestrator logic.

## 6. Candidate Evaluation

Candidates are evaluated, not assumed. Example classes to benchmark:

| Class | Examples to evaluate | Notes |
| --- | --- | --- |
| STT | Whisper-family hosted/local, Azure Speech, Google Cloud Speech, AWS Transcribe | Sinhala support must be verified per provider |
| TTS | Azure Speech, Google Cloud TTS, Amazon Polly, ElevenLabs, open-source models | Voice identity and Sinhala quality must be verified |
| Realtime / VAD | Provider-native realtime APIs, LiveKit, Pipecat, Silero VAD | Transport, barge-in, latency |

No claim is made that any provider supports Sinhala well. `[RESEARCH REQUIRED:
benchmark STT/TTS across providers]`

**Sinhala availability check (accessed 2026-12-18).** Vendor language lists change frequently; re-verify before selection:

- **Azure AI Speech** lists `si-LK` (Sinhala, Sri Lanka) in its language-support tables. Feature and voice coverage is not uniform across STT, TTS and custom models; each product must be checked. Source: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support
- **Google Cloud TTS / Gemini-TTS** lists Sinhala (`si-LK`); the Gemini-TTS documentation marks it **Preview**. Standard/Neural voice availability must be confirmed separately. Source: https://docs.cloud.google.com/text-to-speech/docs/gemini-tts
- **ElevenLabs** lists Sinhala (`si`) among the 90+ languages of the Eleven v4 model family; its changelog (2026-12-14) notes that Professional Voice Cloning does not yet support the newly added languages. Source: https://elevenlabs.io/docs/overview/models
- **Sinhala ASR** is an active low-resource research area. Published Whisper fine-tunes report word error rates roughly in the 15–30% range on their own evaluation sets, while zero-shot performance is substantially worse. These figures are not comparable to BEYO.ND's conditions and do not substitute for the benchmark below. Research review: https://arxiv.org/abs/2610.05681

Listing a language is not evidence of quality. No provider is recommended until the benchmark is complete, and any Sinhala voice claim must quote measured results.

## 7. Sinhala Benchmark Plan

| Dimension | Values |
| --- | --- |
| Languages | Sinhala `si-LK`; English `en-LK` with `en-GB`/`en-US` reference; code-switched Sinhala–English |
| Accents | Colombo, Kandy/up-country, southern; 2 speakers minimum per region |
| Noise and input | Quiet, office, café (~55 dB), street (~65 dB), 16 kHz narrowband; phone headset, laptop mic, phone speaker |
| Metrics | WER, CER, sentence accuracy (STT); MOS 1–5, intelligibility %, naturalness, pronunciation of aspirated consonants and vowel length (TTS); first-audio latency; cost per minute |
| Reviewers | ≥ 3 native Sinhala listeners + 1 speech-language professional |
| Corpus | The 10 Sinhala sentences in [lip-synchronization](lip-synchronization.md) plus numbers, names, dates and refusal phrases |
| Deliverable | Provider scorecard with raw samples, scores and a recommendation per component |

Until this is complete, Sinhala voice is labelled experimental in the UI, and
text remains fully available.

## 8. Streaming and Transport

- Audio input streams in 20–100 ms frames; STT partials update captions.
- LLM output streams; TTS synthesises sentence-by-sentence for lower first-audio
  latency.
- Transport: WebSocket for prototype, WebRTC for production if jitter demands
  it; text uses HTTP streaming.
- Reconnection resumes within 2 s, else the turn restarts with a notice;
  backpressure drops frames rather than queueing unbounded audio.

## 9. Latency Budget

| Stage | Target | Maximum |
| --- | --- | --- |
| End-of-speech detection | 300 ms | 500 ms |
| STT final transcript | 250 ms | 600 ms |
| Orchestration + LLM first token | 500 ms | 900 ms |
| TTS first audio byte | 250 ms | 400 ms |
| Network overhead (combined) | 150 ms | 300 ms |
| **First audio to Visitor** | **≤ 2.0 s** | **≤ 3.0 s** |

If the first audio exceeds 1.2 s, ORIN shows a "thinking" state with a visual
cue; if it exceeds 3 s, it speaks a short holding phrase or offers text.

## 10. Noise Handling

- Echo cancellation, noise suppression and auto-gain via `getUserMedia`
  constraints where available; the VAD threshold adapts to noise but never
  opens the mic itself.
- Low-confidence transcripts are confirmed ("I heard… is that right?"); if
  noise is too high, ORIN suggests text mode rather than guessing.
- No speaker identification or voice fingerprinting is performed.

## 11. Fallbacks

| Failure | Fallback |
| --- | --- |
| STT unavailable | Text input |
| TTS unavailable | Text response + captions |
| Provider timeout | Retry once, then text |
| Network loss | End turn with notice; keep transcript |
| Microphone denied | Text mode; explain how to enable |
| Unsupported language | Best-effort with a quality notice, or text |

## 12. Consent and Privacy Flow

1. The Visitor presses Start (or the mic button).
2. A short notice explains what is recorded, why, where it is sent, how long it
   is kept, and requires explicit consent before mic access.
3. A visible indicator shows when the mic is live; stop, mute and text switch
   are always present.
4. Audio is not stored by default; provider handling is documented in
   [privacy and controls](privacy-and-controls.md).

## 13. Cost Controls

- Per-session minute and token caps with a polite limit message.
- Sentence-level TTS avoids synthesising cancelled speech; LLM output is capped
  by a response length policy.
- Aggregate usage dashboards (no per-Visitor profiling); provider cost is
  monitored against `[OWNER INPUT REQUIRED: monthly AI budget]`.

## 14. Security

- Ephemeral client tokens; provider keys never reach the browser.
- Rate limiting and Turnstile on session creation.
- Prompt-injection defences at the orchestrator, not only in the prompt.
- Audio frames stay in memory and never enter logs; room/session IDs are random.

## 15. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Sinhala quality poor | Unusable voice for half the audience | Honest labels, text fallback, benchmark first |
| Latency above budget | Feels broken | Streaming, sentence TTS, thinking state |
| Provider lock-in | Cost and agility | Adapter interfaces |
| Mic privacy concerns | Distrust | Explicit consent, visible indicator, no storage |

## 16. Acceptance Criteria

- [ ] All providers are behind the documented interfaces.
- [ ] Consent precedes any microphone access.
- [ ] First-audio latency targets are measured on the device matrix.
- [ ] Text mode is complete and never dependent on voice.
- [ ] Sinhala scorecard exists before any Sinhala voice claim; no audio content appears in logs.

## Related documentation

- [Conversational behaviour](conversational-behaviour.md)
- [Voice personality](voice-personality.md)
- [Lip-synchronization](lip-synchronization.md)
- [Privacy and controls](privacy-and-controls.md)
- [Facial animation](facial-animation.md)
- [Architecture overview](../15-technical-architecture/architecture-overview.md)
