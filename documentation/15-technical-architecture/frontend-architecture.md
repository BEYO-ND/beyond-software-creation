# Frontend Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** frontend engineers, designers, accessibility reviewers, future development agents
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-002, REQ-UX-001, REQ-UX-005, REQ-A11Y-001, REQ-PERF-001, REQ-I18N-001

---

## 1. Purpose

Defines how the BEYO.ND public web experience is structured and built: routing, rendering, component boundaries, state, data fetching, forms, internationalisation, 3D loading, styling, accessibility, performance budgets and testing. It turns [ADR-001](architecture-decision-records/ADR-001-frontend-framework.md) into conventions.

## 2. Scope

Covers the Next.js App Router frontend, including the CMS admin shell where it shares the runtime. It does not repeat the CMS content model, backend services, 3D scene design or brand rules; those have their own documents.

## 3. Rendering model

- **React Server Components are the default**; `"use client"` is added only at interactive leaves (navigation toggles, forms, AI chat, 3D canvas host, Character launcher, theme control, media players).
- Client components never import server-only modules, secrets or provider SDKs.
- HTML remains readable without JavaScript; enhancements degrade to links and plain forms.
- Streaming with Suspense and `loading.tsx` is preferred over blocking a route on slow data.

## 4. Route structure and route groups

English is unprefixed at `/`; Sinhala is prefixed at `/si/` (ADR-011). A `[locale]` segment wraps public routes.

| Route group | Responsibility | Representative paths |
| --- | --- | --- |
| `(marketing)` | Narrative, capability, industry pages | `/`, `/philosophy`, `/engineering`, `/solutions`, `/industries` |
| `(portfolio)` | Work, products, research | `/projects`, `/products`, `/research` |
| `(insights)` | Articles, publications, announcements | `/insights`, `/insights/[slug]`, `/publications` |
| `(experiences)` | Interactive and AI surfaces | `/laboratory`, `/assessment`, `/experiences/[slug]` |
| `(enquiry)` | Contact, consultation, discovery | `/contact`, `/consultation`, `/discovery` |
| `(legal)` | Legal and trust pages | `/privacy`, `/terms`, `/security`, `/accessibility` |

Rules: route folders mirror the sitemap; every route declares `generateMetadata`; `not-found.tsx` exists per major segment; primary content never depends on a query parameter.

## 5. Components and state

Components form four layers, each depending only on the one below: **primitives** (`components/ui`, Radix behaviour with Tailwind styling, no business logic), **patterns** (`components/patterns` – `PageHeader`, `SectionShell`, `Prose`, `MediaCard`, `FormField`), **features** (`features/<domain>`, domain-aware components owning hooks and local state) and **routes** (`app/**`, composing the rest with almost no styling logic).

State priority: **URL state first** (filters, search, pagination, tab, sort, shareable AI context, parsed with Zod), then server state from RSC, then local React state, then form state (React Hook Form with the shared schema). **No global store at launch**; a Zustand store scoped to the 3D canvas is the only anticipated exception because frame-loop state must not trigger React renders. Any new global store needs written justification.

## 6. Data fetching, caching and revalidation

- Components never fetch directly; they call `ContentRepository` (server-only), and the Next.js data cache is tagged per entity: `page:<slug>`, `product:<id>`, `locale:<code>`.
- Payload `afterChange`/`afterDelete` hooks call `revalidateTag`; a `revalidate = 300` fallback covers missed invalidations.
- Draft preview uses Next.js draft mode with authenticated Payload access and is always `no-store`.
- Personal or submission data is never cached; Cloudflare caches only HTML with explicit `Cache-Control` (`CDN-Cache-Control` set separately, purged on deploy).

## 7. Forms and server actions

- Mutations use Server Actions for same-origin forms (route handlers only for uploads, streaming and webhooks); every action validates with the shared Zod schema, re-checks authorisation, rate limits and Turnstile server-side, then calls a service – client checks are convenience only.
- `useActionState` drives pending, success and error states; forms still work without JavaScript.
- Errors render in an accessible summary linked to fields; success shows the enquiry reference and next steps. No personal data appears in URLs; files use short-lived signed URLs ([ADR-012](architecture-decision-records/ADR-012-form-abuse-protection.md)).

## 8. Internationalisation integration

- `next-intl` provides messages, formatting and typed keys; middleware resolves locale from prefix, then cookie, then `Accept-Language`, defaulting to English; `getTranslations` runs on the server, `useTranslations` on the client, with `namespace.component.key` keys.
- UI strings live in `messages/en.json` and `messages/si.json`; editorial content is localised in Payload with per-document translation status.
- Missing Sinhala content shows the English source with a notice; machine translation is never final.
- `<html lang>` is set per locale and Sinhala uses script-specific fonts and line heights.
- Metadata emits reciprocal `en`, `si` and `x-default` alternates with per-locale canonicals.

