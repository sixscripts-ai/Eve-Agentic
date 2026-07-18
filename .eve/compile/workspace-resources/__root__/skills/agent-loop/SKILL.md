---
name: agent-loop
description: Core architecture for building autonomous AI agents — the plan→act→verify→summarize execution loop, tool integration patterns, permission systems, HITL gates, sub-agent delegation, and LLM council plan review. Use when building an AI agent from scratch, designing agent runtimes, decomposing tasks into sub-agents, adding tool calling loops, or when the user mentions "autonomous agent", "agent loop", "multi-agent", "swarm", "sub-agents", or "build an AI agent".
license: MIT
compatibility: No special requirements
metadata:
  author: villain
  version: "1.0"
---

# Agent Core Loop

Blueprint for building autonomous agents. Derived from the `build-ai-agent` workflow. Read `references/architecture-patterns.md` for pattern selection and `references/delegation.md` for multi-agent decomposition.

## The Execution Loop

Every agent turn follows plan → act → verify → summarize. Never skip verify.

```
loop (max N iterations, default 20):
  1. PLAN     — restate goal, list remaining work, pick ONE next action
  2. ACT      — execute exactly one tool call or code change
  3. VERIFY   — check the result against the plan (run tests, read output,
                snapshot UI). On failure: diagnose, adjust plan, continue.
  4. SUMMARIZE— append a one-line ledger entry: {action, result, next}
  exit when: goal met AND verified, or budget exhausted (report partial state)
```

Implementation rules:

- Keep a **ledger** (array of `{step, action, outcome, evidence}`) in agent state. It is the agent's working memory and the input to the final summary. Persist it — on crash/restart the loop resumes from the ledger, not from scratch.
- **One action per iteration.** Batching actions hides which one failed.
- **Verification must produce evidence** (exit code, test output, HTTP status, screenshot), never self-assertion like "this should work".
- Budget every loop: max iterations, max tool calls, max wall time. An agent without budgets is a runaway process.
- On repeated failure (same error 2x), escalate: change approach entirely or surface to human. Never retry the identical action a third time.

## Tool Integration

- Define tools with strict input schemas (zod). Reject ambiguous input at the boundary — a tool that guesses is a tool that corrupts state.
- Tools return structured results `{ok, data | error, evidence}`, never bare strings, so the verify phase can branch mechanically.
- Idempotency: destructive tools (delete, deploy, payment) take a `confirm` token issued by the permission layer.

## Permission System & HITL

Three tiers — assign every tool exactly one:

| Tier | Behavior | Examples |
|---|---|---|
| `auto` | Execute freely | read files, search, run tests |
| `notify` | Execute, log to ledger, report in summary | write files, install deps, git commit |
| `gate` | Pause loop, require human approval (HITL) | git push, deploy, DB migration, spend money |

HITL gates are resumable checkpoints: serialize the ledger + pending action, wait for approval, resume. In eve/Workflow SDK this is a durable `hooks`/webhook wait, not a blocking sleep.

## Self-Evolution Hook

When the agent hits a capability gap (no tool/skill fits the current plan step), do not improvise inline. Invoke the `self-evolution-engine` skill to synthesize, quarantine-test, and register the missing skill, then resume the loop. Record the gap and resolution in the ledger.

## Plan Review (LLM Council)

Before executing plans that are architectural (>5 steps, touches >2 systems, or irreversible actions), run a council pass: re-prompt the plan through 2–3 adversarial personas — **Skeptic** (what breaks?), **Simplifier** (what can be cut?), **Operator** (how does this fail in production?). Merge objections into the plan before step 1. For small plans, skip the council — it's overhead, not safety.

## Memory Persistence

At the end of every agent build or significant run, persist to `agent/memory/`:
- Architecture decisions → `agent-architecture.md` topic file
- Reusable patterns discovered → new skill via `self-evolution-engine` (`agent/skills/`)
- Run outcomes → `skill-outcomes.md` via `record_outcome` (consumed by `skill-orchestrator` for reinforcement)

## Stack Defaults

- Next.js agent with durable execution → use **eve** (read the eve skill first).
- Model calls, tool loops, streaming → **AI SDK** (`ToolLoopAgent`, `streamText` with `tools`); read the ai-sdk skill first.
- Long-running background work → dispatch as a background task (Bash `run_in_background` or a durable workflow step), never block the interactive loop. This replaces the `ghost-runner` MCP pattern.
