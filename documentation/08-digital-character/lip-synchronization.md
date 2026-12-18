# Lip-Synchronization

**Status:** Proposed · Sinhala quality Research Required
**Owner:** Character Lead (role) · Speech engineering
**Audience:** speech engineers, technical animators, i18n reviewers, QA
**Last updated:** 2026-12-18
**Related requirements:** REQ-CHR-005, REQ-CHR-008, REQ-I18N-002

---

## 1. Purpose

Defines how ORIN's aperture animation follows speech: the phoneme-to-viseme
mapping, timing sources, smoothing, fallback behaviour, quality metrics and the
specific challenges of Sinhala.

## 2. Scope

Covers visual speech synchronisation for English and Sinhala. The rig is in
[facial animation](facial-animation.md); voice providers in
[voice architecture](voice-architecture.md).

## 3. Position

Lip-sync is an **enhancement**, never the sole channel. Captions and transcripts
are always available. ORIN has no mouth; visemes modulate light apertures, so
the effect is intentionally subtle and readability never depends on it.

## 4. Timing Sources

| Source | Precision | Availability | Use |
| --- | --- | --- | --- |
| TTS phoneme/viseme events | High (per phoneme) | Provider-dependent | Preferred |
| Forced alignment on TTS audio | Medium–high | Offline or server tool | When events are absent |
| Text-to-phoneme estimate + duration model | Medium | Always possible | Preparation before audio |
| Audio amplitude envelope | Low | Always | Fallback and emphasis |
| None | – | – | Static attentive pose + captions |

Priority: TTS events → forced alignment → estimated timing → amplitude fallback.
The chosen source is recorded in the session diagnostics (not visible content).

**Open-source tooling (desk research, 2026-12-18):** offline viseme generators
(such as Rhubarb-style tools), browser AudioWorklet viseme detectors and small
ONNX viseme models exist and can accelerate prototyping. They do not replace
provider phoneme timing for production quality, and each project's licence
(MIT, Apache-2.0 or other) must be reviewed before use. Sources are recorded in
[research sources](../26-glossary-and-references/research-sources.md).

## 5. Viseme Set

Twelve shared visemes: `sil`, `PP`, `FF`, `TH`, `DD`, `SS`, `KK`, `AA`, `EH`,
`II`, `OH`, `UU` ([facial animation](facial-animation.md) §6).

## 6. English Mapping (ARPAbet Examples)

| Viseme | Phonemes | Example |
| --- | --- | --- |
| `sil` | silence, pause | "stop" |
| `PP` | P, B, M | **p**in, **b**in, **m**ap |
| `FF` | F, V | **f**an, **v**an |
| `TH` | TH, DH | **th**in, **th**is |
| `DD` | T, D, N, L | **t**in, **d**in, **n**et, **l**ap |
| `SS` | S, Z, SH, ZH, CH, JH | **s**ip, **z**ip, **sh**ip |
| `KK` | K, G, NG | **c**at, **g**o, si**ng** |
| `AA` | AA, AE, AH | f**a**ther, c**a**t, **u**p |
| `EH` | EH, EY | b**e**d, s**ay** |
| `II` | IH, IY | s**i**t, s**ee** |
| `OH` | AO, OW, OY | l**aw**, g**o**, b**oy** |
| `UU` | UW, UH, W | t**oo**, b**oo**k, **w**e |

Diphthongs blend between their endpoints (for example `AW` blends `AA` → `UU`).

## 7. Sinhala Considerations

Sinhala is an abugida written with an inherent vowel, with vowel signs modifying
consonants, and it distinguishes vowel length, aspiration and prenasalised
stops.

| Challenge | Implication |
| --- | --- |
| Abugida script → phonemes | Requires grapheme-to-phoneme rules, not character mapping |
| Inherent vowel | A bare consonant may carry /a/; must be modelled |
| Vowel length | Long vowels hold the viseme longer |
| Aspiration (/kʰ/, /gʰ/, …) | Shares a viseme with its unaspirated pair; timing differs |
| Prenasalised stops (/ⁿd/, /ⁿg/) | Brief nasal closure → `PP`/`DD` blend |
| English loanwords | Code-switch segments need the English mapping |
| Regional variation | Coastal and up-country pronunciation differ; one neutral reference needed |

