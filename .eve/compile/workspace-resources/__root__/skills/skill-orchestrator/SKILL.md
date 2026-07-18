---
name: skill-orchestrator
description: Meta-router that evaluates task complexity, selects the optimal skill chain, runs verification passes, dispatches long tasks to the background, and records outcomes for reinforcement. Use at the start of any multi-file or multi-domain task, when deciding which skills/workflows to chain, when the user says "orchestrate", "route this", "which skills apply", or when a long-running task should run as a background/ghost process instead of blocking.
license: MIT
compatibility: No special requirements
metadata:
  author: villain
  version: "1.0"
---

# Skill Orchestrator

Ports `intelligent-skill-routing` + `ghost-runner-macro`. Replaces the `macos-custom-tools` MCP with native mechanisms: routing logic runs in-context, background dispatch uses Bash `run_in_background`, and reinforcement memory lives in `agent/memory/skill-outcomes.md` (written by the `record_outcome` tool; shared with Cursor adapters).

## 1. Complexity Gate (always first)

Estimate before routing:

| Signal | Simple | Complex |
|---|---|---|
| Files touched | < 2 | ≥ 2 |
| Domains (UI/API/DB/auth/infra) | 1 | ≥ 2 |
| Irreversible actions | none | any |

**Simple → skip orchestration entirely. Execute directly.** The gate exists to prevent ceremony on trivial tasks — routing overhead on a one-file edit is a net loss.

## 2. Skill Chain Selection

For complex tasks:

1. Enumerate candidate skills: built-ins from the system prompt + `list_skills` / `Glob agent/skills/*/SKILL.md` descriptions.
2. Map each task domain to exactly one skill. Common chains:
   - Agent build → `agent-loop` → (`self-evolution-engine` on gaps) → eve/ai-sdk
   - Backend/data → `backend-forge` → integration skill (neon/supabase) → charts
   - New capability → `self-evolution-engine` → re-route
3. **Completeness check**: re-scan the task for unmapped domains (auth? migrations? background jobs? verification?). An unmapped domain means either add a skill to the chain or flag a capability gap to `self-evolution-engine`.
4. Order the chain by dependency (schema before API before UI), then execute, loading each skill only when its stage begins — never preload the whole chain into context.

## 3. Verification Pass

After execution, run a second adversarial pass over the result (generator/critic split): does each `done_when` hold with evidence? For UI work, verify in the browser (agent-browser). A chain is not complete until the critic pass produces no blocking findings.

## 4. Background ("Ghost") Dispatch

For long-running steps (builds, test matrices, scrapes, batch jobs) that would block the interactive loop:

1. Format the step as a **self-contained script** — no reliance on ambient shell state; it sets its own cwd, env, and writes results to a known file (`.v0/ghost/{task}.log` + `{task}.result.json`).
2. Dispatch with Bash `run_in_background: true`. Poll the result file later; don't busy-wait.
3. If a port conflict blocks a runner, clear it: `kill -9 $(lsof -t -i:<port>)`.
4. Record the dispatch and its eventual result in the ledger like any other action.

## 5. Sub-Agent Swarm Delegation

When a task requires specialized focus (e.g., intensive coding or QA testing), dispatch the task to the appropriate sub-agent rather than executing it yourself.

1. **Coder Sub-Agent**: Delegate all major refactors, feature implementations, and complex logic writing to `agent/subagents/coder/agent.ts`. Provide clear specifications and acceptance criteria.
2. **QA Sub-Agent**: After the coder completes its work, delegate verification, testing, and linting to `agent/subagents/qa/agent.ts`. 

Do not perform these tasks directly if they are complex; your job is to orchestrate, dispatch, and review the results from the swarm.

## 6. Outcome Recording (reinforcement)

After every orchestrated task, call `record_outcome` (or append to `agent/memory/skill-outcomes.md`):

```
| date | task summary | chain used | result: ok|partial|failed | lesson |
```

Before selecting a chain (step 2), read this file or search ChromaDB: prefer chains that succeeded on similar tasks; avoid chains with repeated failures. This is the reinforcement loop — the router gets better because it remembers.
