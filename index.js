import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// 1. Create the MCP server instance
const server = new Server(
  {
    name: "chrome-mcp",
    version: "1.0.0"
  },
  {
    // 2. Register your tools here
    tools: {
      openUrl: {
        description: "Open a URL in Chrome",
        inputSchema: z.object({
          url: z.string().url()
        }),
        handler: async ({ url }) => {
          // Your logic goes here
          console.log("Opening URL:", url);
          return { result: `Opened ${url}` };
        }
      }
    }
  }
);

// 3. Start the server using stdio transport
const transport = new StdioServerTransport();
await server.connect(transport);

console.log("Chrome MCP server running on stdio");
