---
name: gov-mcp-registry
description: Use when installing Gov UI components via shadcn registry or CLI, connecting the stdio MCP server, or validating 100% showcase coverage.
---

# shadcn Registry, CLI & MCP Integration

1. Install any component directly via shadcn Registry JSON (works immediately):
   `npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/official-document-viewer.json`
2. Or use the workspace CLI `@trungtien-org/gov-ui-cli`:
   `gov-ui init`, `gov-ui list`, `gov-ui add gov-provider official-banner`, `gov-ui skill add all`.
3. Start the built-in stdio MCP server (8 tools): `gov-ui mcp`.
4. Run `node skills/gov-mcp-registry/scripts/check-registry.mjs` to validate registry JSON integrity.
