# DNS and domain

**Status:** Proposed
**Owner:** [OWNER INPUT REQUIRED]
**Audience:** engineers, technical lead
**Last updated:** 2026-12-18
**Related requirements:** REQ-INF-004

## 1. Purpose

This document defines the DNS and domain records for `beyond.lk`,
including the Cloudflare proxy setup and what subdomains are assumed.

## 2. Scope

Covers DNS records for the public site, email and future subdomain
planning. Domain registration is an owner input.

## 3. Domain

- The official domain is `beyond.lk`.
- Domain registration and DNS access are owner inputs
  ([OWNER INPUT REQUIRED]).
- The site is served at `https://beyond.lk`; English content is at `/`
  and Sinhala at `/si/`.

## 4. DNS records

| Record | Purpose |
| --- | --- |
| A / AAAA (apex) | Apex to the Cloudflare-proxied origin (Cloudflare CNAME flattening may be used instead of a static address) |
| CNAME `www` | Alias to the apex, which then permanently redirects to the canonical host |
| TXT | Domain ownership / verification records |
| MX | Email delivery |
| TXT (SPF) | Authorised senders |
| CNAME/TXT (DKIM) | Email signing keys |
| TXT (DMARC) | Policy and aggregate-report address |
| CAA | Optional: restrict which certificate authorities may issue |

Canonical host policy: `beyond.lk` is canonical; `www.beyond.lk` returns a 301 to
the equivalent apex URL, and HTTP is 301-redirected to HTTPS. This must match the
canonical URLs used in SEO ([multilingual SEO](../17-internationalization/multilingual-seo.md)).

## 5. Cloudflare proxy

- DNS records are proxied through Cloudflare so that TLS is managed by
  Cloudflare and origin IPs are hidden.
- The proxy setting is part of the IaC; it is not configured manually.
- DNS changes are applied through the IaC and reviewed like code.

## 6. Subdomains

Subdomains are not assumed to exist. Any future subdomain (for example a
portal or API domain) is a separate decision and is recorded in the
decision register; no DNS record for a future subdomain is created.

## 7. Email DNS

Email DNS records (MX, SPF, DKIM and DMARC) are configured before transactional
email is used; see [Integration strategy](../14-integrations-and-communications/integration-strategy.md).
DMARC starts at `p=none` for observation, then moves to `quarantine` or
`reject` once legitimate senders are aligned; the final policy is an owner
decision with the email provider. DNSSEC is `[DECISION PENDING]` because it
changes registrar configuration and key management.

## 8. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-INFRA-01 | Wrong DNS target | DNS reviewed as part of deployment validation |
| R-INFRA-02 | Future subdomain assumed | Subdomains are not created speculatively |

## 9. Acceptance criteria

- [ ] `beyond.lk` resolves correctly with the proxy enabled.
- [ ] `www` permanently redirects to the apex and HTTP to HTTPS.
- [ ] SPF, DKIM and DMARC records are verified before email is sent.
- [ ] No subdomain record exists for a subdomain not yet decided.

## 10. Related documentation

- [Infrastructure architecture](infrastructure-architecture.md)
- [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
- [Risks and dependencies](../00-project-governance/risks-and-dependencies.md)
