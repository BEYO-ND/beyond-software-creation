# Database Architecture

**Status:** Proposed
**Owner:** Technical lead `[OWNER INPUT REQUIRED]`
**Audience:** backend engineers, DBAs, security reviewers
**Last updated:** 2026-12-18
**Related requirements:** REQ-ARC-002, REQ-CMS-002, REQ-CRM-002, REQ-PRV-004, REQ-SEC-002

---

## 1. Purpose

Defines the data platform: schema domains, representative tables and relationships, indexing, constraints, migrations, seeding, vector and full-text indexes, retention, backups, encryption, pooling and performance. It implements [ADR-005](architecture-decision-records/ADR-005-database.md).

## 2. Scope

Covers PostgreSQL 16 (+ pgvector) as system of record, including CMS-owned and application-owned schemas. Redis and S3 are covered in [Backend Architecture](backend-architecture.md) and [Storage Architecture](storage-architecture.md). No production database exists; the schema below is representative and subject to the CMS prototype.

## 3. Topology and roles

- **Production:** Amazon RDS for PostgreSQL 16 with pgvector in a private subnet, encrypted, with automated backups and point-in-time recovery; a read replica is optional once reporting or search load justifies it.
- **Staging / preview:** smaller instance, synthetic or anonymised data only.
- **Local:** Docker Compose Postgres 16 with pgvector; MinIO for objects.
- **Pooling:** RDS Proxy (or PgBouncer) in front; each ECS task keeps a small pool (proposed maximum 10 connections).
- **Roles:** `app_rw` (DML), `app_ro` (reporting), `migrator` (DDL, CI only), managed backup role. No application superuser.

## 4. Schema domains

| Domain | Owner module | Representative tables |
| --- | --- | --- |
| Content | Payload CMS | `page`, `industry`, `product`, `project`, `insight`, `publication`, `media`, `redirect`, `seo_meta` |
| Enquiry / CRM | `enquiry` | `enquiry`, `enquiry_document`, `enquiry_event`, `lead_status_history` |
| Identity / RBAC | CMS + future portal | `admin_user`, `admin_role`, `admin_user_role`, `portal_user` (future), `portal_session` (future) |
| Audit | `security` | `audit_log`, `auth_event`, `break_glass_log` |
| AI | `ai` | `ai_conversation`, `ai_message`, `ai_embedding`, `ai_feedback` |
| Search | `content` | `search_document` (projection) |
| Reliability | `jobs` | `outbox_event`, `webhook_event`, `idempotency_key`, `legal_hold` |
| Consent | `enquiry` / privacy | `consent_record`, `dsar_request` |

CMS-owned tables keep Payload's naming so framework migrations stay predictable; application tables use singular domain nouns with explicit foreign keys.

## 5. Conventions

- `snake_case` identifiers; table names singular (`enquiry`, not `enquiries`).
- Primary keys are application-generated `uuid` (UUIDv7 preferred for locality) unless a natural key is stable.
- Every mutable table has `created_at timestamptz not null default now()`, `updated_at timestamptz not null` and optional `deleted_at timestamptz`.
- Concurrent edits use an integer `version` for optimistic locking.
- Enumerations are check constraints or lookup tables; status values are documented constants.
- Money uses `numeric(12,2)` with an explicit currency column; never floats.
- Timestamps are stored in UTC and rendered per locale.
- JSONB is for genuinely variable payloads (CMS blocks, provider events), never a shortcut around relational modelling.

## 6. Representative schema

```mermaid
erDiagram
    ENQUIRY ||--o{ ENQUIRY_DOCUMENT : has
    ENQUIRY ||--o{ ENQUIRY_EVENT : logs
    ENQUIRY ||--o{ OUTBOX_EVENT : emits
    ADMIN_USER ||--o{ AUDIT_LOG : performs
    AI_CONVERSATION ||--o{ AI_MESSAGE : contains
    AI_CONVERSATION ||--o{ AI_FEEDBACK : receives
```

| Table | Key columns | Notes |
| --- | --- | --- |
| `enquiry` | `id`, `reference` unique, `locale`, `name`, `email`, `organisation`, `message`, `status`, `consent_at`, `anonymised_at` | Personal data; `received → triaged → contacted → qualified → won/lost → archived` |
| `enquiry_document` | `id`, `enquiry_id`, `s3_key`, `filename`, `mime_type`, `size_bytes`, `sha256`, `scan_status` | Private uploads; `pending/clean/infected/failed` |
| `enquiry_event` | `id`, `enquiry_id`, `type`, `actor`, `payload jsonb`, `created_at` | Append-only timeline |
| `outbox_event` | `id`, `aggregate_type`, `aggregate_id`, `event_type`, `payload`, `status`, `attempts`, `available_at`, `processed_at` | Dispatched by the worker; unique idempotency key |
| `admin_user` | `id`, `email` unique, `password_hash`, `mfa_enrolled`, `status`, `last_login_at` | Payload-managed; MFA secret encrypted |
| `audit_log` | `id`, `actor_type`, `actor_id`, `action`, `resource_type`, `resource_id`, `ip_hash`, `metadata`, `created_at` | Append-only, no update/delete grants |
| `ai_conversation` | `id`, `session_hash`, `agent_id`, `locale`, `consent_at`, `expires_at` | Anonymous, short-lived |
| `ai_message` | `id`, `conversation_id`, `role`, `content`, `redacted`, `tokens`, `model`, `created_at` | Redaction before store |
| `ai_embedding` | `id`, `source_type`, `source_id`, `locale`, `chunk_index`, `content_hash`, `embedding vector(1536)`, `metadata` | Dimension follows the chosen model |
| `search_document` | `id`, `source_type`, `source_id`, `locale`, `title`, `summary`, `body`, `url`, `facets`, `tsv`, `content_hash`, `embedding` (optional), `updated_at` | Rebuildable projection |
| `consent_record` | `id`, `subject_hash`, `purpose`, `granted`, `policy_version`, `created_at` | Evidence of choices |

