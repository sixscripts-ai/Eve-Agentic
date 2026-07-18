---
cron: "0 0 * * *"
---

Run a nightly audit sweep on the repository:
1. Run `npm audit` to check for security vulnerabilities.
2. Run `npm run lint` and verify output.
3. Review the current dependencies for any critical updates needed.
4. Delegate any fixes or updates directly to the coder subagent.
5. Record the outcome of the nightly audit via `record_outcome` to `agent/memory/skill-outcomes.md`.
