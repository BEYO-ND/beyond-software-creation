# Technology Evaluation

**Status:** Proposed · final stack approval pending owner/technical lead
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-001, REQ-ARC-002, REQ-ARC-003

---

## 1. Purpose

To evaluate candidate technologies against BEYO.ND's requirements and justify
the recommendations. Popularity is not a criterion; fit, security, cost,
maintainability and lock-in are.

## 2. Evaluation criteria

| Criterion | Weight (qualitative) | What we look for |
| --- | --- | --- |
| Requirement fit | High | SSR/SEO, 3D, i18n, CMS, privacy, AI |
| Ecosystem maturity | High | Maintained, documented, hiring pool |
| Security posture | High | Audits, track record, least privilege |
| Accessibility support | High | DOM semantics, community patterns |
| Performance | High | Bundle size, rendering model |
| Total cost | Medium | Licences + hosting + operations |
| Lock-in | Medium | Open formats, exit paths |
| Team velocity | High | TypeScript familiarity, tooling |
| Maintainability | High | Boring, well-supported choices |

## 3. Frontend framework

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **Next.js (App Router)** | SSR/SSG/RSC, SEO, image/font optimisation, huge ecosystem, Vercel or self-host | Complexity, framework coupling, frequent changes | **Recommended** (ADR-001) |
| Astro | Excellent static content, islands, fast | Less natural for app-like AI/case features; R3F integration less mature | Alternative for a content-only site |
| Remix / React Router | Web fundamentals, good forms | Smaller ecosystem for the full scope | Rejected for now |
| SvelteKit | Lean, fast, elegant | Smaller talent pool; React 3D ecosystem | Rejected |
| Nuxt | Strong Vue ecosystem | Team standard is React/TS | Rejected |
| Custom | Total control | Unjustified cost | Rejected |

**Why Next.js:** the site is a hybrid of content, interactive apps, 3D and AI
flows. App Router gives server-rendered HTML for SEO and accessibility,
route-level code splitting for heavy 3D chunks, server actions for forms and a
mature deployment story. The cost is framework complexity, mitigated by strict
conventions and limited feature adoption.

## 4. Language

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **TypeScript** | Type safety across frontend/backend/AI, huge ecosystem | Build step; type complexity | **Recommended** (ADR-002) |
| Python (whole stack) | AI libraries, Django/FastAPI | Weaker 3D/UI ecosystem; two runtimes anyway | Rejected as primary; used for ML research |
| Go | Performance, simplicity | Slower product iteration for this team | Rejected for now |
| Rust | Safety, performance | Cost and talent | Rejected |

## 5. Styling and design system

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **Tailwind CSS + CSS variables + Radix primitives** | Token-based, fast, accessible primitives, no runtime CSS-in-JS | Utility noise; discipline required | **Recommended** |
| CSS Modules + custom primitives | Clean, zero dependency | Slower to build and document | Alternative |
| styled-components / Emotion | Co-located styles | Runtime cost, maintenance concerns | Rejected |
| Chakra / MUI | Ready components | Strong opinionated look, harder to make bespoke premium | Rejected |

Radix UI provides accessible behaviour (focus, dialogs, menus); visuals are
fully custom. Animation via Motion (Framer Motion successor), respecting
reduced motion.

## 6. 3D rendering

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **Three.js + React Three Fiber + drei** | Declarative, ecosystem, React integration, WebGPU renderer path | Bundle size; React overhead in frame loop if misused | **Recommended** (ADR-003) |
| Babylon.js | Full engine, strong tooling | Heavier, less React-native | Alternative for complex scenes |
| PlayCanvas | Engine + editor | Editor-centric workflow, lock-in | Rejected |
| Unity/Unreal WebGL exports | High fidelity | Huge payloads, poor web UX | Rejected |
| Raw WebGL/WebGPU | Max control | Unjustified effort | Rejected |
| Spline | Fast authoring | Limited control, runtime dependency | Rejected for production |

Strategy: WebGL2 baseline, WebGPU progressive via Three's WebGPU renderer when
supported; quality tiers, LOD, instancing, compressed assets.

## 7. Backend

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **Next.js server runtime + route handlers/server actions** | One deploy, shared types, fast delivery | Not ideal for long jobs/websockets | **Recommended for core** |
| FastAPI (Python) | Excellent for AI/ML, async, typed | Second runtime, ops overhead | Recommended **only** for ML research/service boundary |
| NestJS | Structure for large teams | Extra layer for a small team | Alternative at scale |
| Django | Batteries included, admin | Python split, less aligned with frontend | Rejected |
| Serverless functions only | Scale to zero | Cold starts, vendor limits | Hybrid option |

A separate worker process handles queues, email/WhatsApp, AI batch jobs and
scheduled tasks.

