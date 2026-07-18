import { defineAgent } from 'eve'

export default defineAgent({
  description: 'Specialized QA sub-agent to write tests, run linters, and verify the work of the Coder sub-agent.',
  model: 'anthropic/claude-sonnet-5'
})
