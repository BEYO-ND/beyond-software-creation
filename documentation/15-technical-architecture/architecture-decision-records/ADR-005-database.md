# ADR-005: Database

**Status:** Proposed
**Date:** 2026-12-18
**Deciders:** Technical lead, owner
**Related:** [Database architecture](../database-architecture.md), [Technology evaluation](../technology-evaluation.md)

---

## Context

The system needs transactional integrity for enquiries, RBAC and audit logs;
flexible content storage for a CMS; full-text search; and vector embeddings for
AI retrieval. A small team must operate it reliably.

## Decision

Use **PostgreSQL 16+** as the single primary datastore, with:

- **pgvector** for embeddings.
- **JSONB** for flexible CMS/document fields where appropriate.
- **Postgres full-text search** initially.
- **Redis** for cache, rate limiting and queues (not the system of record).
- **Drizzle ORM** for application-owned schema and migrations; Payload's
  Postgres adapter for CMS tables.

## Alternatives considered

| Option | Why not chosen |
| --- | --- |
| MongoDB | Flexible documents, but weaker relational integrity for enquiries/RBAC and separate vector/search story |
| MySQL | Mature, but weaker extensions (vectors, FTS quality, JSONB ergonomics) |
| SQLite | Excellent locally/at edge, not for concurrent production writes |
| Supabase | Managed Postgres plus extras; acceptable hosting variant but couples auth/storage |
| Separate vector DB (Pinecone) | Extra vendor and privacy review; pgvector is sufficient at this scale |
| DynamoDB | Serverless scale, but poor for relational queries and reporting |

## Consequences

**Positive:** one data platform, ACID transactions, mature backups, broad managed hosting (RDS, Supabase, Neon), SQL reporting, vectors + search co-located.

**Negative:** scaling writes requires tuning; vector performance degrades at very large scale; Postgres is not a queue.

## Cost, scaling, security, maintenance

- Managed Postgres cost scales with instance/storage; start small, monitor.
- Read replicas and connection pooling (PgBouncer/RDS Proxy) when needed.
- Security: private subnets, IAM auth where possible, least-privilege roles,
  encryption at rest and in transit, audited access.
- Maintenance: automated backups, PITR, migration discipline, quarterly upgrade review.
- Lock-in: low (standard SQL); pgvector embeddings are portable with effort.

## Validation

Phase 1: model CMS content, enquiries, RBAC and one embedding table; measure query plans and backup/restore on staging.

## Related documents

- [Database architecture](../database-architecture.md)
- [Storage architecture](../storage-architecture.md)
- [Search architecture](../search-architecture.md)
- [Backup and recovery](../../21-infrastructure-and-devops/backup-and-recovery.md)
