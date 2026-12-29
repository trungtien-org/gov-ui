# Gov UI (`gov-ui`)

**Hệ thống Giao diện Chuẩn mực cho Trường Đại học, Viện Nghiên cứu, Cổng Dịch vụ công và Cơ quan Nhà nước Việt Nam**  
*Authoritative, WCAG 2.2 AA/AAA React 19 + Tailwind CSS v4 Component Library for Public Institutions & Higher Education*

- **Live Interactive Showcase (100% Coverage):** [https://trungtien-org.github.io/gov-ui/](https://trungtien-org.github.io/gov-ui/)
- **shadcn Registry Index:** `https://trungtien-org.github.io/gov-ui/r/registry.json`
- **AI / LLMs Guide:** `https://trungtien-org.github.io/gov-ui/llms.txt`
- **Nghiên cứu & Tuyên ngôn Thiết kế:** [docs/research-and-manifesto.md](./docs/research-and-manifesto.md)

---

## Điểm nổi bật (Highlights)

- **100% Nghiêm túc, Dễ đọc, Chuẩn Tiếng Việt:** Tuyệt đối không dùng font kỳ dị hay hiệu ứng trò chơi. Sử dụng hệ font phổ thông sắc nét (`Be Vietnam Pro` / `Inter` / `Source Serif 4` / `IBM Plex Mono`) tối ưu dấu xếp tầng tiếng Việt, `tabular-nums`, cỡ chữ công dân (`A- / A / A+`) và `@media print` khổ giấy A4.
- **5 Biến thể Thể chế KHÁC BIỆT CẤU TRÚC × Sáng/Tối:**
  1. `gov-portal` — Cổng Dịch vụ công / Bộ ngành (dải đỏ thẫm `#B91C1C` + chỉ vàng đồng `#CA8A04`, bo `6px`).
  2. `university` — Cổng Đại học / Học thuật (vạch dọc xanh navy `#0F3D7A` cạnh trái `4px` + lam tri thức `#2563EB`, bo `8px`).
  3. `admin-ops` — Quản trị Nội bộ / Văn thư QLVB (mật độ cao 8h/ngày, viền `1px` sắc nét, bo `4px`, header xám slate, 0 bóng thừa).
  4. `civic-aaa` — Tiếp cận Tối đa chuẩn GOV.UK WCAG AAA (tương phản 19.6:1, bo `0px`, viền đen `2px`, vòng focus vàng `#FFDD00` + gạch chân đen `3px`, nút chính xanh lá `#00703C` cạnh đáy 3D).
  5. `decree-doc` — Văn bản Pháp quy Nghị định 30/2020/NĐ-CP (tờ giấy A4 `#FFFFFF` trên bàn `#ECEAE4`, `Source Serif 4`, đường kẻ đôi `3px double`, khung dấu đỏ CA).
- **106 Registry Items + 68 Biểu tượng Hành chính & Học thuật (`gov-ui/icons`):**
  - 3 nền tảng (`gov-styles`, `gov-provider`, `gov-icons`)
  - 56 Base UI Primitives trên `@base-ui/react` (gồm cả `ErrorSummary` chuẩn GOV.UK)
  - 17 Khối chuyên ngành Công lập & Đại học (`OfficialBanner`, `PublicServiceWizard`, `DossierStatusTracker`, `DossierTimeline`, `OfficialDocumentViewer`, `DigitalSignatureBadge`, `AcademicScheduleGrid`, `StudentTranscriptTable`, `OfficialNoticeBoard`, `CitizenFeedbackCard`, `FeeScheduleTable`, `VneidSsoAuthCard`, `GovMetricGrid`, `DepartmentDirectory`, `GovThemeBar`, `CheckAnswers`, `GovIdentifier`)
  - 24 Khối Dữ liệu, AI & Điều hành (`DataTable`, `DataFlow`, `KanbanBoard`, `UptimeHeatmap`, `GovChart`, `AiAgentCard`, `AuditLogTerminal`, `AudioNoticePlayer`, ...)
  - 3 Xưởng Tương tác (`DecreeComposerStudio`, `ServiceWorkflowStudio`, `WcagAuditStudio`)
  - 3 Mẫu Ứng dụng Hoàn chỉnh (`PublicServicePortalTemplate`, `UniversityPortalTemplate`, `DocumentManagementTemplate`)
- **AI-Native:** CLI `@gov-ui/cli`, built-in stdio MCP Server (8 công cụ), 8 kỹ năng AI (`skills/gov-*`) kèm script kiểm toán WCAG/NĐ30/Tiếng Việt và kiểm chứng 100% live showcase (`scripts/verify-showcase-coverage.mjs`).

---

## Cài đặt nhanh (Quick Start)

### 1. Gói npm độc lập
```bash
npm install gov-ui
```

```tsx
import { GovProvider, OfficialBanner, OfficialDocumentViewer } from "gov-ui";
import "gov-ui/styles.css";

export function App() {
  return (
    <GovProvider defaultTheme="gov-portal" defaultMode="light" defaultScale="md">
      <OfficialBanner />
      <OfficialDocumentViewer />
    </GovProvider>
  );
}
```

### 2. CLI, shadcn Registry & stdio MCP Server
```bash
npx @gov-ui/cli init
npx @gov-ui/cli add gov-provider official-banner official-document-viewer
npx @gov-ui/cli skill add all
npx @gov-ui/cli mcp
```

---

## Phát triển & Kiểm chứng (Development)

```bash
npm install
npm run typecheck
npm test
npm run build
npm run build:registry
npm run dev
```

License: [MIT](./LICENSE)
