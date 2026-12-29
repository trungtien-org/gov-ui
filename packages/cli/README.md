# `@trungtien-org/gov-ui-cli`

Self-contained CLI and built-in stdio MCP Server (8 tools) for `@trungtien-org/gov-ui`.
Bundles all 106 registry JSON items and 8 modular AI skills into `dist/assets/` so it runs standalone from any directory.

## Direct shadcn Registry Install (Recommended)

```bash
npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json
```

## CLI & MCP Usage

```bash
gov-ui init
gov-ui list
gov-ui add gov-provider official-banner official-document-viewer
gov-ui skill list
gov-ui skill add all
gov-ui mcp
```
