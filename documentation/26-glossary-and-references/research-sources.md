# Research Sources

**Status:** Living register
**Last updated:** 2026-12-18

---

## 1. Purpose

Records where research came from, when it was accessed, what was concluded and what remains unverified. It prevents plausible-sounding but unsourced claims from entering the documentation.

## 2. Method

- Prefer primary sources: standards bodies, official project documentation, regulators.
- Record the query/topic, source URLs, access date and conclusion.
- Separate **verified now** from **model knowledge** and from **[RESEARCH REQUIRED]**.
- Never claim a competitor fact, current price or provider capability without a source.
- Legal and privacy conclusions are **not** legal advice; counsel must validate.

## 3. Research conducted on 2026-12-18

### 3.1 WCAG 2.2 status

- Query: "WCAG 2.2 W3C recommendation latest version".
- Sources consulted:
  - https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22 (W3C WAI)
  - https://www.w3.org/TR/WCAG22/ (specification)
  - https://w3.org/press-releases/2025/wcag22-iso-pas (W3C press release)
  - https://accessible-eu-centre.ec.europa.eu/content-corner/news/wcag-22-officially-w3c-recommendation-2023-10-06_en
- Findings:
  - WCAG 2.2 became a W3C Recommendation on 5 October 2023.
  - A 2025 W3C press release states WCAG 2.2 was approved as ISO/IEC 40500:2025.
  - Secondary sources report a current Recommendation dated 12 December 2024; the exact dated version must be checked directly at implementation.
- Conclusion: targeting WCAG 2.2 AA is correct and current. Sources are valid as of access date.

### 3.2 Sri Lanka Personal Data Protection Act

- Query: "Sri Lanka Personal Data Protection Act No. 9 of 2022 official".
- Sources consulted:
  - https://dpa.gov.lk/Background (Data Protection Authority)
  - https://pdpa.com.lk/legal-library
  - https://trc.gov.lk/content/files/policy/data-protection-act.pdf (Act text)
  - https://www.cbsl.gov.lk/ (annual report excerpt)
  - https://rtisrilanka.lk/en/the-personal-data-protection-act-is-to-be-fully-enforced-from-next-march (secondary, phased enforcement)
- Findings:
  - The Personal Data Protection Act, No. 9 of 2022 was certified on 19 March 2022.
  - Implementation has been phased; the Data Protection Authority is at dpa.gov.lk.
  - Secondary sources discuss staged enforcement dates; these must be verified with the DPA or counsel.
- Conclusion: the Act is relevant to the website's personal data processing. Applicability, obligations and current enforcement dates require legal review. No compliance is claimed.

### 3.3 Three.js WebGPU renderer

- Query: "Three.js WebGPU renderer official documentation status".
- Sources consulted:
  - https://threejs.org/docs/pages/WebGPURenderer.html
  - https://threejs.org/manual/en/webgpurenderer
  - https://github.com/pmndrs/react-three-examples (R3F examples spec)
- Findings:
  - `WebGPURenderer` is documented as the modern alternative to `WebGLRenderer`, designed primarily for WebGPU but able to use a WebGL2 backend (`forceWebGL`).
  - WebGPU support varies by browser, OS, GPU and driver; secondary sources indicate broad but not universal availability.
- Conclusion: ADR-003's "WebGL2 baseline, WebGPU progressive" strategy is supported. Capability detection and fallback remain mandatory.

### 3.4 Sinhala speech technology availability

- Query: Sinhala support across speech providers and Sinhala ASR research.
- Sources consulted:
  - https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support (Azure AI Speech)
  - https://docs.cloud.google.com/text-to-speech/docs/gemini-tts (Google Gemini-TTS)
  - https://elevenlabs.io/docs/overview/models and https://elevenlabs.io/docs/changelog/2026/12/14.md (ElevenLabs)
  - https://arxiv.org/abs/2610.05681 (review of low-resource Sinhala ASR)
  - https://huggingface.co/SinhaSpeech/whisper-small-sinhala-experiments (fine-tuned Whisper models)
