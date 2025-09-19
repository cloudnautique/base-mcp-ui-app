import { useState, useEffect } from "react";
import { postUIActionResult, uiActionResultToolCall } from "@mcp-ui/server";
import { useSearchParams } from "react-router";

export function meta() {
  return [
    { title: "Hello World MCP Server" },
    { name: "description", content: "A simple Hello World MCP application" },
  ];
}

export default function Home() {
  const [searchParams] = useSearchParams();
  const [name, setName] = useState("World");
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const nameParam = searchParams.get("name");
    if (nameParam) {
      setName(nameParam);
      setGreeting(
        `Hello, ${nameParam}! 👋 Welcome to the Hello World MCP Server!`,
      );
    }
  }, [searchParams]);

  const handleSayHi = () => {
    postUIActionResult(
      uiActionResultToolCall("say-hi", {
        name: name,
      }),
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="mb-8 text-4xl font-bold text-gray-800 md:text-6xl">
            Hello World MCP Server
          </h1>
          <p className="mb-8 text-lg text-gray-600 md:text-xl">
            A simple Model Context Protocol server with React Router integration
          </p>

          {/* Hello World Widget */}
          <div className="mx-auto mb-8 max-w-md rounded-lg bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-2xl font-semibold text-gray-700">
              Say Hi Tool
            </h2>
            <div className="mb-4">
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Enter a name:
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                placeholder="World"
              />
            </div>
            <button
              onClick={handleSayHi}
              className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
            >
              Say Hi via MCP Tool
            </button>
            {greeting && (
              <div className="mt-4 rounded-md bg-green-50 p-3 text-green-700">
                {greeting}
              </div>
            )}
          </div>

          {/* Info Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-white p-6 shadow-lg">
              <h3 className="mb-3 text-xl font-semibold text-gray-700">
                🔧 MCP Tools
              </h3>
              <p className="text-gray-600">
                This server exposes a simple "say-hi" tool that can be called by
                MCP clients. The tool takes a name parameter and returns a
                friendly greeting.
              </p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-lg">
              <h3 className="mb-3 text-xl font-semibold text-gray-700">
                🏗️ Scaffolding
              </h3>
              <p className="text-gray-600">
                This is a generic foundation for building MCP applications with
                React Router, Express, and custom MCP framework integration.
              </p>
            </div>
          </div>

          {/* Getting Started */}
          <div className="mt-8 rounded-lg bg-white p-6 shadow-lg">
            <h3 className="mb-4 text-xl font-semibold text-gray-700">
              🚀 Getting Started
            </h3>
            <div className="text-left">
              <p className="mb-2 text-gray-600">
                <strong>MCP Endpoint:</strong>{" "}
                <code className="rounded bg-gray-100 px-2 py-1">
                  http://localhost:3000/mcp
                </code>
              </p>
              <p className="mb-2 text-gray-600">
                <strong>Available Tools:</strong>{" "}
                <code className="rounded bg-gray-100 px-2 py-1">say-hi</code>
              </p>
              <p className="text-gray-600">
                <strong>Development:</strong> Run{" "}
                <code className="rounded bg-gray-100 px-2 py-1">
                  npm run dev
                </code>{" "}
                to start the server with hot reload
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
