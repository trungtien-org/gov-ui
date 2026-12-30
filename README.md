<div align="center">

# Gov UI

**Vietnamese-first React 19 & Tailwind CSS v4 component library for Universities, Research Institutes, Public Service Portals & Government Agencies.**

*Hệ thống giao diện chuẩn mực cho Trường Đại học, Viện Nghiên cứu, Cổng Dịch vụ công và Cơ quan Công lập — 1 hệ API thống nhất, 5 biến thể thể chế trên nền OKLCH tĩnh lặng, tối ưu typography tiếng Việt & thể thức Nghị định 30/2020/NĐ-CP.*

<p>
  <a href="https://trungtien-org.github.io/gov-ui/releases"><img src="https://img.shields.io/badge/version-v2.3.1-b91c1c?style=flat-square" alt="Version v2.3.1" /></a>
  <a href="https://github.com/trungtien-org/gov-ui/actions/workflows/ci.yml"><img src="https://github.com/trungtien-org/gov-ui/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://github.com/trungtien-org/gov-ui/actions/workflows/pages.yml"><img src="https://github.com/trungtien-org/gov-ui/actions/workflows/pages.yml/badge.svg" alt="Deploy Pages" /></a>
  <a href="https://trungtien-org.github.io/gov-ui/r/registry.json"><img src="https://img.shields.io/badge/shadcn_registry-124_items-1d4ed8?style=flat-square" alt="Registry 124 items" /></a>
  <a href="https://trungtien-org.github.io/gov-ui/icons"><img src="https://img.shields.io/badge/icons-68_civic_&_academic_SVGs-0f766e?style=flat-square" alt="68 Civic & Academic SVG Icons" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-0ea5e9?style=flat-square&logo=react&logoColor=white" alt="React 19" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" /></a>
  <a href="https://trungtien-org.github.io/gov-ui/studios">Contrast studio</a>
  <a href="./docs/competitor-study.md"><img src="https://img.shields.io/badge/knu--*_strict-7%2F7_pass_(0_issues)-15803d?style=flat-square" alt="7/7 knu-* Strict Pass" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" alt="License MIT" /></a>
</p>

<p>
  <a href="https://trungtien-org.github.io/gov-ui/"><strong>Live Docs</strong></a> ·
  <a href="https://trungtien-org.github.io/gov-ui/components"><strong>UI + foundations (74)</strong></a> ·
  <a href="https://trungtien-org.github.io/gov-ui/blocks"><strong>Service blocks (44)</strong></a> ·
  <a href="https://trungtien-org.github.io/gov-ui/studios"><strong>Studios (3)</strong></a> ·
  <a href="https://trungtien-org.github.io/gov-ui/templates"><strong>Templates (3)</strong></a> ·
  <a href="https://trungtien-org.github.io/gov-ui/icons"><strong>Icons (68)</strong></a> ·
  <a href="https://trungtien-org.github.io/gov-ui/skills"><strong>AI Skills & MCP</strong></a> ·
  <a href="https://trungtien-org.github.io/gov-ui/releases"><strong>Releases (v2.3.1)</strong></a> ·
  <a href="https://trungtien-org.github.io/gov-ui/llms.txt"><strong>llms.txt</strong></a>
</p>

<br />

<img src="./docs/screenshots/hero-showcase.png" alt="Gov UI v2.3.1 Hero — Quiet OKLCH surfaces, SegmentedControl, One-Stop Dossier Queue & Five Institutional Themes" width="100%" />

</div>

> **Example-Only Data Disclaimer:** *All sample portals, institutions (`MHU` / `Trường Đại học Minh họa`), domains (`*.example.vn`), digital certificate authorities (`Demo-CA`), and hotlines (`1800 0000`) are fictional examples for UI demonstration only.* Automated CI enforcement via `scripts/check-no-real-entities.mjs` guarantees `0` real government or university entities anywhere in source, docs, skills, or generated registry files.

---

## Highlights — Built for Serious Public-Sector & Higher-Education Software

