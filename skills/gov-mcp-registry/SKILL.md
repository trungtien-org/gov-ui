---
name: gov-mcp-registry
description: Use when installing Gov UI components via CLI/shadcn registry, connecting the stdio MCP server, or validating 100% showcase coverage.
---

# CLI, shadcn Registry & MCP Integration

1. Initialize registry in any React 19 + Tailwind v4 project: `npx @gov-ui/cli init`.
2. Add components with automatic dependency resolution: `npx @gov-ui/cli add gov-provider official-banner official-document-viewer`.
3. Start the built-in stdio MCP server (8 tools): `npx @gov-ui/cli mcp`.
4. Run `node skills/gov-mcp-registry/scripts/check-registry.mjs` to validate registry JSON integrity.
