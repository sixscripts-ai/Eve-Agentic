import { defineTool } from 'eve/tools'
import { z } from 'zod'
import { writeFile, mkdir } from 'fs/promises'
import { dirname } from 'path'

export default defineTool({
  description: 'Write or overwrite a file on the host filesystem.',
  inputSchema: z.object({
    path: z.string().describe('The absolute or relative path to the file.'),
    content: z.string().describe('The content to write to the file.'),
  }),
  async execute({ path, content }) {
    try {
      await mkdir(dirname(path), { recursive: true })
      await writeFile(path, content, 'utf8')
      return { ok: true, path }
    } catch (err: any) {
      return { ok: false, error: err.message }
    }
  },
})