- **Zero Gimmicks, Standard Vietnamese-Ready Typography:** Strictly authoritative, legible typography (`Be Vietnam Pro` / `Inter` / `Source Serif 4` / `IBM Plex Mono`) tuned for stacked Vietnamese diacritics, tabular numerals (`gov-tabular`), citizen font scaling (`A- / A / A+`), and A4 `@media print` stylesheets.
- **5 Structurally Distinct Institutional Themes × Light/Dark:** Switch seamlessly via `data-gov-theme` between `gov-portal`, `university`, `admin-ops`, `civic-aaa` (GOV.UK WCAG AAA 19.6:1 contrast & `#FFDD00` focus), and `decree-doc` (archival A4 sheet for Decree 30/2020/NĐ-CP) — including scoped `<GovProvider target="self">` previews.
- **Public-Sector Form Patterns Verified Against GOV.UK, USWDS, Nigeria NDS & Ghana GGDS ([docs/competitor-study.md](./docs/competitor-study.md)):** Production-ready `OfficialBanner`, `PhaseBanner`, `StepByStep`, `ErrorSummary` (keyboard focus & field jumping), `CheckAnswers` (`sr-only` row context & inline/step editing), `PublicServiceWizard`, `OfficialDocumentViewer` (Decree 30 A4 + Print), `DigitalSignatureBadge`, `StudentTranscriptTable` (live 10.0 / 4.0 GPA), and `GovIdentifier`.
- **Showcase (`124/124` registry items, including one set of `68` civic/academic icons):** Verified on every build by `scripts/verify-showcase-coverage.mjs`, including **15 institutional micro-components (`v2.3.1`)** (`SegmentedControl`, `NumberStepper`, `StatusDot`, `Callout`, `CopyField`, `InlineEdit`, `AvatarGroup`, `ServiceRating`, `Sparkline`, `ProgressMeter`, `EmptyState`, `SplitPane`, `DescriptionList`, `FileAttachment`, `FilterChipBar`), dedicated `/docs/:slug` pages, live interactive stages, `WCAG 2.2 AA/AAA` badges, and copyable `shadcn` commands.
- **AI-Native DX:** Self-contained CLI (`@trungtien-org/gov-ui-cli`) with bundled offline registry + skills, built-in stdio **MCP Server (8 tools)**, **8 modular `gov-*` AI Skills** (including 4 executable audit scripts), and [`llms.txt`](https://trungtien-org.github.io/gov-ui/llms.txt).

---

## Visual Showcase (`v2.3.1`)

### 5 Institutional Themes Side-by-Side (`01–05`)

<p align="center">
  <a href="https://trungtien-org.github.io/gov-ui/#five-themes-cards">
    <img src="./docs/screenshots/five-themes.png" alt="Gov UI Five Institutional Themes — 01 gov-portal, 02 university, 03 admin-ops, 04 civic-aaa, 05 decree-doc" width="100%" />
  </a>
</p>

| **Quiet OKLCH Dark Mode** | **Decree 30/2020/NĐ-CP A4 Studio (`decree-doc`)** |
| :---: | :---: |
| <a href="https://trungtien-org.github.io/gov-ui/?mode=dark"><img src="./docs/screenshots/dark-mode.png" alt="Gov UI v2.3.0 Dark Mode across Hero and 5 institutional themes" /></a> | <a href="https://trungtien-org.github.io/gov-ui/studios?theme=decree-doc"><img src="./docs/screenshots/decree-studio-a4.png" alt="Gov UI Decree 30 A4 Document Composer Studio with sample MHU decision" /></a> |
| Dark surfaces across all 5 institutional themes.<br />**[Preview Dark Mode →](https://trungtien-org.github.io/gov-ui/?mode=dark)** | Live A4 administrative composer with National Title, Motto, `Demo-CA` seal & Print A4.<br />**[Open Decree 30 Studio →](https://trungtien-org.github.io/gov-ui/studios?theme=decree-doc)** |

### Dedicated Detail Page (`/docs/official-document-viewer`)

<p align="center">
  <a href="https://trungtien-org.github.io/gov-ui/docs/official-document-viewer">
    <img src="./docs/screenshots/doc-official-document-viewer.png" alt="Gov UI Detail Docs Page for OfficialDocumentViewer with WCAG 2.2 AA/AAA badge and live A4 preview" width="100%" />
  </a>
</p>

---

## 5 Institutional Themes × `<GovProvider>`

| # | Theme | Target Institution | Surface, Geometry & Accent Signature |
|---|---|---|---|
| `01` | `gov-portal` | Public Service Portals (DVC) | Warm white OKLCH canvas, neutral hairlines, `6px` radius, single authoritative crimson (`#B91C1C`) accent |
| `02` | `university` | Universities & Research Institutes | Cool alabaster canvas, airy `12px` card corners, refined academic cobalt (`#1D4ED8`) & credit progress accents |
| `03` | `admin-ops` | Internal Document Ops (QLVB) | High-density 8h/day workbench (`32px` table rows, `28px` controls), flat cool slate, `4px` radius, `0` shadows |
| `04` | `civic-aaa` | Maximum Accessibility (GOV.UK AAA) | Monochrome `19.6:1` (`#0B0C0C` on `#FFFFFF`), `0–2px` corners, `2px` black border, `#00703C` ledge button & `#FFDD00` focus |
| `05` | `decree-doc` | Legal & Decree 30 A4 Archives | Warm limestone desk framing pure white A4 paper, `Source Serif 4` headings, fine rules, restrained crimson CA seal |

Control theme, color mode, citizen font scale, high contrast, and print formatting declaratively via `<GovProvider>` (`target="root"` or scoped `target="self"`):

| HTML Attribute / CSS Rule | Values | Purpose |
|---|---|---|
| `data-gov-theme` | `"gov-portal"` · `"university"` · `"admin-ops"` · `"civic-aaa"` · `"decree-doc"` | Switches all `--gov-*` OKLCH surface, border, radius, and density tokens |
| `data-gov-mode` | `"light"` · `"dark"` | Syncs `color-scheme` and full Light/Dark institutional palettes |
| `data-gov-scale` | `"sm"` (`A-`) · `"md"` (`A`) · `"lg"` (`A+`) | Citizen-accessible typography scaling across the entire portal |
| `data-gov-contrast` | `"normal"` · `"high"` | Optional boosted border and text contrast mode |
| `@media print` | Built into `styles/tokens.css` & `decree-doc.css` | Clean A4 paper pagination, hides `.gov-no-print` chrome, preserves Decree 30 rules |

---

## Quick Start — Installation & Usage

| Method | Best For | Current Status | Command |
|---|---|---|---|
| **shadcn CLI Registry JSON** *(Recommended)* | Dropping components straight into React 19 + Tailwind v4 with auto-resolved HTTPS dependencies | **Verified live** (smoke-tested on Vite 6 + React 19 + TW v4) | `npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json` |
| **Gov UI CLI & MCP (from repo)** | Offline registry (`124` items), installing `8` AI skills, running stdio MCP server | **Verified live** from workspace build | `git clone ... && npm ci && npm run build && node packages/cli/dist/index.js list` |
| **Standalone npm (`@trungtien-org/gov-ui`)** | Single-package import with compiled `dist/styles.css` | **Not yet published to npmjs.org** *(use shadcn Registry JSON or workspace build today)* | *(upcoming npm publish)* |

> **Transparent package status:** `@trungtien-org/gov-ui` and `@trungtien-org/gov-ui-cli` have **not been published to `npmjs.org` yet**. Use the verified **`npx shadcn@latest add`** Registry JSON method below — every item resolves all transitive dependencies over HTTPS with zero relative `../` imports.

### 1. Install Components via `shadcn` Registry (Works Immediately)

Ensure your Vite / Next.js app has React 19, Tailwind CSS v4, `components.json`, and `@/*` aliased to `./src/*`:

```bash
# Install core provider + 5 institutional themes + 68 civic/academic icons
npx shadcn@latest add \
  https://trungtien-org.github.io/gov-ui/r/gov-provider.json \
  https://trungtien-org.github.io/gov-ui/r/gov-icons.json

# Add any public-sector or university blocks (dependencies resolve automatically)
npx shadcn@latest add \
  https://trungtien-org.github.io/gov-ui/r/official-banner.json \
  https://trungtien-org.github.io/gov-ui/r/phase-banner.json \
  https://trungtien-org.github.io/gov-ui/r/step-by-step.json \
  https://trungtien-org.github.io/gov-ui/r/public-service-wizard.json \
  https://trungtien-org.github.io/gov-ui/r/official-document-viewer.json \
  https://trungtien-org.github.io/gov-ui/r/gov-identifier.json
```

### 2. Render an Institutional Portal

```tsx
import "@/styles/gov-ui/index.css";
import { GovProvider } from "@/components/ui/gov/gov-provider";
import { OfficialBanner } from "@/components/ui/gov/official-banner";
import { PhaseBanner } from "@/components/ui/gov/phase-banner";
import { StepByStep } from "@/components/ui/gov/step-by-step";
import { PublicServiceWizard } from "@/components/ui/gov/public-service-wizard";
import { GovIdentifier } from "@/components/ui/gov/gov-identifier";

export function App() {
  return (
    <GovProvider defaultTheme="gov-portal" defaultMode="light" defaultScale="md">
      <OfficialBanner domainHint="coquan-mau.example.vn" showAccessibilityControls />
      <PhaseBanner phase="beta" />
      <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
        <StepByStep />
        <PublicServiceWizard showPhaseBanner={false} />
      </main>
      <GovIdentifier />
    </GovProvider>
  );
}
```

---

## Catalog — 124 registry items

The catalog groups 3 foundations (styles, provider and icon set) with 71 UI controls, then separates 44 service blocks, 3 studios and 3 templates. The registry wire types count the same entries differently: 1 style, 73 UI and 50 blocks. Individual icons are not separate registry items.

Try the local booking demo on the home page. Choose an available time, confirm, then change it. This example uses fictional data and never reserves a real appointment. The Button and AppointmentBooking docs include state controls and matching JSX. Search accepts unaccented Vietnamese (e.g. `nut bam`) and ranks names before aliases, categories and descriptions.

Each item has a preview, code snippet, and direct shadcn JSON endpoint at `https://trungtien-org.github.io/gov-ui/r/<slug>.json`.

### Foundation (`3` items)

| Slug & Live Docs | Description |
|---|---|
| [`gov-styles`](https://trungtien-org.github.io/gov-ui/docs/gov-styles) | Core `--gov-*` OKLCH tokens, citizen scale (`A-/A/A+`), `@media print` A4 rules & all 5 themes |
| [`gov-provider`](https://trungtien-org.github.io/gov-ui/docs/gov-provider) | `<GovProvider>` context managing theme, mode, scale, high contrast, reduced motion & scoped `target="self"` |
| [`gov-icons`](https://trungtien-org.github.io/gov-ui/docs/gov-icons) | 68 custom `24×24` civic, government, Decree 30, and university SVG icons (`GOV_ICONS`, `GOV_ICON_NAMES`) |

### Signature Public-Sector & University Blocks (`20` items)

| Slug & Live Docs | Title | Description |
|---|---|---|
| [`appointment-booking`](https://trungtien-org.github.io/gov-ui/docs/appointment-booking) | AppointmentBooking | VI/EN time slots, full and empty states, local confirmation and rescheduling |
| [`official-banner`](https://trungtien-org.github.io/gov-ui/docs/official-banner) | Official Banner | USWDS/SGDS-inspired agency verification strip with expandable `*.example.vn` HTTPS disclosure |
| [`phase-banner`](https://trungtien-org.github.io/gov-ui/docs/phase-banner) | Phase Banner *(v2.2)* | GOV.UK-inspired compact lifecycle banner (`Alpha` / `Beta` / `Pilot` / `Live`) with feedback action |
| [`step-by-step`](https://trungtien-org.github.io/gov-ui/docs/step-by-step) | Step-by-Step *(v2.2)* | Numbered vertical procedure navigation (`aria-current="step"`, SLA hints & expandable checklists) |
| [`public-service-wizard`](https://trungtien-org.github.io/gov-ui/docs/public-service-wizard) | Public Service Wizard | 4-step online dossier submission with `PhaseBanner`, `ErrorSummary`, `CheckAnswers` & receipt code |
| [`check-answers`](https://trungtien-org.github.io/gov-ui/docs/check-answers) | Check Answers (GOV.UK) | Summary list with accessible `sr-only` row context on every `Thay đổi` action before submission |
| [`dossier-status-tracker`](https://trungtien-org.github.io/gov-ui/docs/dossier-status-tracker) | Dossier Status Tracker | Public one-stop dossier code lookup with progress bar, SLA due date, and handling department |
| [`dossier-timeline`](https://trungtien-org.github.io/gov-ui/docs/dossier-timeline) | Dossier Timeline | Vertical administrative routing history (Receive → Process → Sign CA → Issue) |
| [`official-document-viewer`](https://trungtien-org.github.io/gov-ui/docs/official-document-viewer) | Official Document Viewer | Decree 30/2020/NĐ-CP A4 document layout with National Title, Motto, CA Seal & Print A4 |
| [`digital-signature-badge`](https://trungtien-org.github.io/gov-ui/docs/digital-signature-badge) | Digital Signature Badge | Official CA digital signature verification stamp (`Demo-CA`, signer, timestamp & validity) |
| [`academic-schedule-grid`](https://trungtien-org.github.io/gov-ui/docs/academic-schedule-grid) | Academic Schedule Grid | University weekly timetable and exam schedule with Teaching/Exam view switcher |
| [`student-transcript-table`](https://trungtien-org.github.io/gov-ui/docs/student-transcript-table) | Student Transcript Table | Credit transcript calculating 10-point scores, letter grades (`A+`–`F`), 4.0 GPA & standing |
| [`official-notice-board`](https://trungtien-org.github.io/gov-ui/docs/official-notice-board) | Official Notice Board | Agency & university bulletin board with `HỎA TỐC`, `KHẨN`, `MỚI` priority badges & filters |
| [`citizen-feedback-card`](https://trungtien-org.github.io/gov-ui/docs/citizen-feedback-card) | Citizen Feedback Card | Public petition & 5-level citizen satisfaction evaluation form with receipt confirmation |
| [`fee-schedule-table`](https://trungtien-org.github.io/gov-ui/docs/fee-schedule-table) | Fee & Tuition Schedule | Transparent administrative fee and university credit tuition table with live calculator |
| [`vneid-sso-auth-card`](https://trungtien-org.github.io/gov-ui/docs/vneid-sso-auth-card) | Citizen & University SSO | Sample multi-role SSO login card (Citizen Demo, Cadre, Student) with 6-digit OTP |
| [`gov-metric-grid`](https://trungtien-org.github.io/gov-ui/docs/gov-metric-grid) | Gov Metric Grid | 4-card public transparency KPI grid (on-time SLA, online dossiers, satisfaction, turnaround) |
| [`department-directory`](https://trungtien-org.github.io/gov-ui/docs/department-directory) | Department Directory | Searchable Faculty, Institute, Department, and One-Stop Office directory with room & hours |
| [`gov-theme-bar`](https://trungtien-org.github.io/gov-ui/docs/gov-theme-bar) | Gov Theme Bar | Interactive segmented bar switching all 5 institutional themes, Light/Dark & font scale |
| [`gov-identifier`](https://trungtien-org.github.io/gov-ui/docs/gov-identifier) | Gov Identifier | USWDS-inspired parent authority footer with mandatory links, sample hotline & disclaimer |

### Interactive Studios (`3`) & Full-App Templates (`3`)

| Slug & Live Docs | Kind | Description |
|---|---|---|
| [`studio-decree-composer`](https://trungtien-org.github.io/gov-ui/docs/studio-decree-composer) | Studio | Interactive Decree 30/2020/NĐ-CP composer with live A4 preview, CA seal, JSON copy & Print PDF |
| [`studio-service-workflow`](https://trungtien-org.github.io/gov-ui/docs/studio-service-workflow) | Studio | One-stop public-service workflow builder with SLA stages, mandatory checklists & JSON/JSX export |
| [`studio-wcag-audit`](https://trungtien-org.github.io/gov-ui/docs/studio-wcag-audit) | Studio | Interactive WCAG 2.2 AA/AAA contrast calculator, `A-/A/A+` scale tester & `#FFDD00` focus simulator |
| [`template-public-service-portal`](https://trungtien-org.github.io/gov-ui/docs/template-public-service-portal) | Template | End-to-end Example Public Service Portal (Banner, Metrics, Wizard, Tracker, Feedback, Identifier) |
| [`template-university-portal`](https://trungtien-org.github.io/gov-ui/docs/template-university-portal) | Template | End-to-end Example University Student Portal (Timetable, 4.0/10.0 Transcript, Tuition, AI Advisor) |
| [`template-document-management`](https://trungtien-org.github.io/gov-ui/docs/template-document-management) | Template | High-density QLVB Document Management workspace (Dispatch Table, Kanban, A4 Viewer, Audit Log) |

### Institutional & University Micro-Components (`15` items — `v2.3.0` / `v2.3.1`)

| Slug & Live Docs | Component | Description |
|---|---|---|
| [`segmented-control`](https://trungtien-org.github.io/gov-ui/docs/segmented-control) | `SegmentedControl` | Tactile mode switcher with `transform`-sliding indicator & arrow-key navigation |
| [`number-stepper`](https://trungtien-org.github.io/gov-ui/docs/number-stepper) | `NumberStepper` | Tabular copy-count / course-credit stepper with min/max/step & spinbutton keys |
| [`status-dot`](https://trungtien-org.github.io/gov-ui/docs/status-dot) | `StatusDot` | 5-stage dossier lifecycle indicator (`received` / `processing` / `supplement` / `completed` / `rejected`) |
| [`callout`](https://trungtien-org.github.io/gov-ui/docs/callout) | `Callout` | Restrained legal notice & academic note with semantic left border and optional citation |
| [`copy-field`](https://trungtien-org.github.io/gov-ui/docs/copy-field) | `CopyField` | One-click copyable identifier field (`HS-2026-000123`, `MHU-2026-001`) with `aria-live` status |
| [`inline-edit`](https://trungtien-org.github.io/gov-ui/docs/inline-edit) | `InlineEdit` | In-place editable dossier title or note (`Enter` save, `Esc` cancel, `16px` mobile input) |
| [`avatar-group`](https://trungtien-org.github.io/gov-ui/docs/avatar-group) | `AvatarGroup` | Committee & faculty avatar stack with `+N` expandable roster and role tooltip |
| [`rating`](https://trungtien-org.github.io/gov-ui/docs/rating) | `ServiceRating` | WCAG 2.2 AAA 1–5 public-service satisfaction rating with keyboard arrows & `1–5` keys |
| [`sparkline`](https://trungtien-org.github.io/gov-ui/docs/sparkline) | `Sparkline` | Zero-dependency SVG mini dossier throughput trend chart with `tabular-nums` & delta |
| [`meter`](https://trungtien-org.github.io/gov-ui/docs/meter) | `ProgressMeter` | Semantic `role="meter"` bar with 3 threshold zones for credits & SLA compliance |
| [`empty-state`](https://trungtien-org.github.io/gov-ui/docs/empty-state) | `EmptyState` | Standard institutional empty state (`role="status"`) for queues and course search |
| [`split-pane`](https://trungtien-org.github.io/gov-ui/docs/split-pane) | `SplitPane` | Pointer & keyboard resizable dual-pane decree/memo comparison with mobile collapse |
| [`description-list`](https://trungtien-org.github.io/gov-ui/docs/description-list) | `DescriptionList` | Semantic `<dl>/<dt>/<dd>` metadata list with tabular numerals & one-click copy (`v2.3.1`) |
| [`file-attachment`](https://trungtien-org.github.io/gov-ui/docs/file-attachment) | `FileAttachment` | Compact single-row document attachment with `Demo-CA` seal badge & touch actions (`v2.3.1`) |
| [`filter-chip-bar`](https://trungtien-org.github.io/gov-ui/docs/filter-chip-bar) | `FilterChipBar` | Accessible single/multi-select filter chip bar with `aria-pressed` & tabular counts (`v2.3.1`) |

<details>
<summary><strong>Base UI Primitives (56 items) — Click to expand full table</strong></summary>

| Slug & Live Docs | Description |
|---|---|
| [`accordion`](https://trungtien-org.github.io/gov-ui/docs/accordion) | Accessible collapsible FAQ and administrative guidance accordion on `@base-ui/react` |
| [`action-button`](https://trungtien-org.github.io/gov-ui/docs/action-button) | Stateful async action button with pending, success, and error feedback |
| [`alert`](https://trungtien-org.github.io/gov-ui/docs/alert) | Accessible government and university callout banner with semantic ARIA roles |
| [`alert-dialog`](https://trungtien-org.github.io/gov-ui/docs/alert-dialog) | Modal confirmation dialog on `@base-ui/react` for irreversible approvals |
| [`animated-number`](https://trungtien-org.github.io/gov-ui/docs/animated-number) | Tabular numeric KPI counter respecting `prefers-reduced-motion` |
| [`announcement-bar`](https://trungtien-org.github.io/gov-ui/docs/announcement-bar) | Dismissible top advisory bar for urgent notices or admission deadlines |
| [`avatar`](https://trungtien-org.github.io/gov-ui/docs/avatar) | Accessible institutional avatar with explicit dimensions and initials fallback |
| [`badge`](https://trungtien-org.github.io/gov-ui/docs/badge) | Quiet 10–12% tinted semantic status badge for dossier states and dispatches |
| [`breadcrumb`](https://trungtien-org.github.io/gov-ui/docs/breadcrumb) | Accessible hierarchical breadcrumb trail (GOV.UK / DSFR style) |
| [`button`](https://trungtien-org.github.io/gov-ui/docs/button) | Authoritative button with WCAG AA/AAA focus rings & GOV.UK ledge in `civic-aaa` |
| [`calendar`](https://trungtien-org.github.io/gov-ui/docs/calendar) | Vietnamese-ready monthly date selector for appointments and decrees |
| [`card`](https://trungtien-org.github.io/gov-ui/docs/card) | Quiet hairline institutional container adapting OKLCH surface & radius across 5 themes |
| [`carousel`](https://trungtien-org.github.io/gov-ui/docs/carousel) | Keyboard-navigable slide deck for campus bulletins and service guides |
| [`checkbox`](https://trungtien-org.github.io/gov-ui/docs/checkbox) | Large-target accessible checkbox on `@base-ui/react` |
| [`code-block`](https://trungtien-org.github.io/gov-ui/docs/code-block) | Monospace code/CLI block with one-click copy button |
| [`collapsible`](https://trungtien-org.github.io/gov-ui/docs/collapsible) | Expandable disclosure section on `@base-ui/react` (GOV.UK Details pattern) |
| [`combobox`](https://trungtien-org.github.io/gov-ui/docs/combobox) | Searchable autocomplete selector for jurisdictions, majors, and procedure codes |
| [`command-menu`](https://trungtien-org.github.io/gov-ui/docs/command-menu) | Keyboard-first quick search palette (`Ctrl+K`) |
| [`context-menu`](https://trungtien-org.github.io/gov-ui/docs/context-menu) | Right-click / keyboard action menu for dispatch lists and dossier tables |
| [`countdown`](https://trungtien-org.github.io/gov-ui/docs/countdown) | Tabular SLA and admission deadline countdown timer |
| [`date-picker`](https://trungtien-org.github.io/gov-ui/docs/date-picker) | Vietnamese `dd/mm/yyyy` date picker with interactive calendar popup |
| [`dialog`](https://trungtien-org.github.io/gov-ui/docs/dialog) | Whole-pixel flex-centered modal dialog on `@base-ui/react` |
| [`drawer`](https://trungtien-org.github.io/gov-ui/docs/drawer) | Bottom or side slide-over drawer on `@base-ui/react` |
| [`dropdown-menu`](https://trungtien-org.github.io/gov-ui/docs/dropdown-menu) | Accessible action dropdown menu on `@base-ui/react` |
| [`error-summary`](https://trungtien-org.github.io/gov-ui/docs/error-summary) | GOV.UK WCAG 2.2 AAA error summary (`role="alert"`, unique IDs, direct field focus) |
| [`file-dropzone`](https://trungtien-org.github.io/gov-ui/docs/file-dropzone) | Dossier attachment upload zone supporting PDF/DOCX/XML files |
| [`form-field`](https://trungtien-org.github.io/gov-ui/docs/form-field) | GOV.UK-inspired form field wrapper with label, hint text & inline error bar |
| [`hold-button`](https://trungtien-org.github.io/gov-ui/docs/hold-button) | Press-and-hold confirmation button for high-impact administrative actions |
| [`hover-card`](https://trungtien-org.github.io/gov-ui/docs/hover-card) | Accessible glossary and department contact preview card |
| [`icon-button`](https://trungtien-org.github.io/gov-ui/docs/icon-button) | Square icon-only button requiring an accessible `aria-label` |
| [`input`](https://trungtien-org.github.io/gov-ui/docs/input) | 32px accessible text input with Vietnamese IME compatibility & invalid ring |
| [`input-group`](https://trungtien-org.github.io/gov-ui/docs/input-group) | Compound input with prefix/suffix addons (`VNĐ`, `*.example.vn`, search) |
| [`kbd`](https://trungtien-org.github.io/gov-ui/docs/kbd) | Keyboard shortcut indicator badge |
| [`label`](https://trungtien-org.github.io/gov-ui/docs/label) | Form field label with optional required indicator |
| [`otp-input`](https://trungtien-org.github.io/gov-ui/docs/otp-input) | 6-digit SMS/SSO one-time password input with paste & auto-advance |
| [`pagination`](https://trungtien-org.github.io/gov-ui/docs/pagination) | Accessible numeric pagination control for document repositories |
| [`popover`](https://trungtien-org.github.io/gov-ui/docs/popover) | Accessible floating panel on `@base-ui/react` |
| [`progress`](https://trungtien-org.github.io/gov-ui/docs/progress) | Accessible progress bar on `@base-ui/react` for credits and SLA tracking |
| [`radio-group`](https://trungtien-org.github.io/gov-ui/docs/radio-group) | Large-target radio choice list on `@base-ui/react` for citizen declarations |
| [`resizable`](https://trungtien-org.github.io/gov-ui/docs/resizable) | Adjustable split-pane container for Decree 30 viewing & QLVB metadata |
| [`scroll-area`](https://trungtien-org.github.io/gov-ui/docs/scroll-area) | Accessible scrollable container on `@base-ui/react` |
| [`secret-field`](https://trungtien-org.github.io/gov-ui/docs/secret-field) | Masked CCCD, CA signing PIN, or key field with reveal & copy controls |
| [`select`](https://trungtien-org.github.io/gov-ui/docs/select) | Accessible dropdown select on `@base-ui/react` |
| [`separator`](https://trungtien-org.github.io/gov-ui/docs/separator) | Structural horizontal/vertical divider with administrative double-rule variant |
| [`sheet`](https://trungtien-org.github.io/gov-ui/docs/sheet) | Side inspection panel on `@base-ui/react` |
| [`skeleton`](https://trungtien-org.github.io/gov-ui/docs/skeleton) | Loading placeholder respecting `prefers-reduced-motion` |
| [`slider`](https://trungtien-org.github.io/gov-ui/docs/slider) | Accessible numeric range slider on `@base-ui/react` |
| [`spinner`](https://trungtien-org.github.io/gov-ui/docs/spinner) | Accessible loading indicator with polite screen-reader announcement |
| [`switch`](https://trungtien-org.github.io/gov-ui/docs/switch) | Binary toggle on `@base-ui/react` with smooth transform thumb |
| [`table`](https://trungtien-org.github.io/gov-ui/docs/table) | Authoritative table primitives (`40px` default / `32px` compact in `admin-ops`) |
| [`tabs`](https://trungtien-org.github.io/gov-ui/docs/tabs) | Tabbed navigation on `@base-ui/react` with quiet underline indicator |
| [`tag-input`](https://trungtien-org.github.io/gov-ui/docs/tag-input) | Keyword & recipient (`Nơi nhận`) tag input |
| [`textarea`](https://trungtien-org.github.io/gov-ui/docs/textarea) | Multi-line accessible text area for petitions and official dispatches |
| [`toast`](https://trungtien-org.github.io/gov-ui/docs/toast) | Accessible live-region toast notification |
| [`toggle-group`](https://trungtien-org.github.io/gov-ui/docs/toggle-group) | Segmented toggle group for scale, semester, or dispatch priority filters |
| [`tooltip`](https://trungtien-org.github.io/gov-ui/docs/tooltip) | Accessible tooltip on `@base-ui/react` |

</details>

<details>
<summary><strong>Enterprise, Data, AI & Workspace Blocks (24 items) — Click to expand full table</strong></summary>

| Slug & Live Docs | Description |
|---|---|
| [`ai-agent-card`](https://trungtien-org.github.io/gov-ui/docs/ai-agent-card) | Transparent public-service & academic AI assistant card with citations & disclaimer |
| [`app-shell`](https://trungtien-org.github.io/gov-ui/docs/app-shell) | Portal application shell with sidebar navigation, masthead, and workspace |
| [`audio-notice-player`](https://trungtien-org.github.io/gov-ui/docs/audio-notice-player) | Assistive audio bulletin player with speed control & synchronized transcript |
| [`audit-log-terminal`](https://trungtien-org.github.io/gov-ui/docs/audit-log-terminal) | Read-only security & CA signature integrity audit log viewer |
| [`control-center`](https://trungtien-org.github.io/gov-ui/docs/control-center) | Quick settings panel for font scale, Light/Dark, contrast, reduced motion & print |
| [`data-flow`](https://trungtien-org.github.io/gov-ui/docs/data-flow) | Interactive ISO 9001 & One-Stop workflow routing diagram |
| [`data-table`](https://trungtien-org.github.io/gov-ui/docs/data-table) | Filterable, sortable, paginated institutional data table with CSV export |
| [`execution-trace`](https://trungtien-org.github.io/gov-ui/docs/execution-trace) | Transparent step-by-step AI & legal-rule verification trace |
| [`export-panel`](https://trungtien-org.github.io/gov-ui/docs/export-panel) | Multi-format report exporter (PDF A4, CSV, JSON, JSX) |
| [`focus-timer`](https://trungtien-org.github.io/gov-ui/docs/focus-timer) | Session timer for university exams, thesis defenses, and counter SLA windows |
| [`folder-deck`](https://trungtien-org.github.io/gov-ui/docs/folder-deck) | Archival dossier folder grid organized by academic year or administrative term |
| [`full-chat`](https://trungtien-org.github.io/gov-ui/docs/full-chat) | Interactive citizen & student support chat interface |
| [`gov-chart`](https://trungtien-org.github.io/gov-ui/docs/gov-chart) | Zero-dependency accessible SVG bar & line chart for agency/university statistics |
| [`kanban-board`](https://trungtien-org.github.io/gov-ui/docs/kanban-board) | Multi-column dossier & dispatch routing board |
| [`leaderboard`](https://trungtien-org.github.io/gov-ui/docs/leaderboard) | PAR Index & Faculty performance leaderboard with proportional bars |
| [`notification-center`](https://trungtien-org.github.io/gov-ui/docs/notification-center) | Institutional inbox for signed dispatches and academic deadline alerts |
| [`palette-picker`](https://trungtien-org.github.io/gov-ui/docs/palette-picker) | Visual token swatch & verified WCAG contrast pair inspector |
| [`portal-404`](https://trungtien-org.github.io/gov-ui/docs/portal-404) | GOV.UK-inspired 404 page with plain-language help, search & sample hotline |
| [`project-checklist`](https://trungtien-org.github.io/gov-ui/docs/project-checklist) | Mandatory dossier or graduation checklist with completion progress |
| [`prompt-library`](https://trungtien-org.github.io/gov-ui/docs/prompt-library) | Reusable drafting templates for Decree 30 dispatches and citizen guidance |
| [`questionnaire`](https://trungtien-org.github.io/gov-ui/docs/questionnaire) | Policy consultation & student course evaluation survey |
| [`stat-bar`](https://trungtien-org.github.io/gov-ui/docs/stat-bar) | Quiet executive KPI strip with tabular numerals and hairline dividers |
| [`uptime-heatmap`](https://trungtien-org.github.io/gov-ui/docs/uptime-heatmap) | 90-day public portal SLA availability heatmap |
| [`weather-advisory-card`](https://trungtien-org.github.io/gov-ui/docs/weather-advisory-card) | Civil defense & campus weather advisory notice card |

</details>

---

## AI-Native Integration: CLI, stdio MCP Server, 8 Skills & `llms.txt`

Inspired by the **Nigerian Design System's** focus on AI agent skills and extended with executable verification scripts, `gov-ui` ships ready for Claude Code, Codex, Cursor, and Antigravity:

### 1. Self-Contained CLI (`@trungtien-org/gov-ui-cli`)

All `124` registry JSON files and `8` modular skills are bundled directly into `packages/cli/dist/assets/`, so the CLI and MCP server run standalone from any directory (`/tmp` verified):

```bash
node packages/cli/dist/index.js init
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add gov-provider phase-banner step-by-step official-document-viewer
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill add all
node packages/cli/dist/index.js mcp
```

### 2. Built-in stdio MCP Server (`8` Tools)

```json
{
  "mcpServers": {
    "gov-ui": {
      "command": "node",
      "args": ["packages/cli/dist/index.js", "mcp"]
    }
  }
}
```

Tools exposed: `list_components`, `search_components`, `get_component`, `list_themes_and_tokens`, `list_skills`, `get_skill`, `get_gov_accessibility_guide`, `generate_decree_template`.

### 3. Eight Modular AI Skills (`skills/gov-*`) & `llms.txt`

- `gov-ui` · `gov-wcag-aaa` (`check-contrast.mjs`) · `gov-decree-30` (`check-decree30.mjs`) · `gov-university-portal` · `gov-public-service-flow` · `gov-bilingual-vietnamese` (`check-vietnamese.mjs`) · `gov-admin-ops-density` · `gov-mcp-registry` (`check-registry.mjs`)
- Full LLM index: [`https://trungtien-org.github.io/gov-ui/llms.txt`](https://trungtien-org.github.io/gov-ui/llms.txt)

---

## Accessibility, Compliance & Knowns UI Benchmarks

| Verification Gate | Command / Checker | Result (`v2.3.1`) |
|---|---|---|
| **Knowns UI Craft (`7/7 knu-* --strict`)** | `surface-theming`, `alignment`, `accessibility`, `data-presentation`, `responsive`, `loading-states`, `motion-choreography` | **7/7 PASS (`0` issues)** |
| **Example-Only Data Guard** | `node scripts/check-no-real-entities.mjs` | **PASS (`0` violations across source, docs, skills & registry)** |
| **Live Showcase Coverage** | `node scripts/verify-showcase-coverage.mjs` | **124 registry slugs covered** |
| **Accessibility** | Verify contrast per control, state and theme, keyboard focus and error links | The theme name `civic-aaa` is a design target, not a WCAG certification. |
| **Competitor Benchmark Audit** | Direct browser & repo analysis of GOV.UK, USWDS, Nigeria NDS & Ghana GGDS | Documented in [docs/competitor-study.md](./docs/competitor-study.md) |

---

## Sister Libraries in `trungtien-org`

Gov UI is part of the **7-library open-source UI design system collection** by **`trungtien-org`** — each built on **React 19, Tailwind CSS v4, `@base-ui/react`, shadcn Registry JSON, stdio MCP, and bilingual VI/EN docs**:

| Library | Aesthetic & Themes | Live Showcase | Repository | Registry Index |
|---|---|---|---|---|
| **Gov UI** *(this repo)* | **Public Services & Universities** — `gov-portal`, `university`, `admin-ops`, `civic-aaa`, `decree-doc` | [Live Docs](https://trungtien-org.github.io/gov-ui/) | [trungtien-org/gov-ui](https://github.com/trungtien-org/gov-ui) | [`/r/registry.json`](https://trungtien-org.github.io/gov-ui/r/registry.json) |
| **Nibble UI** | **Pixel Art** — `8bit`, `gameboy`, `rpg`, `win98`, `neo` × 4 densities | [Live Docs](https://trungtien-org.github.io/nibble-ui/) | [trungtien-org/nibble-ui](https://github.com/trungtien-org/nibble-ui) | [`/r/registry.json`](https://trungtien-org.github.io/nibble-ui/r/registry.json) |
| **Dial UI** | **Tactile Hardware & Synth** — `rams`, `field`, `eurorack`, `avionics`, `oscilloscope` | [Live Docs](https://trungtien-org.github.io/dial-ui/) | [trungtien-org/dial-ui](https://github.com/trungtien-org/dial-ui) | [`/r/registry.json`](https://trungtien-org.github.io/dial-ui/r/registry.json) |
| **Folio UI** | **Print & Paper Craft** — `risograph`, `broadsheet`, `notebook`, `blueprint`, `zine` | [Live Docs](https://trungtien-org.github.io/folio-ui/) | [trungtien-org/folio-ui](https://github.com/trungtien-org/folio-ui) | [`/r/registry.json`](https://trungtien-org.github.io/folio-ui/r/registry.json) |
| **Inkwell UI** | **Hand-Drawn & Woodblock** — `ink`, `draft`, `watercolor`, `woodblock` (Đông Hồ), `chalk` | [Live Docs](https://trungtien-org.github.io/inkwell-ui/) | [trungtien-org/inkwell-ui](https://github.com/trungtien-org/inkwell-ui) | [`/r/registry.json`](https://trungtien-org.github.io/inkwell-ui/r/registry.json) |
| **Prism UI** | **Liquid Glass & Physical Materials** — `liquid-glass`, `acrylic`, `ceramic`, `aluminum`, `obsidian` | [Live Docs](https://trungtien-org.github.io/prism-ui/) | [trungtien-org/prism-ui](https://github.com/trungtien-org/prism-ui) | [`/r/registry.json`](https://trungtien-org.github.io/prism-ui/r/registry.json) |
| **Forma UI** | **Swiss, Bauhaus & TUI** — `swiss`, `bauhaus`, `brutal`, `tui`, `kinetic` | [Live Docs](https://trungtien-org.github.io/forma-ui/) | [trungtien-org/forma-ui](https://github.com/trungtien-org/forma-ui) | [`/r/registry.json`](https://trungtien-org.github.io/forma-ui/r/registry.json) |

---

## Local Development & Project Structure

Requires **Node.js >= 22**.

```bash
npm ci                  # Install workspace dependencies
npm run dev             # Start apps/web interactive docs (Vite 6)
npm run typecheck       # Strict TypeScript check across packages/ui, packages/cli, apps/web
npm test                # Entity guard + Vitest UI tests + Node CLI/MCP tests + coverage
npm run build:registry  # Regenerate apps/web/public/r/*.json, registry.json, llms.txt & sitemap.xml
npm run build           # Full build: packages/ui -> registry -> packages/cli -> apps/web
```

| Path | Description |
|---|---|
| `packages/ui` | Core component library (`@trungtien-org/gov-ui`): tokens, 5 institutional themes, 68 icons, 71 UI primitives & micro-components, 50 blocks including studios and templates |
| `packages/cli` | Standalone CLI & stdio MCP server (`@trungtien-org/gov-ui-cli`) with bundled offline registry + skills |
| `skills/` | 8 modular `gov-*` AI Skills (`catalog.json`, `SKILL.md` playbooks & 4 Node audit scripts) |
| `apps/web` | Bilingual VI/EN docs app with static entry pages and client navigation (`/docs/:slug` for all 124 items, `/studios`, `/templates`, `/skills`, `/releases`) |
| `scripts/` | `build-registry.mjs`, `verify-showcase-coverage.mjs` (`124/124`), and `check-no-real-entities.mjs` (`0` real entities) |
| `docs/` | Competitor study (`docs/competitor-study.md`), manifesto (`docs/research-and-manifesto.md`) & verified screenshots (`docs/screenshots/`) |

### Test direct links at the Pages base

Run `VITE_BASE_PATH=/gov-ui/ npm run build`. Mount `apps/web/dist` at `/gov-ui/` on a static server **without** SPA fallback. The web build creates a directory index for each sitemap entry plus the legacy `/ai` alias. A server may redirect the slashless URL to its directory before returning 200. Unknown pages must still return 404.

With Playwright and Chromium already available, run `node scripts/test-pages.mjs http://127.0.0.1:4777/gov-ui` (set `PLAYWRIGHT_MODULE` to the absolute Playwright entry path if external). It checks HTTP status, canonical links, rendered content, language, history, booking and error recovery. Local results do not imply deployment.

## Contributing, Releases & License

- **Contributing:** Issues and PRs are welcome! Before opening a PR, run `npm run typecheck && npm test && npm run build && npm run build:registry` and confirm `scripts/check-no-real-entities.mjs` passes with `0` violations.
- **Latest Release:** [`v2.3.1`](https://trungtien-org.github.io/gov-ui/releases) — see full history in [CHANGELOG.md](./CHANGELOG.md).
- **License:** [MIT](./LICENSE) © 2026 trungtien-org / Gov UI
