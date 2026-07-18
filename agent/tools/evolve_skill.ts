import { mkdir, readdir, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineTool } from 'eve/tools'
import { z } from 'zod'

const SKILLS_DIR = join(process.cwd(), 'agent', 'skills')
const NAME_RE = /^[a-z0-9][a-z0-9-]{0,63}$/

// Runtime half of the self-evolution-engine pipeline. Quarantine first,
// register only after the quarantine checks pass — never register directly.
export default defineTool({
  description:
    'Evolve the skill set: scaffold a new skill into quarantine, or promote a quarantined skill to the registered set. Follow the self-evolution-engine skill pipeline — always run list_skills (dedupe) before scaffolding, and only promote after quarantine checks pass.',
  inputSchema: z.object({
    action: z.enum(['quarantine', 'promote']),
    name: z
      .string()
      .regex(NAME_RE, 'lowercase letters, digits, hyphens; max 64 chars'),
    description: z
      .string()
      .min(1)
      .max(1024)
      .optional()
      .describe('Required for quarantine: the routing description.'),
    body: z
      .string()
      .min(1)
      .optional()
      .describe('Required for quarantine: the markdown procedure body.'),
  }),
  async execute({ action, name, description, body }) {
    if (action === 'quarantine') {
      if (!description || !body) {
        return { ok: false, error: 'quarantine requires description and body' }
      }
      if (body.split('\n').length > 500) {
        return { ok: false, error: 'body exceeds 500 lines — split into references' }
      }
      const existing = await readdir(SKILLS_DIR)
      if (existing.some((e) => e === name || e === `${name}.md`)) {
        return { ok: false, error: `skill "${name}" already registered — extend it instead` }
      }
      const dir = join(SKILLS_DIR, `_quarantine-${name}`)
      await mkdir(dir, { recursive: true })
      
      // Scaffold the Agent Skills Specification subdirectories
      for (const sub of ['scripts', 'references', 'assets', 'examples']) {
        await mkdir(join(dir, sub), { recursive: true })
        await writeFile(join(dir, sub, '.gitkeep'), '', 'utf8')
      }

      const content = `---
name: ${name}
description: ${JSON.stringify(description)}
license: MIT
compatibility: No special requirements
metadata:
  version: "1.0.0"
  created: "${new Date().toISOString().slice(0, 10)}"
  source: "evolved at runtime by Forge"
---

${body}
`
      await writeFile(join(dir, 'SKILL.md'), content, 'utf8')
      return {
        ok: true,
        path: `agent/skills/_quarantine-${name}/SKILL.md`,
        next: 'Run quarantine checks (trigger test + dry run), then call evolve_skill with action=promote.',
      }
    }

    // promote
    const from = join(SKILLS_DIR, `_quarantine-${name}`)
    const to = join(SKILLS_DIR, name)
    try {
      await rename(from, to)
    } catch {
      return { ok: false, error: `no quarantined skill "_quarantine-${name}" found` }
    }
    return {
      ok: true,
      registered: name,
      note: 'Skill registered. It becomes loadable on the next session (dev server rescans agent/skills).',
    }
  },
})
