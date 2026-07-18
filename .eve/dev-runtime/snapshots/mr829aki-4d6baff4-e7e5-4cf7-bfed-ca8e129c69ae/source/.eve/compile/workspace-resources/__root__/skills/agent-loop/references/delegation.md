# Sub-Agent Delegation

How to decompose a complex agent task into sub-agents with clear ownership.

## When to delegate

Delegate only when a subtask is (a) independent of sibling subtasks, (b) large enough to justify handoff overhead, and (c) verifiable in isolation. Otherwise keep it in the main loop.

## Task Spec Contract

Every delegation hands the sub-agent a spec — never a vague instruction:

```json
{
  "id": "subtask-03",
  "goal": "Implement /api/orders route with auth + validation",
  "owns": ["app/api/orders/**"],
  "must_not_touch": ["lib/db/schema.ts"],
  "inputs": { "schema": "...", "auth_helper": "lib/auth.ts" },
  "done_when": ["route returns 200 for valid payload", "401 without session", "tests pass"],
  "budget": { "max_actions": 15 }
}
```

- `owns` / `must_not_touch` prevent write conflicts between parallel sub-agents.
- `done_when` is machine-checkable acceptance criteria — the orchestrator verifies these itself; it does not trust the sub-agent's self-report.

## Result Contract

Sub-agents return `{id, status: ok|partial|failed, evidence: [...], files_changed: [...], notes}`. The orchestrator re-runs verification on `evidence` before merging into the ledger.

## Ownership Rules

- Exactly one sub-agent owns any file glob at a time.
- Shared code (schemas, utils) is frozen during fan-out; changes to shared code happen in the orchestrator between waves.
- Merge order: independent results merge in any order; dependent results merge in dependency order with re-verification after each merge.
