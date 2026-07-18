---
name: backend-forge
description: End-to-end backend construction — architecture boundaries, relational schema design (Neon, Supabase, or SQLite), consistency enforcement, API layer scaffolding, and data dashboards. Use when designing data models, generating databases or .db files, scaffolding REST/API layers, enforcing module isolation, building admin dashboards over data, or when the user mentions "database forge", "instant database", "schema design", "backend from scratch", or "data layer".
---

# Backend Forge

Ports `database-backend-forge` + `instant-sqlite-matrix`. Six-stage pipeline; each stage's output is the next stage's input. Read `references/sqlite-matrix.md` when generating a physical `.db` file.

## Stage 1 — Architecture Boundaries

Before any schema or code:

- Define module layers: `db (schema, client)` → `services (business logic)` → `api (routes)` → `ui`. Imports flow strictly downward — a schema file importing from a route is a circular-dependency seed.
- One module owns each table. Cross-module data access goes through the owning module's service functions, never raw queries from elsewhere.
- Config lives in one place (`lib/config.ts` or env), validated at startup, not scattered `process.env` reads.

## Stage 2 — Schema Design

Choose the store by requirement, not habit:

| Requirement | Store | Skill to follow |
|---|---|---|
| Production app + auth (default) | Neon + Drizzle + Better Auth | `neon` skill |
| RLS, realtime, existing Supabase | Supabase | `supabase-next16` skill |
| Local artifact, offline, embedded, "generate a .db file" | SQLite (`better-sqlite3`) | `references/sqlite-matrix.md` |

Design rules regardless of store:

- Every table: surrogate `id`, `created_at`, `updated_at`. FKs with explicit `ON DELETE` behavior — never leave it default without deciding.
- Index every FK and every column that appears in a WHERE/ORDER BY of a known query. No speculative indexes.
- Security is per-store: RLS policies on Supabase; per-query `userId` scoping on Neon (no RLS there); SQLite artifacts get scoping at the service layer.
- Write the schema as migration-ready DDL/Drizzle from the start, even for the first version.

## Stage 3 — Consistency Guardian (static pass)

Before scaffolding the API, audit the schema + existing code:

- One source of truth for types: DB schema generates TS types (Drizzle infer / Supabase gen). Hand-written duplicate interfaces are drift bombs — delete them.
- Serialization boundary: dates/decimals/bigints converted explicitly at the API edge; never leak driver types into JSON responses.
- Naming consistency: `snake_case` in SQL, `camelCase` in TS, mapped once at the ORM layer, nowhere else.
- No raw SQL string concatenation anywhere — parameterized queries only.

## Stage 4 — API Layer

Scaffold routes with a uniform shape:

- Every route: validate input (zod) → auth check → service call → typed response. Route handlers contain zero business logic.
- Uniform error envelope: `{error: {code, message}}` with correct HTTP status; never leak stack traces or driver errors.
- Auth on by default — a route without an auth check must carry an explicit `// public:` comment stating why.
- Mutations use Server Actions or POST handlers; reads that render pages fetch in RSC, not client `useEffect`.

## Stage 5 — Dashboard / Data App

When the pipeline includes a UI over the data: follow the `charts` skill for visualizations, fetch via RSC or SWR, and build filters/tables against the service layer (not raw tables). Keep the dashboard read path separate from the mutation path.

## Stage 6 — Verify End-to-End

The forge is not done until:

- Migrations/DDL applied cleanly against the real store (use the integration's MCP or setup script per its skill).
- One full write→read round trip proven with real data (seed script counts rows back).
- API routes return correct status codes for: valid input, invalid input, unauthenticated.
- If a dashboard exists, verify it renders real data in the browser (agent-browser snapshot), not just compiles.

Record the outcome in `v0_memories/user/skill-outcomes.md` per the `skill-orchestrator` convention.
