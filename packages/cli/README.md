# `@trungtien-org/gov-ui-cli` (v2.3.1)

Self-contained CLI and built-in stdio **MCP Server (8 tools)** for `@trungtien-org/gov-ui`.
Bundles all **123 registry JSON items** and **8 modular `gov-*` AI skills** into `dist/assets/` so it runs standalone from any directory without requiring the monorepo checkout at runtime.

> **Package status:** `@trungtien-org/gov-ui-cli` is not yet published to `npmjs.org`. Use the live `shadcn` Registry JSON channel directly, or build from the repository workspace.

## Direct `shadcn` Registry Install (Recommended)

```bash
npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json
```

## CLI & stdio MCP Usage (From Workspace Build)

```bash
node packages/cli/dist/index.js init
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add gov-provider segmented-control copy-field split-pane official-document-viewer
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill add all
node packages/cli/dist/index.js mcp
```

### Exposed MCP Tools (8)
`list_components`, `search_components`, `get_component`, `list_themes_and_tokens`, `list_skills`, `get_skill`, `get_gov_accessibility_guide`, `generate_decree_template`.

- Live Docs & Skills: [https://trungtien-org.github.io/gov-ui/skills](https://trungtien-org.github.io/gov-ui/skills)
- License: [MIT](./LICENSE)
