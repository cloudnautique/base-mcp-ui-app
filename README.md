# Hello World MCP Server

A Model Context Protocol (MCP) server scaffolding that provides a simple "Say Hi" tool and Hello World UI widget. This serves as a generic starting point for building MCP applications with React Router and Express.

## Features

- 🔧 **MCP Tools**: Simple "Say Hi" tool exposed via MCP
- 🎮 **Interactive UI**: React-based Hello World widget
- 📱 **Responsive Design**: Clean, minimal interface
- ⚡ **Hot Module Reload**: Fast development experience with Vite
- 🏗️ **Scaffolding Ready**: Generic foundation for building MCP applications

## Architecture

This MCP server is built using a full-stack React Router application with integrated MCP capabilities:

### Key Components

- **MCP Tools** (`src/tools/`): Simple tools exposed as MCP endpoints for external clients
- **UI Routes** (`src/ui/routes/`): React Router components for the web interface
- **MCP Framework** (`src/framework/`): Custom MCP server implementation with Express integration

### MCP Tools Available

- `say-hi`: Simple greeting tool that returns a friendly message

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The server will be available at:

- Web UI: `http://localhost:3000`
- MCP endpoint: `http://localhost:3000/mcp`

### Building for Production

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

### Development Commands

- `npm run dev` - Start development server with HMR
- `npm run build` - Create production build
- `npm run start` - Run production server
- `npm run typecheck` - Run TypeScript type checking
- `npm run lint` - Run ESLint and Prettier checks
- `npm run format` - Format code with Prettier

## Usage

### As a Web Application

1. Navigate to `http://localhost:3000`
2. View the Hello World widget
3. Interact with the simple UI components

### As an MCP Server

The server exposes MCP tools that can be consumed by MCP clients:

```typescript
// Example MCP tool call
{
  "method": "tools/call",
  "params": {
    "name": "say-hi",
    "arguments": {
      "name": "World"
    }
  }
}
```

## Project Structure

```
src/
├── framework/         # Custom MCP framework
│   ├── server.ts      # MCP server implementation
│   ├── middleware.ts  # Express middleware integration
│   └── tools.ts       # Tool definition utilities
├── lib/              # Utility libraries
│   └── uuid.ts       # UUID generation utilities
├── tools/            # MCP tools definitions
│   ├── index.ts      # Tool exports
│   ├── say-hi.ts     # Simple greeting tool
│   └── ui.ts         # UI resource helper
└── ui/              # React Router frontend
    ├── routes/       # Route components
    │   └── home.tsx  # Hello World interface
    └── app.css       # Tailwind CSS styles
```

## Deployment

### Docker Deployment

Build and run using Docker:

```bash
docker build -t hello-world-mcp .
docker run -p 3000:3000 hello-world-mcp
```

The containerized application can be deployed to any platform supporting Docker:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Fly.io
- Railway

### Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting: `npm run lint && npm run typecheck`
5. Submit a pull request

## License

Apache 2.0 License - see LICENSE file for details.

---

Built with ❤️ using React Router, MCP, and Express.