## 9. 3D and heavy experience loading

- Every 3D entry point is a client wrapper that first renders HTML content and a static poster; a capability check (WebGL2, device memory, `save-data`, `prefers-reduced-motion`, connection hints, FPS probe) runs before `next/dynamic` (`ssr: false`) loads the scene, only near the viewport or on activation.
- 3D code never enters the shared layout bundle; each scene is its own chunk per quality tier.
- A feature-level error boundary offers the fallback on canvas failure; DOM overlays remain the source of truth for controls and text.

## 10. Error, loading and empty boundaries

| Boundary | Behaviour |
| --- | --- |
| `loading.tsx` | Layout-matched skeleton; no layout shift |
| `error.tsx` | Friendly message, retry, home link, error reference; never a stack trace; `global-error.tsx` covers root failures and a feature boundary isolates 3D, AI or media failure |
| `not-found.tsx` / empty state | Helpful suggestions, search entry and a next action, never a dead end |

Errors are reported to Sentry with a request ID and route template, excluding form values and personal data.

## 11. Styling, accessibility and media

- Tailwind consumes CSS variables from design tokens (colour, type, spacing, radii, borders, shadows, z-index, motion, breakpoints); no raw hex values in components.
- Dark cinematic and light architectural themes switch via `data-theme`, persisted in a cookie and respecting system preference; motion uses shared wrappers honouring `prefers-reduced-motion`.
- Semantic HTML first: one `h1`, no skipped levels, skip link, visible focus, focus restoration, live regions for AI streams and result counts. Radix handles dialogs, menus and tabs; custom widgets are keyboard and screen-reader tested.
- `next/image` sets dimensions, `sizes`, AVIF/WebP and lazy loading (`priority` only for the LCP image; remote hosts allowlisted); fonts are self-hosted and subset for Latin and Sinhala with metric-adjusted fallbacks, and video is captioned without autoplay sound.

## 12. Bundle budgets

| Surface | Indicative budget |
| --- | --- |
| First-load JS, content page | ≤ 170 KB gzipped |
| First-load JS, interactive tool shell | ≤ 250 KB gzipped |
| 3D scene initial chunk | ≤ 600 KB gzipped, on demand |
| LCP image / third-party scripts | ≤ 200 KB / ≤ 50 KB gzipped |

Budgets are enforced in CI with bundle analysis and Lighthouse CI; regressions fail unless an exception is approved.

## 13. Testing

| Level | Tool | Focus |
| --- | --- | --- |
| Unit / component | Vitest + Testing Library | Hooks, formatters, schema parsing, accessible roles, keyboard, states |
| E2E / visual | Playwright + screenshots | Journey smoke tests in both locales, layout and theme regressions |
| Accessibility / performance | axe-core + manual NVDA/VoiceOver + Lighthouse CI | WCAG 2.2 AA and budgets |

## 14. Folder structure (example)

```text
src/
├── app/[locale]/          # (marketing), (insights), (enquiry) route groups
├── app/(admin)/admin/     # Payload admin
├── app/api/              # route handlers
├── components/ui/        # primitives
├── components/patterns/  # composed blocks
├── features/enquiry/     # domain components, hooks, actions
├── modules/content/      # server-only repositories
├── lib/                  # utilities, config, schemas
├── messages/{en,si}.json
└── styles/tokens.css
```

## 15. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| RSC mental model and Next.js upgrade churn | Schedule slip and rework | Conventions, pinned versions, quarterly review, regression tests |
| 3D bundle erodes performance | Poor Core Web Vitals | Hard budgets, dynamic imports, fallbacks |
| Sinhala typography defects | Readability | Native review, script-specific tokens, tests |
| Client component creep | Bundle bloat | Justify every `"use client"` in review |

## 16. Acceptance criteria

- [ ] Route map covers every public page in the sitemap.
- [ ] A no-JavaScript visitor can read all core content and submit an enquiry.
- [ ] Every interactive island documents its hydration reason.
- [ ] Bundle budgets are enforced in CI, and 3D never blocks first contentful paint or core reading.
- [ ] English and Sinhala page pairs pass accessibility and SEO checks.

## Related documentation

- [Architecture overview](architecture-overview.md)
- [System architecture](system-architecture.md)
- [ADR-001: Frontend framework](architecture-decision-records/ADR-001-frontend-framework.md)
- [ADR-003: 3D rendering](architecture-decision-records/ADR-003-3d-rendering.md)
- [ADR-011: Internationalization](architecture-decision-records/ADR-011-i18n.md)
- [Design tokens](../06-design-system/design-tokens.md)
