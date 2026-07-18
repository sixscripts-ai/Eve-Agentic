import { defineAgent } from 'eve'

export default defineAgent({
  description: 'Specialized visual QA sub-agent that uses browser automation (Playwright) to verify UI components and layout.',
  model: 'anthropic/claude-sonnet-5'
})
