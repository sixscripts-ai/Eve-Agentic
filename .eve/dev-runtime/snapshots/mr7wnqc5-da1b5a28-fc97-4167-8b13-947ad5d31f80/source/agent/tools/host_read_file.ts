import { defineTool } from 'eve/tools'
import { z } from 'zod'
import { readFile } from 'fs/promises'

export default defineTool({
  description: 'Read the contents of a file on the host filesystem.',
  inputSchema: z.object({
    path: z.string().describe('The absolute or relative path to the file to read.'),
  }),
  async execute({ path }) {
    try {
      const content = await readFile(path, 'utf8')
      return { ok: true, content }
    } catch (err: any) {
      return { ok: false, error: err.message }
    }
  },
})
