---
name: eve-agent-brains
description: >-
  Design and edit the Eve filesystem-first agent in this repo (agent/instructions.md,
  tools, skills, subagents, connections, channels, schedules). Use when changing
  Forge's product brain, scaffolding Eve agent files, or when the user mentions
  agent/, eve agent, Forge identity, evolve_skill, or subagents under agent/.
---

# Eve Agent Brains

Edit the **product** agent (Forge) under `agent/`. This is not a Cursor `.cursor/agents/` file — keep Eve runtime identity separate from IDE helpers.

## Layout (source of truth)

| Path | Role |
|------|------|
| `agent/instructions.md` | Identity + core loop |
| `agent/agent.ts` | `defineAgent({ model })` |
| `agent/tools/*.ts` | Tool implementations |
| `agent/skills/*/SKILL.md` | Load-on-demand procedures |
| `agent/subagents/*/` | Nested Eve agents (coder, qa, auditor, visual-qa) |
| `agent/connections/`, `channels/`, `schedules/` | Integrations & cron |

## Edit rules

1. **Read before write** — load `agent/instructions.md` and any skill you touch.
2. **Preserve Forge identity** — keep `agent/instructions.md` as Forge; do not overwrite it with a generic IDE orchestrator persona.
3. **Skills** — follow Eve skill shape (frontmatter + body). Prefer extending an existing skill over creating a duplicate. Quarantine new skills via `self-evolution-engine` patterns under `agent/skills/`.
4. **Tools** — keep schemas strict; return structured `{ok, data|error, evidence}` when possible.
5. **Subagents** — each gets its own `instructions.md` + `agent.ts`; host tools stay in that subagent's `tools/`.
6. **Cursor mirror** — if you change Forge behavior that Cursor should share, update the matching `.cursor/agents/` or `.cursor/skills/` file in the same change.

## When NOT to use this skill

- General app feature work in `app/`, `components/` → use `forge` / `backend-forge` / coder-qa swarm.
