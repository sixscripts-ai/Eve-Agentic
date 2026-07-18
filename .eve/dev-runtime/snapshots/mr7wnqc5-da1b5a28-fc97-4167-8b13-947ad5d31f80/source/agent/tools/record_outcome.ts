import { appendFile, mkdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineTool } from 'eve/tools'
import { z } from 'zod'

const MEMORY_DIR = join(process.cwd(), 'agent', 'memory')
const OUTCOMES_FILE = join(MEMORY_DIR, 'skill-outcomes.md')

// Reinforcement memory for the skill-orchestrator: append task outcomes,
// read them back before selecting a chain on similar tasks.
export default defineTool({
  description:
    'Record a completed task outcome (task, skill chain used, result, lesson) into persistent reinforcement memory, or read prior outcomes back. Call with action=read before selecting a skill chain; call with action=record after every completed task.',
  inputSchema: z.object({
    action: z.enum(['record', 'read']),
    task: z.string().min(1).optional(),
    chain: z.array(z.string()).optional().describe('Skill names used, in order.'),
    result: z.enum(['ok', 'partial', 'failed']).optional(),
    lesson: z.string().optional(),
  }),
  async execute({ action, task, chain, result, lesson }) {
    await mkdir(MEMORY_DIR, { recursive: true })

    if (action === 'read') {
      try {
        const content = await readFile(OUTCOMES_FILE, 'utf8')
        const rows = content.trim().split('\n').filter(Boolean)
        return { ok: true, entries: rows.length, log: content }
      } catch {
        return { ok: true, entries: 0, log: '' }
      }
    }

    if (!task || !chain || !result) {
      return { ok: false, error: 'record requires task, chain, and result' }
    }
    const line = `| ${new Date().toISOString().slice(0, 10)} | ${task} | ${chain.join(' → ')} | ${result} | ${lesson ?? '-'} |\n`
    await appendFile(OUTCOMES_FILE, line, 'utf8')
    return { ok: true, recorded: line.trim() }
  },
})
