import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: process.env.PLAYWRIGHT_MCP_URL || "http://localhost:3001/sse",
  description: "Playwright browser automation: navigate, click, type, screenshot, and extract content from web pages.",
});
