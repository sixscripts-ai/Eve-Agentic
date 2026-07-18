import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: process.env.NEON_MCP_URL || "http://localhost:3002/sse",
  description: "Neon database: query tables, run migrations, and inspect schema.",
  headers: {
    "Authorization": `Bearer ${process.env.NEON_API_KEY || ''}`
  }
});
