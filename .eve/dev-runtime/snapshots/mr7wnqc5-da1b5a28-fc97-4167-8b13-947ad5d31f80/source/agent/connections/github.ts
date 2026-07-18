import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: process.env.GITHUB_MCP_URL || "http://localhost:3003/sse",
  description: "GitHub integration: read issues, search code, create pull requests, and manage repositories.",
  headers: {
    "Authorization": `Bearer ${process.env.GITHUB_PERSONAL_ACCESS_TOKEN || ''}`
  }
});