## 8. Database

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **PostgreSQL 16 (+ pgvector)** | Reliable, relational + JSONB + vectors + FTS, managed everywhere | Not a document DB; tuning needed | **Recommended** (ADR-005) |
| MySQL | Mature | Weaker JSON/vector/extension story | Rejected |
| MongoDB | Flexible content | Weaker relational integrity for enquiries/RBAC | Rejected |
| Supabase Postgres | Managed + auth/storage | Useful, but couples extras | Acceptable hosting variant |
| SQLite | Simple edge/content | Not for concurrent writes/ops | Local/preview only |

## 9. CMS

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **Payload CMS 3** | TypeScript, Next.js-native, RBAC, localization, versions, self-hosted, code-defined schemas | Smaller ecosystem; operational responsibility | **Recommended** (ADR-004) |
| Sanity | Excellent editor, real-time, hosted | Vendor lock-in, content lake pricing, schema in their ecosystem | Alternative |
| Strapi | Popular, Node, plugin ecosystem | Admin UX, upgrade history, less Next-native | Alternative |
| Directus | SQL-first, flexible | Can drift from Next app; plugin limits | Alternative |
| WordPress headless | Huge ecosystem | Security surface, PHP ops, plugin sprawl | Rejected |
| Git-based Markdown | Simple, cheap | Poor editorial UX for non-technical staff, weak RBAC | Rejected for client content |

## 10. Authentication

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **Payload auth (admin) + Auth.js (future portal)** | Owned identity, Postgres, MFA extension | Session tuning needed | **Recommended** (ADR-008) |
| Clerk | Fast, polished, MFA | Vendor dependency, cost, data residency | Alternative |
| Auth0 / Okta | Enterprise SSO | Cost, lock-in | Not for launch |
| Supabase Auth | Integrated with Postgres | Coupled to hosting choice | Alternative if Supabase hosting |
| Custom JWT | Control | Security risk | Rejected |

Passkeys (WebAuthn) and TOTP are the MFA direction; SMS OTP is a fallback only.

## 11. AI orchestration

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **Vercel AI SDK + custom orchestration** | Provider abstraction, streaming, typed tools, TS-native | Opinionated abstractions; fast-moving | **Recommended** (ADR-010) |
| LangChain.js | Broad integrations | Abstraction churn, harder debugging | Rejected as core; selective use |
| LlamaIndex | Good retrieval | Less mature TS ecosystem | Research only |
| Custom provider clients | Control | Rebuilds streaming/tooling | Rejected |
| Python agent framework (LangGraph) | Powerful graphs, observability | Second runtime for core web AI | Evaluate for research service |

Model providers: OpenAI, Anthropic, Google (and local models for experiments)
behind an interface. No single-provider dependency.

## 12. AI observability / evaluation

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **Langfuse** | Open source, self-hostable, traces, prompts, datasets, evals | Self-hosted ops; cloud cost | **Recommended** |
| Braintrust | Strong evals | Commercial, closed | Alternative |
| Helicone | Gateway analytics | Less eval depth | Complementary |
| Custom Postgres logs | Control | Rebuilds a product | Rejected |

## 13. Voice

| Layer | Candidates | Notes |
| --- | --- | --- |
| STT | Browser Web Speech, Deepgram, AssemblyAI, Google/Azure/AWS | Sinhala support must be proven by test, not assumed |
| TTS | ElevenLabs, OpenAI, Azure, Google, AWS Polly | English quality is high; Sinhala is the risk |
| Real-time transport | LiveKit, Pipecat, raw WebRTC/WebSocket | Evaluate latency and cost |
| VAD | Silero VAD or provider VAD | Handle noise, barge-in |
| Lip-sync | Viseme mapping from TTS timing; amplitude fallback | Provider-dependent |

`[RESEARCH REQUIRED: Sinhala STT/TTS benchmark across providers]` – see
[provider evaluation](../14-integrations-and-communications/provider-evaluation.md).
No provider is assumed to support Sinhala well.

## 14. Hosting and infrastructure

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **AWS + Cloudflare edge** | Breadth, managed data, containers, mature IaC, hiring | Cost/complexity, lock-in risk mitigated by containers | **Recommended** (ADR-006) |
| Vercel + managed Postgres + Cloudflare | Fast Next.js DX, great edge | Cost at scale, platform coupling | Strong alternative / preview |
| Cloudflare Workers + R2 + D1 | Edge performance, low egress | Runtime limits for 3D/AI workloads, D1 maturity | Partial |
| GCP / Azure | Comparable services | Team familiarity, fewer advantages here | Rejected for launch |
| Bare metal / VPS | Cost, control | Ops burden, resilience risk | Rejected |

