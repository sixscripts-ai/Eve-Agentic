---
name: skill-orchestrator
description: >-
  Meta-router for Forge: complexity gate, skill-chain selection, verification
  pass, background dispatch, and swarm delegation. Use at the start of any
  multi-file or multi-domain task, when deciding which skills to chain, or when
  the user says orchestrate, route this, or which skills apply.
---

# Skill Orchestrator (Cursor)

Cursor adapter of `agent/skills/skill-orchestrator/SKILL.md`. Read that file for full detail when chaining is non-trivial.

## 1. Complexity gate (always first)

| Signal | Simple | Complex |
|--------|--------|---------|
| Files touched | < 2 | ≥ 2 |
| Domains (UI/API/DB/auth/infra) | 1 | ≥ 2 |
| Irreversible actions | none | any |

**Simple → skip orchestration. Execute directly.**

## 2. Skill chain selection

For complex tasks:

1. Map each domain to one skill. Common chains:
   - Agent build → `agent-loop` → (`self-evolution-engine` on gaps)
   - Backend/data → `backend-forge` → Neon/integration skills
   - Eve filesystem edit → `eve-agent-brains`
   - New capability → `self-evolution-engine` → re-route
2. Completeness check: unmapped domain → add skill or flag gap.
3. Order by dependency; load each skill only when its stage starts.

## 3. Verification pass

Adversarial second pass: each `done_when` needs evidence. UI → browser check.

## 4. Background dispatch

Long builds/tests: self-contained script, write results to a known path, run in background, poll later.

## 5. Swarm delegation

| Work | Subagent |
|------|----------|
| Major implementation | `forge-coder` |
| Tests / lint evidence | `forge-qa` |
| Security / hygiene | `forge-auditor` |
| Visual / a11y | `forge-visual-qa` |

Orchestrate, dispatch, re-verify — do not absorb their jobs on complex tasks.

## 6. Outcome recording

Append to `agent/memory/skill-outcomes.md` (shared with Eve `record_outcome`):

```
| date | task summary | chain used | result: ok|partial|failed | lesson |
```

Read this file before selecting a chain on the next complex task.
