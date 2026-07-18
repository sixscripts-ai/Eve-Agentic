---
name: agent-loop
description: >-
  Core architecture for autonomous agents — plan→act→verify→summarize, tool
  schemas, HITL permission tiers, sub-agent delegation, LLM council plan review.
  Use when building an AI agent, designing runtimes, adding tool loops, or when
  the user mentions autonomous agent, agent loop, multi-agent, swarm, or sub-agents.
---

# Agent Loop (Cursor)

Cursor adapter of `agent/skills/agent-loop/SKILL.md`. For pattern catalogs read:

- `agent/skills/agent-loop/references/architecture-patterns.md`
- `agent/skills/agent-loop/references/delegation.md`

## Execution loop

```
loop (budgeted):
  1. PLAN     — goal, remaining work, ONE next action
  2. ACT      — one tool call or code change
  3. VERIFY   — evidence required; on fail, replan
  4. SUMMARIZE— ledger entry {action, result, next}
```

Rules: one action per iteration; same error 2× → change approach; never identical third retry; persist a ledger so work can resume.

## Permissions

| Tier | Behavior | Examples |
|------|----------|----------|
| `auto` | Free | read, search, tests |
| `notify` | Execute + report | writes, installs, commit |
| `gate` | Human approval | push, deploy, migrations, spend |

## Delegation

Hand subagents a JSON-style spec: `goal`, `owns`, `must_not_touch`, `done_when`, `budget`. Re-verify evidence before merge. See `forge-coder` / `forge-qa` / `forge-auditor` / `forge-visual-qa`.

## Capability gaps

Do not improvise a recurring procedure twice — invoke `self-evolution-engine`.

## Stack defaults (this repo)

- Durable agent app → Eve (`agent/`); edit via `eve-agent-brains`.
- Model/tool loops → AI SDK / Eve docs as appropriate.
