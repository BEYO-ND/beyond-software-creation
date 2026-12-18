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
| A / CNAME for `www` | Alias to the Cloudflare-proxied target |
| A / CNAME for apex | Alias to the Cloudflare-proxied target |
| TXT | Domain ownership / verification records as required |
| MX | Email delivery, as required |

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

Email DNS records (MX and SPF/DKIM as required) are configured only when
email delivery is required; see [Integration strategy](../14-integrations-and-communications/integration-strategy.md).

## 8. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-INFRA-01 | Wrong DNS target | DNS reviewed as part of deployment validation |
| R-INFRA-02 | Future subdomain assumed | Subdomains are not created speculatively |

## 9. Acceptance criteria

- [ ] `beyond.lk` resolves correctly with the proxy enabled.
- [ ] No subdomain record exists for a subdomain not yet decided.

## 10. Related documentation

- [Infrastructure architecture](infrastructure-architecture.md)
- [ADR-006](../15-technical-architecture/architecture-decision-records/ADR-006-hosting.md)
- [Risks and dependencies](../00-project-governance/risks-and-dependencies.md)
