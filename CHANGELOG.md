# Changelog

All notable changes to **`@trungtien-org/gov-ui`** (`gov-ui`) are documented in this file.

## [2.1.0] - 2026-12-29

### Security & Example-Only Data Hygiene
- **100% Example-Only Data Across Repo & Live Docs:** Removed all real Vietnamese government/university domains, agency names, CA providers, and hotlines (`*.gov.vn`, `*.edu.vn`, real phone numbers, real institutions) across `packages/ui/src`, `packages/cli/src`, `apps/web/src`, `skills/`, `docs/`, `README.md`, and generated `r/*.json` & `llms.txt`.
- Replaced all sample identifiers with RFC 2606 example domains (`dvc-mau.example.vn`, `daotao-mau.example.vn`, `sv230001@truong-mau.example.vn`), fictional agencies (`Cơ quan Chủ quản Minh họa`, `Sở Hành chính Mẫu`, `Trường Đại học Minh họa (MHU)`), sample CA (`Demo-CA`), and sample hotlines (`1800 0000 (Số mẫu)`).
- Added a subtle open-source demonstration disclaimer to `GovIdentifier` and `OfficialBanner`.
- Added automated guard script `scripts/check-no-real-entities.mjs` wired into `npm test`.

### Distribution, Registry & CLI
- Standardized workspace package scopes to `@trungtien-org/gov-ui` and `@trungtien-org/gov-ui-cli` at version `2.1.0` with bundled `LICENSE` files.
- Removed misleading `npm install gov-ui` snippets and promoted the immediately working `npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/<slug>.json` channel first.
- Updated `scripts/build-registry.mjs` to emit full-URL `registryDependencies`, rewrite relative imports to `@/lib/gov/*` and `@/components/ui/gov/*`, auto-infer npm dependencies, and generate `sitemap.xml`.
- Bundled `registry` (106 items) and `skills` (8 skills) inside `packages/cli/dist/assets/` so the CLI and stdio MCP server run 100% standalone from any directory (`/tmp`).

### Docs App & SPA Router
- Added full History API SPA routing (`/`, `/components`, `/blocks`, `/docs/:slug`, `/studios`, `/templates`, `/icons`, `/skills`, `/releases`, `/404`) with `public/404.html` GitHub Pages fallback.
- Added dedicated detail documentation pages (`/docs/:slug`) for all 106 registry items with live preview, shadcn install command, JSX source, and prev/next navigation.
- Added `/releases` page, `favicon.svg`, `robots.txt`, `sitemap.xml`, and dynamic `<html lang="vi|en">` updates.
- Documented competitive design system references (GOV.UK, USWDS, Nigeria Design System & AI skills, Ghana Design System audit lessons).

## [2.0.0] - 2026-12-29

### Craft & Aesthetic Overhaul (`knu-*` Knowns UI Skills)
- Rebuilt all 5 institutional themes (`gov-portal`, `university`, `admin-ops`, `civic-aaa`, `decree-doc`) on 4-tier quiet OKLCH surfaces with zero-FOUC boot script and `data-theme-switching` transition guard.
- Eliminated decorative borders and heavy `font-bold` / `font-extrabold` headings in favor of disciplined `font-medium` (500) / `font-semibold` (600) hierarchy and aligned `28/32/36px` controls.
- Passed all 7 Knowns UI strict static checkers (`check-surface-theming`, `check-alignment`, `check-accessibility`, `check-data-presentation`, `check-responsive`, `check-loading-states`, `check-motion-choreography`) with 0 issues.

## [1.0.0] - 2026-12-29

### Initial Release
- 106 interactive registry items (3 foundation, 56 Base UI primitives on `@base-ui/react`, 17 public-sector & university blocks, 24 data/AI/ops blocks, 3 studios, 3 full-app templates) + 68 civic & academic SVG icons.
- 5 distinct institutional themes × Light/Dark × Citizen Font Scale (`A- / A / A+`) + Decree 30/2020/ND-CP A4 print CSS.
- Built-in CLI, stdio MCP server (8 tools), 8 modular AI skills, and 100% showcase coverage verification.
