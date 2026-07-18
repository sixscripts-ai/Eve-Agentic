import { defineAgent } from 'eve'

export default defineAgent({
  description: 'Specialized coding sub-agent to write clean, efficient, and well-documented code based on specifications.',
  model: 'anthropic/claude-sonnet-5'
})
