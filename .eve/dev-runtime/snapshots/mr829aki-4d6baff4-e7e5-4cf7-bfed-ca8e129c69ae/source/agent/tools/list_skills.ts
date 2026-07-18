import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineTool } from 'eve/tools'
import { z } from 'zod'

const SKILLS_DIR = join(process.cwd(), 'agent', 'skills')

function parseDescription(markdown: string): string {
  const frontmatter = markdown.match(/^---\n([\s\S]*?)\n---/)
  if (frontmatter) {
    const desc = frontmatter[1].match(/^description:\s*(.+)$/m)
    if (desc) return desc[1].trim()
  }
  const firstLine = markdown
    .split('\n')
    .find((l) => l.trim() && !l.startsWith('---') && !l.startsWith('```'))
  return firstLine?.replace(/^[#>*-]+\s*/, '').trim() ?? ''
}

// Dedupe scan for the self-evolution pipeline: enumerate every registered
// skill with its routing description so the agent can detect semantic
// overlap before evolving anything new.
export default defineTool({
  description:
    'List every registered skill with its name, description, and quarantine status. Call this FIRST when evolving a new skill (dedupe scan) or when routing a task to a skill chain.',
  inputSchema: z.object({}),
  async execute() {
    const entries = await readdir(SKILLS_DIR, { withFileTypes: true })
    const skills = []
    for (const entry of entries) {
      let name = entry.name
      let body = ''
      try {
        if (entry.isDirectory()) {
          body = await readFile(join(SKILLS_DIR, name, 'SKILL.md'), 'utf8')
        } else if (name.endsWith('.md')) {
          body = await readFile(join(SKILLS_DIR, name), 'utf8')
          name = name.replace(/\.md$/, '')
        } else {
          continue
        }
      } catch {
        continue
      }
      skills.push({
        name,
        description: parseDescription(body),
        quarantined: name.startsWith('_quarantine-'),
        lines: body.split('\n').length,
      })
    }
    return { ok: true, count: skills.length, skills }
  },
})
