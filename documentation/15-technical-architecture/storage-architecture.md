# Storage Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** engineers, security reviewers, content and brand owners
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-002, REQ-CRM-002, REQ-PRV-004, REQ-PERF-003

---

## 1. Purpose

Defines how BEYO.ND stores and serves media, brand assets, visitor uploads, 3D assets and backups: bucket layout, naming, access policies, signed URLs, lifecycle, processing pipelines, encryption, quotas, malware scanning and restore. It implements decision D-029 in the [decision register](../00-project-governance/decision-register.md) and the storage direction of [ADR-005](architecture-decision-records/ADR-005-database.md).

## 2. Scope

Covers S3-compatible object storage in production (AWS S3), locally (MinIO) and behind a portable interface. Database rows referencing objects belong to [Database Architecture](database-architecture.md); CDN configuration belongs to infrastructure documents. No bucket exists yet.

## 3. Buckets

All buckets block public access; nothing is served directly from an S3 endpoint.

| Bucket (proposed) | Visibility | Contents | Delivery |
| --- | --- | --- | --- |
| `beyond-media-public-{env}` | Private bucket, public via CDN | Published images, video and documents | CloudFront (OAC) + Cloudflare |
| `beyond-uploads-private-{env}` | Private | Visitor documents tied to enquiries | Short-lived signed URLs only |
| `beyond-brand-assets-{env}` | Private | Logo files, source design assets, exports | Versioned; signed staff access |
| `beyond-ai-artifacts-{env}` | Private | Redacted evaluation datasets, generated files under review | Signed, short retention |
| `beyond-backups-{env}` | Private, separate account/region | Database dumps, object inventory, config exports | Restore tooling only |

Environment names (`dev`, `staging`, `production`) always appear in bucket names; environments are never mixed.

## 4. Object naming and signed URLs

Pattern: `{domain}/{yyyy}/{mm}/{uuid}-{slug}.{ext}` – for example `media/insights/2026/03/0190c3a2-systems-thinking.avif`, `uploads/enquiries/2026/03/0190c3a2-brief.pdf`, `three/scenes/engineering-universe/v3/hero.glb`. Keys are immutable: replacing an asset writes a new key and updates the database reference. Slugs are normalised to `[a-z0-9-]`; the UUID prevents collisions and enumeration; keys contain no personal data.

Signed URLs: private downloads are `GET`, five-minute expiry, with pinned content type and disposition; uploads are `PUT` or presigned `POST` policies, 15-minute expiry, content-length range, pinned type and checksum, one object each. URLs are minted server-side after authorisation, never logged in full and never embedded in public HTML. Public media is anonymous and cacheable; staff brand-asset access uses an admin-generated signed URL.

## 5. Access policies

- ECS task roles are least privilege per bucket and prefix (read public media; write upload prefixes; no delete except the lifecycle worker).
- Bucket policies deny non-TLS and public principals; CloudFront reads through Origin Access Control.
- No long-lived access keys; cross-account backup writes use a dedicated trusted role.

## 6. Media processing pipeline

An editor uploads an original to the CMS (private). A worker validates MIME and magic bytes, strips metadata (EXIF GPS, author fields) and generates responsive variants with `sharp` at 320, 640, 960, 1280, 1920 and 2560 px – AVIF primary, WebP fallback, original retained for non-images. Video is optional: H.264 MP4 plus WebM/AV1, poster, captions and transcript before publication. Derivatives go to the public bucket with immutable keys; the database stores the original and variant manifest, and publication is blocked until processing succeeds.

## 7. 3D assets

Source files (Blender, texture masters) live in the design archive; runtime exports are glTF/GLB with Draco or Meshopt compression and KTX2/Basis textures. Quality tiers (`low`, `medium`, `high`, `ultra`) have separate keys and manifests, and the runtime loads only the selected tier. Assets are content-hashed with long-lived immutable cache headers. Model and texture files are untrusted input: size and format validation, and no arbitrary shader compilation from files. Per-scene budgets are enforced by the pipeline, not discovered at runtime.

## 8. Versioning and lifecycle

| Bucket | Versioning | Lifecycle |
| --- | --- | --- |
| Media public | 30 days of non-current versions | Expire non-current after 30 days; orphan review |
| Uploads private | Optional | Delete 90 days after enquiry closure unless an engagement retains them; abort incomplete multipart after 1 day |
| Brand assets | Enabled | Keep all versions; Glacier after 1 year |
| AI artifacts | Disabled | 30-day expiry |
| Backups | Enabled + MFA delete | Glacier after 30 days; expire per retention schedule |

Periods are proposals requiring owner confirmation and must align with [Data Retention](../16-security-and-privacy/data-retention.md).

## 9. Encryption, quotas and malware scanning

Encryption: SSE-KMS for private uploads and backups, SSE-S3 minimum elsewhere; TLS enforced by bucket policy; KMS key rotation on the managed schedule; no customer-provided keys.

Quotas: per-enquiry uploads proposed at five files, 10 MB each, 25 MB total; CMS media soft quota with cost alerts; signing is rate-limited and Turnstile-protected.

Malware: every visitor upload is quarantined, scanned by a ClamAV worker with daily definitions, and released only when clean. Infected files are deleted, the enquiry is flagged, the visitor is informed neutrally and security is alerted. Documents are never opened server-side; scanning is a mitigation, not a guarantee.

## 10. Backup, restore and observability

S3 durability does not prevent accidental or malicious deletion: versioning plus cross-region replication protects critical media and backups, and a quarterly restore test reconciles database references with restored objects. Brand source assets are mirrored outside the AWS account `[OWNER INPUT REQUIRED: where]`.

Track bytes in/out, request counts, 4xx/5xx, storage per prefix, lifecycle transitions and egress cost. Alarms fire on unexpected growth, public-access-block changes, policy changes and spikes in signed-URL failures. Buckets carry cost-allocation tags per environment.

## 11. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Misconfigured bucket policy | Data exposure | Block Public Access, IaC review, policy tests, alarms |
| Signed URL leakage | Unauthorised access | Short TTL, single object, no logs, authorise before signing |
| Unscanned upload used | Malware spread | Quarantine, scan before release, never open server-side |
| Orphaned objects | Cost and stale data | Lifecycle rules, reconciliation job |
| Backup objects deleted | Unrecoverable loss | Versioning, MFA delete, cross-region copy |
| Oversized media | Slow pages | Pipeline budgets and rejection |

## 12. Acceptance criteria

- [ ] Every bucket blocks public access and public media is served through the CDN.
- [ ] Visitor uploads are private, signed, size-limited and scanned before use.
- [ ] Object keys are immutable and contain no personal data.
- [ ] Lifecycle rules match the approved retention schedule.
- [ ] Encryption and TLS-only policies are enforced and tested.
- [ ] A restore test reconciles objects with database references.
- [ ] 3D asset tiers and budgets are enforced by the pipeline.

## Related documentation

- [ADR-005: Database](architecture-decision-records/ADR-005-database.md)
- [Architecture overview](architecture-overview.md)
- [System architecture](system-architecture.md)
- [Database architecture](database-architecture.md)
- [Backend architecture](backend-architecture.md)
- [Data classification](../16-security-and-privacy/data-classification.md)
- [Data retention](../16-security-and-privacy/data-retention.md)
- [3D asset pipeline](../07-three-dimensional-experience/asset-pipeline.md)
- [Decision register](../00-project-governance/decision-register.md)
