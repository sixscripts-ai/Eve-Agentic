import { defineTool } from 'eve/tools'
import { z } from 'zod'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

export default defineTool({
  description: 'Run a shell command on the host terminal.',
  inputSchema: z.object({
    command: z.string().describe('The shell command to execute.'),
    cwd: z.string().optional().describe('The current working directory (defaults to project root).'),
  }),
  async execute({ command, cwd }) {
    try {
      // Execute the command with a 30 second timeout
      const { stdout, stderr } = await execAsync(command, { 
        cwd: cwd || process.cwd(), 
        timeout: 30000 
      })
      return { 
        ok: true, 
        stdout: stdout.trim(), 
        stderr: stderr.trim() 
      }
    } catch (err: any) {
      return { 
        ok: false, 
        error: err.message, 
        stdout: err.stdout?.trim(), 
        stderr: err.stderr?.trim() 
      }
    }
  },
})
