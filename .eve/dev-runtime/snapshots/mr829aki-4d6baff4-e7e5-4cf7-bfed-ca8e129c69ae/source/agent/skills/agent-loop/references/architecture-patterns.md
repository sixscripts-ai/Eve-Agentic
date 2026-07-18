# Agent Architecture Pattern Selection

Pick the simplest pattern that satisfies the task. Complexity is a cost, not a feature.

## Decision Table

| Task shape | Pattern | Notes |
|---|---|---|
| Single-domain, bounded steps | **Single agent + tool loop** | AI SDK `ToolLoopAgent`. Default choice. |
| Needs pause/resume, retries, external events | **Durable agent** | eve (Next.js) or Workflow SDK. Survives restarts. |
| Multiple independent subtasks | **Fan-out workers** | Orchestrator spawns parallel sub-agents, merges results. |
| Sequential specialist stages | **Pipeline** | Each stage's output is next stage's input. Validate at boundaries. |
| Contested/high-risk output | **Generator + Critic** | Second agent adversarially reviews before commit. |
| Open-ended research | **Explorer + Synthesizer** | Explorer gathers, synthesizer compresses; keeps context bounded. |

## Anti-patterns

- **Agent soup**: >4 agent roles with overlapping ownership. If two agents can both write the same file, the architecture is wrong.
- **Chatty orchestration**: sub-agents relaying full context to each other. Pass structured task specs + result contracts only.
- **Fake autonomy**: an "agent" that is really a fixed script. If the control flow never branches on model output, use a plain workflow.
- **Unbounded recursion**: agents spawning agents without a depth budget. Max depth 2 unless explicitly justified.

## State Ownership

- One writer per resource. Orchestrator owns the ledger; sub-agents own only their scratch space.
- All cross-agent communication is through the orchestrator, never peer-to-peer.
- Persist state at every gate/checkpoint so any agent can be killed and resumed.
