---
name: backend-forge
description: >-
  Schema design, API scaffolding, and backend architecture for this repo. Use
  when adding tables, building API routes, configuring Neon, writing queries, or
  when the user mentions backend, schema, migrations, or Drizzle.
---

# Backend Forge (Cursor)

Cursor adapter of `agent/skills/backend-forge/SKILL.md`. Read that file for the full six-stage pipeline. For local SQLite artifacts, also read `agent/skills/backend-forge/references/sqlite-matrix.md`.

## Pipeline (summary)

1. **Boundaries** — `db → services → api → ui`; imports flow down only.
2. **Schema** — prefer Neon + Drizzle for production; every table gets `id`, timestamps, explicit `ON DELETE`; index FKs and known query columns.
3. **Consistency** — one type source of truth from schema; serialize dates/decimals at the API edge; parameterized queries only.
4. **API** — validate (zod) → auth → service → typed response; no business logic in handlers; auth-on-by-default.
5. **Data UI** — fetch via RSC/SWR through services, not raw tables.
6. **Verify** — real migration + write→read round trip + status codes for valid/invalid/unauth.

## Done when

- Migration applied against the real store
- One proven write→read with counts
- Auth and validation paths evidenced
- Outcome logged in `.cursor/memory/skill-outcomes.md`