Sinhala viseme coverage is a design proposal, not a validated product.
`[RESEARCH REQUIRED: benchmark STT/TTS across providers]` before any quality
claim.

## 8. Smoothing and Coarticulation

- Viseme targets are blended over 30–50 ms; no snapping.
- Adjacent visemes influence each other (simple coarticulation window of two
  phonemes).
- Bilabial closures are shortened rather than exaggerated.
- A minimum hold of 40 ms prevents flicker on short phonemes.
- Animations are capped at 60 Hz and skip updates when the character is off
  screen.

## 9. Amplitude Fallback

When no phoneme data exists: compute a smoothed RMS envelope from the TTS
stream, map to aperture openness plus a slow pseudo-viseme alternation based on
spectral centroid. The result must be clearly "speaking" without pretending to
be accurate lip-sync. Captions remain the source of truth.

## 10. Evaluation Plan (Sinhala and English)

`[RESEARCH REQUIRED: benchmark STT/TTS across providers]`

| Dimension | Values |
| --- | --- |
| Languages | Sinhala (si-LK), English (en-LK, en-GB reference) |
| Accents | Colombo English, up-country English, Sinhala with heavy English code-switching |
| Noise | Quiet room, office (~45 dB), café (~55 dB), street (~65 dB), low-bandwidth 16 kHz |
| Participants | ≥ 3 native listeners per language, plus 1 speech-language reviewer |
| Metrics | WER, CER for STT; MOS (1–5) and intelligibility (%) for TTS; viseme alignment error (ms); turn latency |
| Corpus | 10 Sinhala sentences, 5 English, 5 code-switch, plus numbers, names, and "not sure" phrases |

Sample sentences:

English:
1. "Hello, I'm ORIN, a digital being made by BEYO.ND."
2. "I'm not a person. I'll always tell you that."
3. "I'm not sure about that. I can check what BEYO.ND has published."
4. "You can stop me at any time, or switch to text."

Sinhala (draft, native review required):
1. "ආයුබෝවන්, මම ඕරින්. මම BEYO.ND නිර්මාණය කළ ඩිජිටල් ජීවියෙක්."
2. "මම මිනිසෙක් නොවෙමි. එය මම සැමවිටම පවසමි."
3. "ඒ ගැන මට විශ්වාසයක් නැහැ. BEYO.ND ප්‍රකාශ කළ දේ මට පරීක්ෂා කළ හැක."
4. "ඔබට ඕනෑම වේලාවක මා නවත්වන්න, නැත්නම් ලිඛිත ආකාරයට මාරු වෙන්න පුළුවන්."

No provider is assumed to support Sinhala well; results decide.

## 11. Quality Metrics

| Metric | Target (proposed) | Measurement |
| --- | --- | --- |
| Viseme alignment error | ≤ 80 ms median | Annotated reference clips |
| Visible jitter | None at 1× playback | Frame review |
| Intelligibility with captions off | Not a goal for ORIN | – |
| Caption accuracy | ≥ 98% word accuracy for English | Human review |
| Sinhala caption accuracy | `[RESEARCH REQUIRED]` | Native review |

## 12. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Provider lacks phoneme events | Approximate sync | Forced alignment or amplitude |
| Sinhala G2P errors | Wrong visemes | Rule review by native linguist |
| Over-animated apertures | Uncanny | Subtle caps and review |
| Latency between audio and animation | Broken illusion | Clock on audio time, not network time |

## 13. Acceptance Criteria

- [ ] Every viseme in the shared set has a mapping row for English.
- [ ] Sinhala mapping is documented as provisional with a review plan.
- [ ] Timing source priority is implemented and logged.
- [ ] Amplitude fallback is clearly generic and never claims accuracy.
- [ ] Captions are available whenever speech plays.
- [ ] Evaluation plan is approved before any Sinhala quality statement.

## Related documentation

- [Facial animation](facial-animation.md)
- [Animation specification](animation-specification.md)
- [Voice personality](voice-personality.md)
- [Voice architecture](voice-architecture.md)
- [Privacy and controls](privacy-and-controls.md)
- [MASTER_REQUIREMENTS](../MASTER_REQUIREMENTS.md)