- Findings:
  - Azure language-support tables list `si-LK` for speech, though feature/voice coverage varies.
  - Google lists Sinhala; Gemini-TTS marks `si-LK` as **Preview**.
  - ElevenLabs lists Sinhala among 90+ languages for Eleven v4; voice cloning does not yet support the newly added languages.
  - Sinhala ASR research reports Whisper fine-tunes around 15–30% WER on their own sets and materially worse zero-shot results. Results are not comparable across datasets.
- Conclusion: Sinhala speech is available in some form from several vendors, but quality is unproven. The benchmark plan in `08-digital-character/voice-architecture.md` remains mandatory. No provider is selected.
- Limitations: Vendor listings change; no audio was tested in this phase.

### 3.5 WebGPU browser support

- Query: WebGPU support across browsers in 2026.
- Sources: https://caniuse.com/webgpu · https://web.dev/blog/webgpu-supported-major-browsers · https://enterno.io/en/s/research-webgpu-adoption-browsers-2026 (secondary analysis of caniuse data)
- Findings: web.dev reports WebGPU supported in Chrome, Edge, Firefox and Safari. caniuse records uneven coverage (Firefox on Android, some Linux driver configurations, older OS versions). The 2026 analysis reports full support for roughly 84% of global page views.
- Conclusion: WebGL2 baseline with progressive WebGPU is correct. Capability detection remains mandatory.
- Limitations: percentages change; global figures are not target-market figures.

### 3.6 Sinhala font licensing

- Query: licensing and Sinhala coverage of candidate fonts.
- Sources: https://github.com/mooniak/abhaya-libre-font · https://fonts.google.com/noto/specimen/Noto+Sans+Sinhala
- Findings: Abhaya Libre is OFL-1.1 and documents OpenType support for Sinhala, Pali and Sanskrit; Noto Sans Sinhala is available on Google Fonts. Yaldevi was not verified.
- Conclusion: at least two safe Sinhala families exist. Yaldevi remains `[RESEARCH REQUIRED]` until its licence is checked.
- Limitations: licence is not visual quality; native-speaker testing is still required.

### 3.7 WhatsApp template languages

- Query: Sinhala WhatsApp message templates.
- Sources: https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review · https://broadchat.in/lk/guides/get-whatsapp-business-api-sri-lanka (secondary)
- Findings: Meta reviews templates; each language is submitted and reviewed as a separate template. Secondary sources list Sinhala (`si_LK`) as an available template language.
- Conclusion: Sinhala templates are plausible but must be confirmed in WhatsApp Manager with a real business account before planning depends on them.
- Limitations: no live account test was possible; pricing and category rules remain open.

### 3.8 Competitor positioning snapshot

- Query: public positioning of a Sri Lankan product-engineering company (99x).
- Sources: https://economynext.com/sri-lankas-99x-launches-ai-hub-to-monitor-performance-and-spending-on-ai-tools-285955/ · https://www.newswire.lk/business/99x-launches-agentri-ai-an-enterprise-grade-agentic-orchestration-platform/
- Findings: 99x publicly positions itself as a global product engineering company with roots in Sri Lanka, has announced AI-focused platforms and an AI Hub, and is described in secondary reports as headquartered in Norway.
- Conclusion: illustrates the offshore/product-engineering archetype. It is not a full competitive assessment and no capability judgement is made.
- Limitations: single company, public marketing claims, not independently verified.

### 3.9 Sri Lanka PDPA guidance and enforcement

- Query: Data Protection Authority guidance and dates.
- Sources: https://dpa.gov.lk/guidelines · https://dpa.gov.lk/media/DPA_Circular_012026_E.pdf · https://www.dlapiperdataprotection.com/index.html?t=law&c=LK · https://bizadvisor.lk/handbook/personal-data-protection-act (secondary)
- Findings: the DPA is operating and has published draft regulations on Data Protection Officer appointment (Section 20) and a 2026 circular for public-sector DPOs. Secondary sources indicate full obligations from 1 January 2027 and, currently, no registration or licence process.
- Conclusion: plan as if PDPA duties apply from 2027, but confirm scope, dates and DPO thresholds with Sri Lankan counsel.
- Limitations: dates and obligations come partly from secondary sources; this is not legal advice.

