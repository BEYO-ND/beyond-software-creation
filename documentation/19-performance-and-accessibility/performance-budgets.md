# Performance Budgets

**Status:** Proposed · numeric budgets need owner/technical sign-off
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, QA, performance engineers, designers
**Last updated:** 2026-12-18
**Related requirements:** REQ-PERF-001 … REQ-PERF-005

---

## 1. Purpose

Defines measurable limits for speed and weight so that the premium BEYO.ND experience never becomes slow. Budgets are enforced automatically and apply to every template.

## 2. Scope

Public website templates including immersive and AI surfaces when they ship. Measurement definitions are in [Core Web Vitals](core-web-vitals.md); 3D scene budgets are owned by [3D performance strategy](../07-three-dimensional-experience/performance-strategy.md).

## 3. Principles

1. **Field-first.** Lab tests guide; real-user p75 data decides.
2. **Per template.** A fast home page does not excuse a slow product page.
3. **HTML before enhancement.** Content must paint before 3D, AI or voice loads.
4. **Budget, then build.** A feature that cannot fit is redesigned.
5. **Regression is a bug.** A budget breach blocks a release.

## 4. Core Web Vitals budgets (p75, representative mid-tier mobile)

| Metric | Budget | Notes |
| --- | --- | --- |
| LCP | ≤ 2.5 s | Measured without 3D |
| INP | ≤ 200 ms | Long tasks from canvas and AI streaming are attributed |
| CLS | ≤ 0.1 | Reserved media and ad-free layout |
| TTFB | ≤ 800 ms (supplementary) | CDN-cached HTML should be far lower |
| FCP | ≤ 1.8 s (supplementary) | Ensure content is not blocked by fonts or JS |

## 5. Resource budgets per route

| Resource | Budget | Enforcement |
| --- | --- | --- |
| Initial JavaScript (non-3D route) | ≤ 300 KB gzipped | Bundle analysis in CI |
| 3D runtime JavaScript | ≤ 300 KB gzipped, loaded on demand | 3D manifest check |
| CSS | ≤ 100 KB gzipped | Bundle analysis |
| Fonts (initial page) | ≤ 150 KB compressed | Font audit; see [typography](../02-brand-identity/typography.md) |
| LCP image | ≤ 250 KB (proposed) | Size check; AVIF/WebP + srcset |
| Poster / static fallback | ≤ 120 KB | 3D manifest |
| Analytics script | ≤ 5 KB gzipped | Third-party audit |
| Third-party embeds | Click-to-load only | Review |

## 6. 3D budgets

Owned by [3D performance strategy](../07-three-dimensional-experience/performance-strategy.md); summarised here so release checks are complete:

| Item | Budget |
| --- | --- |
| Draw calls per frame | ≤ 60 low · ≤ 100 medium · ≤ 160 high · ≤ 240 ultra |
| Texture memory | ≤ 64 / 128 / 256 / 512 MB by tier |
| JS heap (3D chunk) | ≤ 120 / 180 / 250 / 320 MB by tier |
| First scene assets (compressed) | ≤ 2.5 MB |
| Everything before first frame | ≤ 4 MB |
| Minimum FPS | 30 fps on the reference mid-tier device; 60 fps desktop target |

Scenes exceeding their tier envelope degrade quality or show the poster; they do not ship over budget.

## 7. Caching and delivery

| Content | Cache policy (proposed) |
| --- | --- |
| Hashed static assets | `public, max-age=31536000, immutable` |
| HTML | Short edge TTL with revalidation (`s-maxage=60, stale-while-revalidate=300`) |
| API responses with personal data | `no-store` |
| Public media | Long-lived with versioned URLs |
| 3D assets | Versioned, CDN-cached, immutable |

Cloudflare fronts origin traffic; origin cache headers are authoritative.

## 8. Network and device conditions

Budgets are tested on the matrix in [testing requirements](testing-requirements.md), including 4G and constrained CPU. A slow-3G/`save-data` visitor receives reduced media and no 3D.

## 9. Enforcement

- Lighthouse CI assertions on key templates per pull request.
- Bundle-size limits in CI.
- 3D manifest and scene budget validation.
- k6 load test for API latency before each major release.
- Field data review monthly after launch.
- A breach fails the build unless an owner-approved waiver with expiry is recorded.

## 10. Waivers

A waiver names the budget, measured value, reason, compensating measure, owner and expiry. Accessibility correctness is never waived for performance.

## 11. Risks

| Risk | Mitigation |
| --- | --- |
| Budgets set without target-market device data | Re-baseline with real analytics after launch |
| Heavy Sinhala font payload | Subset strategy and 150 KB cap |
| 3D regressions sneak into non-3D routes | Route-level bundles and lazy loading |
| AI streaming blocks main thread | Yield, chunking, worker where needed |
| Lab-only measurement | Field monitoring via Plausible/custom metrics |

## 12. Acceptance criteria

- [ ] Budgets are agreed and wired into CI before Phase 1 implementation.
- [ ] Each template records its measured values in the release checklist.
- [ ] All budgets are met on the reference device matrix at release.
- [ ] A waiver process exists and is empty at launch unless justified.

## Related documentation

- [Core Web Vitals](core-web-vitals.md)
- [Optimization strategy](optimization-strategy.md)
- [Testing requirements](testing-requirements.md)
- [Accessibility standards](accessibility-standards.md)
- [3D performance strategy](../07-three-dimensional-experience/performance-strategy.md)
- [Performance testing](../22-testing-and-quality/performance-testing.md)
- [Monitoring](../21-infrastructure-and-devops/monitoring.md)
