import { z } from "zod";
import { DefineTool } from "$framework";
import { homeUI } from "./ui";

export const sayHi = DefineTool({
  name: "say-hi",
  description:
    "Say hello to someone with a friendly greeting and show the Hello World UI",
  inputSchema: {
    name: z
      .string()
      .describe("The name of the person to greet")
      .default("World"),
  },
  execute: async ({ name }: { name: string }) => {
    return {
      content: [
        {
          type: "text",
          text: `Hello, ${name}! 👋 Welcome to the Hello World MCP Server!`,
        },
      ],
      ui: homeUI(name),
    };
  },
});