### 3.10 CMS comparison

- Query: Payload vs Sanity vs Strapi in 2026.
- Sources: https://gmi.software/blog/payload-cms-vs-strapi-vs-sanity · https://kanopylabs.com/blog/payload-vs-strapi-vs-sanity-headless-cms · https://blog.codercops.com/blog/headless-cms-comparison-sanity-contentful-strapi-payload-2026 (all secondary)
- Findings: Payload is consistently described as TypeScript/Next.js-native and self-hostable; Sanity as editor-first and hosted; Strapi as a framework-agnostic Node CMS. Stated entry prices vary by author and date.
- Conclusion: supports the ADR-004 shortlist. A hands-on spike is still required; pricing must be checked officially at procurement.
- Limitations: secondary blog comparisons; no official price verification in this phase.

### 3.11 Sinhala search behaviour

- Query: how Sri Lankan users search.
- Sources: https://engagelanka.com/blog/seo-sri-lanka-guide · https://unid.lk/blog/how-to-rank-sinhala-website-google · https://seospecialistlk.com/seo-strategies-improve-google-rankings-sri-lanka · https://elephantlabs.lk/news/seo-small-business-sri-lanka
- Findings: practitioner sources agree that users search in English, Sinhala Unicode, Tamil and Singlish (Sinhala transliterated into Latin script), and that few competitors target Sinhala or Singlish queries.
- Conclusion: include transliteration variants in keyword research and natural English/FAQ content; do not create thin duplicate pages; keep hreflang by language.
- Limitations: practitioner opinion, not measured search data. Validate with Search Console after launch.

### 3.12 Accessible 3D web experiences

- Query: WebGL/canvas accessibility best practices.
- Sources: https://sadovei.dev/notes/accessible-3d-hotspots · https://emit-solution.com/en/blog/webgl-accessibility · https://intelligentgraphicandcode.com/development/threejs-interfaces/accessibility · https://www.w3.org/WAI/standards-guidelines/wcag/
- Findings: canvas content is absent from the accessibility tree; best practice is a DOM mirror, hiding only the canvas (not the whole region), keyboard hotspots, releasing orbit controls so touch scrolling is not trapped, reduced-motion support, and accessible controls with AA contrast.
- Conclusion: corroborates `07-three-dimensional-experience/accessibility-fallbacks.md`; no architecture change.
- Limitations: practitioner guidance, not a formal conformance test.

### 3.13 Browser lip-sync tooling

- Query: open-source real-time lip-sync and viseme tools.
- Sources: https://github.com/Amoner/lipsync-engine · https://github.com/met4citizen/HeadAudio · https://github.com/OpenFaceFX/OpenFaceFX · https://github.com/Lumonopolis/lipsync-2d · https://www.libhunt.com/topic/lip-sync
- Findings: open-source options include AudioWorklet-based viseme detection, offline viseme animation from audio + transcript (Rhubarb-style, OpenFaceFX), and small ONNX models claiming multilingual support. Licences vary (MIT, Apache-2.0 and others).
- Conclusion: useful for prototyping; provider phoneme/viseme timing remains preferred for production. Licences must be reviewed.
- Limitations: no tool was tested; claims are project-authored.

### 3.14 AI agent orchestration practice

- Query: production agent orchestration and tool-use practices.
- Sources: https://www.getorchestra.io/knowledge-hub/glossary/agent-orchestration · https://bowtie.co/ai-agent-orchestration/ · https://mlflow.org/articles/ai-agent-tool-use-best-practices-for-practitioners
- Findings: consistent recommendations are explicit step/token/time/tool budgets with halt-and-escalate behaviour, task contracts and stop conditions, least-privilege tool permissions, credential vaults, and auditing of every tool call.
- Conclusion: corroborates `10-ai-ecosystem/agent-orchestration.md` (budgets, timeouts, traces); no change needed.
- Limitations: industry guidance, not peer-reviewed evidence.