IaC: **Terraform** (or OpenTofu). CI/CD: **GitHub Actions** (ADR-007). CDN/WAF:
Cloudflare. DNS: `beyond.lk` at `[OWNER INPUT REQUIRED: registrar]`.

## 15. Search

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **PostgreSQL FTS + pgvector** | No new infra, good enough initially | Relevance limits at scale | **Recommended at launch** |
| Meilisearch | Excellent typo-tolerant UX, simple ops | Another service | Add when needed (decision D-028) |
| Typesense | Fast, faceted | Another service | Alternative |
| Algolia | Best-in-class, hosted | Cost, lock-in, data handling | Rejected for privacy/cost |
| Elasticsearch | Powerful | Operational weight | Rejected |

## 16. Storage

**S3-compatible object storage** (AWS S3 in production, MinIO locally, R2 as an
alternative). Private buckets, signed URLs, lifecycle policies, versioning for
brand assets.

## 17. Analytics

| Candidate | Advantages | Disadvantages | Verdict |
| --- | --- | --- | --- |
| **Plausible** | Cookieless, simple, EU privacy posture, self-host option | Less granular than GA, lightweight funnels | **Recommended** (ADR-009) |
| Umami | Open source, self-host | Smaller feature set | Alternative |
| Matomo | Powerful, self-host | Heavier, cookie complexity | Alternative |
| Google Analytics 4 | Free, powerful | Privacy, consent, complexity | Rejected for default |
| PostHog | Product analytics + replay | Heavier, consent complexity; replay should be off | Not at launch |

## 18. Email, messaging, scheduling

- Email: **Amazon SES** (or Resend alternative) behind an `EmailProvider`
  interface; React Email templates; SPF/DKIM/DMARC mandatory.
- WhatsApp: **Meta WhatsApp Cloud API** behind `WhatsAppProvider`.
- SMS: local/global provider behind `SmsProvider`; `[RESEARCH REQUIRED: best
  Sri Lankan sender ID and deliverability]`.
- Scheduling: Cal.com (open source) or Calendly behind `SchedulingProvider`.

## 19. Testing

| Layer | Tool | Rationale |
| --- | --- | --- |
| Unit | Vitest | Fast, TS-native |
| Component | Testing Library | Accessible queries |
| E2E | Playwright | Cross-browser, trace viewer |
| API | Playwright + Supertest-style | Contract coverage |
| Accessibility | axe-core + manual NVDA/VoiceOver | Automated + human |
| Performance | Lighthouse CI, WebPageTest, k6 | Lab + load |
| Security | ZAP (baseline), Burp Pro (manual), Semgrep, Trivy, Dependabot | Defence in depth |
| AI | Langfuse datasets + promptfoo-style assertions | Groundedness, refusal |
| Visual | Playwright screenshots | Regression |

## 20. Monitoring and observability

Sentry (errors), OpenTelemetry → Grafana Cloud or AWS CloudWatch/ADOT
(metrics/traces/logs), Better Stack or UptimeRobot (synthetic uptime), Plausible
(analytics), Langfuse (AI). All privacy-reviewed.

## 21. Rejected patterns

- Client-side-only rendering for SEO-critical pages.
- A single AI provider hard-coded everywhere.
- 3D as the only way to access content.
- Storing visitor uploads in the public web root.
- Cookie banners as a substitute for data minimisation.
- CMS-managed arbitrary HTML/JS without sanitisation.
- Microservices at launch without scaling evidence.

## 22. Summary recommendation

```
Next.js 15 + TypeScript + Tailwind/Radix/Motion
Payload CMS 3 + PostgreSQL 16 (+ pgvector) + Redis + S3
React Three Fiber + Three.js (WebGL2 baseline, WebGPU progressive)
Vercel AI SDK + custom orchestration + Langfuse
Provider adapters for voice, email, WhatsApp, SMS, scheduling
AWS ECS Fargate + RDS + S3 + CloudFront, Cloudflare DNS/WAF/CDN, Terraform
GitHub Actions CI/CD, Sentry + OpenTelemetry + Grafana, Plausible analytics
Vitest + Playwright + axe + Lighthouse CI + ZAP/k6
```

## 23. Acceptance criteria

- [ ] Owner approves the stack summary and cost assumptions.
- [ ] ADRs exist for each recommendation above.
- [ ] Alternatives and lock-in risks are recorded.
- [ ] A proof-of-concept spike validates 3D, CMS and AI boundaries in Phase 1–2.

## Related documents

- [Architecture overview](architecture-overview.md)
- [System architecture](system-architecture.md)
- [Architecture decision records](architecture-decision-records/)
- [Hosting evaluation](../21-infrastructure-and-devops/hosting-evaluation.md)
