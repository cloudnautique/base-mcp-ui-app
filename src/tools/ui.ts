import { createUIResource } from "@mcp-ui/server";
import "dotenv/config";

const PUBLIC_URL = process.env.PUBLIC_URL || "http://localhost:3000";

export function homeUI(name: string = "World") {
  return createUIResource({
    uri: `ui://hello-world/${name}`,
    content: {
      type: "externalUrl",
      iframeUrl: `${PUBLIC_URL}?name=${encodeURIComponent(name)}&u=${crypto.randomUUID()}`,
    },
    uiMetadata: {
      "preferred-frame-size": ["100%", "100%"],
    },
    metadata: {
      "ai.nanobot.meta/workspace": true,
    },
    encoding: "text",
  });
}