### 3.15 Three.js performance practice

- Query: Three.js draw-call, instancing and batching guidance.
- Sources: https://bersus.io/insights/creative-dev/threejs-optimizing-instancing-and-batching · https://utsubo.com/blog/threejs-best-practices-100-tips · https://threejsresources.com/guides/performance-optimization
- Findings: practitioners recommend roughly ≤100 draw calls per frame on mobile, aggressive instancing/batching, LOD, compressed textures and memory hygiene.
- Conclusion: corroborates `07-three-dimensional-experience/performance-strategy.md` (≤60 low, ≤100 medium, ≤160 high, ≤240 ultra); no change.
- Limitations: rule-of-thumb figures vary by scene and device.

### 3.16 Indicative hosting pricing

- Query: unit pricing for AWS Fargate, RDS PostgreSQL, Vercel Pro and Cloudflare plans.
- Sources: https://aws.amazon.com/fargate/pricing/ · https://aws.amazon.com/rds/postgresql/pricing/ · https://vercel.com/docs/plans/pro-plan · https://www.cloudflare.com/plans/
- Findings (us-east-1 list prices, 2026-12-18): Fargate $0.04048/vCPU-hour + $0.004445/GB-hour; RDS `db.t4g.micro` ~$0.016/hour Single-AZ; Vercel Pro $20/seat/month including $20 credit; Cloudflare Pro $20/month annual ($25 monthly), Business $200 ($250).
- Conclusion: both AWS and Vercel are viable at low traffic. The AWS footprint's fixed components likely dominate early costs; Vercel's entry fee excludes database and metered compute. Build a workload-based cost model before selection.
- Limitations: prices are volatile, region-dependent and exclude many components; secondary sources were used for some instance rates and must be re-checked at procurement.

## 4. Research referenced but not yet conducted

These topics are marked `[RESEARCH REQUIRED]` in the documentation and need scheduled work with sources recorded here:

| Topic | Where it matters | Owner |
| --- | --- | --- |
| Sinhala STT/TTS quality across providers | Character, voice architecture | AI lead |
| Current pricing for AWS, Vercel, AI and voice providers | Hosting evaluation, cost | Owner/technical lead (hosting units in §3.16; AI/voice pricing pending) |
| Competitor positioning and experience patterns | Business strategy, originality research | Marketing/design (partial snapshot in §3.8) |
| Current CMS feature comparison | ADR-004 validation | Technical lead (secondary review in §3.10; hands-on spike pending) |
| WebGL2/WebGPU device distribution of target audiences | 3D device strategy | 3D lead (global WebGPU check in §3.5) |
| Search engine behaviour for Sinhala content | SEO | SEO specialist (practitioner findings in §3.11; field data pending) |
| Legal duties under Sri Lanka PDPA and GDPR applicability | Privacy | Counsel (DPA guidance noted in §3.9; legal advice still required) |
| Font licensing and Sinhala font quality | Typography | Design lead (licence partly verified in §3.6; quality test pending) |
| WhatsApp Business template approval rules | Communications | Ops (language availability checked in §3.7; approval pending) |
| Payment/portal requirements | Future portal | Owner |

## 5. Model-knowledge caveat

Parts of this documentation rely on the authors' training knowledge, which may be incomplete or out of date, especially for product versions, prices and legal dates. Anything version-sensitive is marked for verification rather than asserted.

## 6. Adding a source

```
### Topic
- Query / purpose:
- Source(s): `title` (`url`)
- Accessed: YYYY-MM-DD
- Findings:
- Conclusion:
- Limitations:
```

## 7. Source quality ranking

1. Standards bodies and regulators.
2. Official project documentation.
3. Peer-reviewed papers.
4. Vendor engineering blogs (with caution).
5. General blog posts (only as leads).

## Related documents

- [Technical references](technical-references.md)
- [Documentation conventions](documentation-conventions.md)
- [Open questions](../00-project-governance/open-questions.md)
