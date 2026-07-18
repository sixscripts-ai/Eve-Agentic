---
name: self-evolution-engine
description: >-
  Pipeline for synthesizing, quarantine-testing, versioning, and registering new
  skills. Use when a capability gap appears mid-task, when the user asks to evolve
  a skill, create a skill for X, or when auditing the skill library for overlap.
---

# Self-Evolution Engine (Cursor)

Cursor adapter of `agent/skills/self-evolution-engine/SKILL.md`. Decide the **registry** before scaffolding:

| Target | Registry |
|--------|----------|
| Eve product agent (runtime) | `agent/skills/{name}/` |
| Cursor IDE workflows (this repo) | `.cursor/skills/{name}/` |

## Pipeline

### 1. Dedupe scan

Scan both registries + built-in Cursor skills. Prefer **extend** over **create** when domain overlap > 50%.

### 2. Scaffold to quarantine

- Eve: `agent/skills/_quarantine-{name}/SKILL.md`
- Cursor: `.cursor/skills/_quarantine-{name}/SKILL.md`

Follow create-skill frontmatter rules (`name`, `description` with triggers). Keep body < 500 lines; overflow in `references/`.

### 3. Quarantine test

- Frontmatter valid
- 3 prompts that SHOULD trigger, 2 that should NOT
- Dry-run on a real sample task in this repo
- Two consecutive failures → stop and report; do not force-register

### 4. Register

Rename `_quarantine-{name}` → `{name}`. If the skill changes Forge product behavior, also update Eve `agent/` (or the Cursor mirror) so the two stay aligned. Log to `.cursor/memory/skill-outcomes.md`.

### 5. Prune (maintenance only)

Propose merges/prunes; do not auto-delete without user approval.
