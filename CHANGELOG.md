# Changelog

All notable changes to **`@trungtien-org/gov-ui`** (`gov-ui`) are documented in this file.

## [2.3.0] - 2026-12-30

### 12 Institutional & University Micro-Components (`108` → `120` Registry Items)
- Added **`SegmentedControl`** (`segmented-control`) — tactile mode switcher for dossier filters and academic terms with a `transform`-sliding indicator (no first-paint slide) and roving arrow-key navigation.
- Added **`NumberStepper`** (`number-stepper`) — numeric stepper for certified copy counts and course credits with `gov-tabular` numerals, tactile `active:scale-[0.94]` buttons, min/max/step clamping, and `role="spinbutton"` keyboard support.
- Added **`StatusDot`** (`status-dot`) — compact semantic status dots for public-service dossier stages (`received`, `processing`, `supplement`, `completed`, `rejected`) with accessible text labels.
- Added **`Callout`** (`callout`) — restrained legal notice and academic guidance callout with semantic left rule, quiet neutral surface (zero garish fills), and optional decree citation.
- Added **`CopyField`** (`copy-field`) — one-click copyable monospace field for sample dossier codes (`HS-2026-000123`) and student IDs (`MHU-2026-001`) with `aria-live="polite"` confirmation.
- Added **`InlineEdit`** (`inline-edit`) — in-place editable dossier title or note with `Enter` to save, `Escape` to cancel, and mobile-safe `16px` input sizing.
- Added **`AvatarGroup`** (`avatar-group`) — overlapping committee/faculty avatar stack with `+N` overflow toggle and accessible role tooltip.
- Added **`ServiceRating`** (`rating`) — WCAG 2.2 AAA 1–5 public-service satisfaction rating with `role="radiogroup"`, arrow & `1–5` keys, and explicit Vietnamese/English level descriptions.
- Added **`Sparkline`** (`sparkline`) — zero-dependency SVG mini trend chart for weekly/monthly dossier throughput with `gov-tabular` readouts and delta badge.
- Added **`ProgressMeter`** (`meter`) — semantic `role="meter"` bar with 3 threshold zones (`low`, `medium`, `high`) for credit accumulation and SLA compliance.
- Added **`EmptyState`** (`empty-state`) — standard institutional empty state with `role="status"` for empty dossier queues and course searches.
- Added **`SplitPane`** (`split-pane`) — pointer-and-keyboard resizable dual pane for comparing sample decrees alongside routing memos, collapsing smoothly with a pane switcher on mobile viewports.

### `knu-*` Craft Polish & Responsive Ergonomics
- Reduced nested bordered surfaces across Hero preview, 5 theme specimen cards, and enlarged dialog previews to at most 2 bordered layers using quiet tonal separation and `.gov-concentric-inner` / `.gov-concentric-control` radii.
- Added `overflow-x: clip` + `min-h-[100dvh]` on root layout shell, `min-w-0` on main container, `text-base sm:text-[13px]` on `Input`/`Textarea` (`>= 16px` on mobile), `@media (pointer: coarse)` touch targets (`>= 44px`), and `.gov-fold` height-folding utility in `tokens.css`.
- Upgraded homepage `HeroLivePreview` with live `SegmentedControl` + `StatusDot`, upgraded `CatalogExplorer` zero-results view with `EmptyState`, and converted the 5 theme cards to semantic `<button type="button">` elements.
- Verified `7/7 knu-* --strict` checkers (`0` issues across `packages/ui/src` & `apps/web/src`), `0` real entities, and `120/120` live showcase coverage.

## [2.2.0] - 2026-12-29

### Direct Public-Sector Benchmark Study & Civic Pattern Upgrades
- Added `docs/competitor-study.md` documenting direct browser & repository analysis of **GOV.UK Design System**, **USWDS**, **Nigerian Design System (NDS)**, and **Ghana Government Design System (GGDS)** with zero copied code/assets.
- Added **`PhaseBanner`** (`phase-banner`) — compact GOV.UK-inspired service lifecycle banner (`alpha` / `beta` / `pilot` / `live`) with accessible feedback action.
- Added **`StepByStep`** (`step-by-step`) — numbered vertical procedure guide inspired by GOV.UK Step-by-Step Navigation and USWDS Step Indicator, complete with `aria-current="step"`, SLA duration hints, and expandable checklists.
- Upgraded **`ErrorSummary`** with unique `React.useId()` `aria-labelledby`, smart focus delegation to inner form controls, and a crisp `3px` crimson GOV.UK frame in `civic-aaa`.
- Upgraded **`CheckAnswers`** with per-row `sr-only` context on each `Thay đổi` button, prop synchronization, and wired it directly into Step 4 of **`PublicServiceWizard`** (with `PhaseBanner` and `aria-current="step"`).
- Expanded Registry from **106 → 108 live interactive items** (`108/108` verified by `scripts/verify-showcase-coverage.mjs`).

### AI Skills Spotlight & Open-Source Documentation
- Upgraded `/skills` (`SkillsMcpSection`) with a numbered `01 / 02 / 03` developer & AI agent onboarding path and 1-click copyable prompt recipes.
- Added `WCAG 2.2 AA/AAA` compliance status badges across all 108 `/docs/:slug` detail pages.
- Rewrote `README.md`, `packages/ui/README.md`, and `packages/cli/README.md` with real `v2.2.0` showcase screenshots (`docs/screenshots/`), explicit example-only data disclaimer, verified `shadcn` Quick Start, full 108-item catalog, AI-Native CLI/MCP/Skills guide, `7/7 knu-*` benchmark summary, and the 7-library `trungtien-org` ecosystem table.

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
