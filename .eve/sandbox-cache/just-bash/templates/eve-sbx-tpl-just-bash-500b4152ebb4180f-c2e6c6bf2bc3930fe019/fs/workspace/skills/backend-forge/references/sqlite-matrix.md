# Instant SQLite Matrix — physical .db generation

Replaces the `mcp_macos-custom-tools_sqlite_query_engine` MCP with `better-sqlite3` (sync, fast, zero config). Install first: `pnpm add better-sqlite3` (+ `pnpm add -D @types/better-sqlite3`).

## Generator script pattern

Write a self-contained script (`scripts/forge-db.mjs`), run it once with `node`, and the physical `.db` file is the artifact:

```js
import Database from 'better-sqlite3'

const db = new Database('data/app.db')
db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON') // OFF by default in SQLite — always enable

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    total_cents INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending'
      CHECK (status IN ('pending','paid','shipped','cancelled')),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
`)

// Seed inside a transaction — orders of magnitude faster
const insert = db.prepare('INSERT INTO users (email) VALUES (?)')
db.transaction((rows) => rows.forEach((r) => insert.run(r)))(
  ['a@x.com', 'b@x.com']
)

// Verify: count back what you wrote
console.log(db.prepare('SELECT COUNT(*) AS n FROM users').get())
db.close()
```

## Rules

- `PRAGMA foreign_keys = ON` in every connection — FK constraints are silently ignored otherwise.
- Store money as integer cents, dates as ISO TEXT or unix INTEGER — never REAL for either.
- Emulate enums with `CHECK (col IN (...))`.
- All multi-row writes inside `db.transaction()`.
- Prepared statements only (`db.prepare(...).run(params)`); never template-string SQL with user data.
- The verify step is mandatory: the script must SELECT back and print counts before `db.close()` — a generator that doesn't read back proves nothing.
- `better-sqlite3` is a native module; if the runtime errors on ABI mismatch, rebuild with `pnpm rebuild better-sqlite3`.
- In Next.js, only use it in server-only code (route handlers, server actions, scripts) — never imported into client components.