## 7. Indexing

B-tree for foreign keys, status filters, `created_at` ordering and unique keys; partial indexes for `deleted_at is null`, active statuses and unprocessed outbox rows; composite indexes for hot query shapes (`status, created_at desc`); GIN for `tsvector` and queried JSONB; HNSW for embeddings (cosine); `pg_trgm` GIN for fuzzy titles. Every foreign key is indexed, every index traces to a query or constraint, and unused indexes are removed after review. Large-table indexes are created `CONCURRENTLY` outside a transaction.

## 8. Constraints, integrity and soft delete

`NOT NULL` by default; foreign keys `ON DELETE RESTRICT` for business records and cascade only for owned children (messages); `CHECK` constraints for statuses, ranges and sizes; unique constraints for reference numbers, webhook event IDs, idempotency keys and consent evidence; exclusion constraints for future booking overlaps. Application validation complements but never replaces database constraints.

Soft delete is used only where recovery or audit matters: CMS content, enquiries and AI conversations. Outbox, logs and embeddings use hard deletes or truncation. Repositories default to `deleted_at is null`; a retention job purges soft-deleted rows after a grace period; anonymisation overwrites personal fields while keeping audit value.

## 9. Migrations, seeding and test data

Drizzle owns application migrations, Payload owns CMS migrations. Migrations are forward-only, reviewed, versioned and run with `lock_timeout` and `statement_timeout`; zero-downtime changes use expand/contract (add nullable column → backfill → constraint → switch → remove). A snapshot precedes destructive changes and staging runs first. Seed scripts create deterministic bilingual fixtures, an enquiry and an admin user for local development using synthetic data only – production personal data never reaches development or preview. Factories cover long Sinhala strings, missing translations and large uploads.

## 10. Vector and full-text search

Embeddings are pinned to a model dimension; changing models requires a new column or table plus a re-embedding job. Retrieval filters by locale and publication status before similarity search, and unchanged chunks are skipped by content hash. A `tsvector` generated column weights title (A), summary (B) and body (C/D); English uses the `english` configuration and Sinhala uses `simple` with `pg_trgm`, because Postgres has no Sinhala stemmer. Ranking and the Meilisearch trigger live in [Search Architecture](search-architecture.md).

## 11. JSONB, retention and backups

JSONB columns have a documented shape, a Zod schema at the boundary and a size limit; anything filtered or joined is promoted to a column. A nightly worker job deletes or anonymises expired data in batches (for example 10,000 rows), skips `legal_hold`, and records counts and failures as metrics; periods are in [Data Retention](../16-security-and-privacy/data-retention.md) and need owner approval. RDS automated backups provide PITR with retention `[OWNER INPUT REQUIRED: 7–35 days]`; cross-region snapshot copy is `[DECISION PENDING]`; restores are tested quarterly with a measured RTO, and object storage is restored in step because database rows reference S3 objects. Recovery targets are `[OWNER INPUT REQUIRED: RPO/RTO]`.

## 12. Encryption, pooling and performance

TLS in transit; KMS at rest for database, backups and volumes; application-level encryption for MFA secrets and provider tokens. Access uses IAM authentication where supported, security groups, no public endpoint and no shared human credentials; admin access is logged and time-bound. Pooling via RDS Proxy with small per-task pools, `statement_timeout` and `idle_in_transaction_session_timeout`. `pg_stat_statements` is enabled; queries over 200 ms are reviewed; `EXPLAIN (ANALYZE, BUFFERS)` is required for new heavy queries; autovacuum is tuned for `outbox_event` and `audit_log`; partitioning or archival is planned at volume. Dashboards track connections, cache hit ratio, locks, replication lag and storage.

## 13. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Vector search degrades at scale | Slow retrieval | HNSW tuning, re-embedding plan, revisit store |
| Unbounded personal-data retention | Legal exposure | Retention jobs, legal hold, approved schedule |
| Migration locks a large table | Downtime | Expand/contract, lock timeout, staging rehearsal |
| Connection exhaustion | Outage | RDS Proxy, small pools, timeouts |
| Backup restored without objects | Partial recovery | Coupled database + S3 restore drill |
| CMS and app schema drift | Confusing ownership | Clear domains and migration ownership |

## 14. Acceptance criteria

- [ ] Schema domains and table ownership are documented and respected.
- [ ] Every personal-data table has a retention rule and access policy.
- [ ] PITR restore is demonstrated before launch.
- [ ] Vector and full-text indexes are benchmarked with representative data.
- [ ] No application role has superuser or DDL rights in production.
- [ ] Enquiry reference uniqueness and outbox reliability are proven by tests.

## Related documentation

- [ADR-005: Database](architecture-decision-records/ADR-005-database.md)
- [Architecture overview](architecture-overview.md)
- [System architecture](system-architecture.md)
- [Backend architecture](backend-architecture.md)
- [Search architecture](search-architecture.md)
- [Storage architecture](storage-architecture.md)
- [Data classification](../16-security-and-privacy/data-classification.md)
- [Data retention](../16-security-and-privacy/data-retention.md)
