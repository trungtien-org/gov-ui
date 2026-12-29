# Gov UI (`@trungtien-org/gov-ui` v2.1.0)

**Hệ thống Giao diện Chuẩn mực cho Trường Đại học, Viện Nghiên cứu, Cổng Dịch vụ công và Cơ quan Công lập**  
*Authoritative, WCAG 2.2 AA/AAA React 19 + Tailwind CSS v4 Component Library for Public Institutions & Higher Education*

> **Lưu ý minh họa:** Toàn bộ dữ liệu, tên miền (`*.example.vn`), cơ quan (`Trường Đại học Minh họa (MHU)`, `Sở Hành chính Mẫu`), chứng thực số (`Demo-CA`) và tổng đài (`1800 0000`) trong trang xem trước chỉ phục vụ minh họa giao diện mã nguồn mở — không đại diện cho cơ quan nhà nước hay trường đại học thực tế.

- **Live Interactive Showcase (100% Coverage):** [https://trungtien-org.github.io/gov-ui/](https://trungtien-org.github.io/gov-ui/)
- **shadcn Registry Index:** `https://trungtien-org.github.io/gov-ui/r/registry.json`
- **AI / LLMs Guide:** `https://trungtien-org.github.io/gov-ui/llms.txt`
- **Nghiên cứu & Tuyên ngôn Thiết kế:** [docs/research-and-manifesto.md](./docs/research-and-manifesto.md)
- **Nhật ký phát hành:** [CHANGELOG.md](./CHANGELOG.md)

---

## Cài đặt nhanh (Quick Start)

### 1. Cài trực tiếp qua shadcn Registry (Khuyên dùng — chạy ngay)

```bash
npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json
npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/official-banner.json
npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/official-document-viewer.json
```

```tsx
import "@/styles/gov-ui/index.css";
import { GovProvider } from "@/components/ui/gov/gov-provider";
import { OfficialBanner } from "@/components/ui/gov/official-banner";
import { OfficialDocumentViewer } from "@/components/ui/gov/official-document-viewer";

export function App() {
  return (
    <GovProvider defaultTheme="gov-portal" defaultMode="light" defaultScale="md">
      <OfficialBanner />
      <OfficialDocumentViewer />
    </GovProvider>
  );
}
```

### 2. CLI tự đóng gói (`@trungtien-org/gov-ui-cli`) & stdio MCP Server

Các gói monorepo mang phạm vi chuẩn `@trungtien-org/gov-ui` và `@trungtien-org/gov-ui-cli` (v2.1.0), đóng gói đầy đủ `registry` + `skills` trong `packages/cli/dist/assets/` để chạy độc lập từ mọi thư mục:

```bash
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add gov-provider official-banner official-document-viewer
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill add all
node packages/cli/dist/index.js mcp
```

---

## Điểm nổi bật (Highlights)

- **100% Nghiêm túc, Dễ đọc, Chuẩn Tiếng Việt:** Tuyệt đối không dùng font kỳ dị hay hiệu ứng trò chơi. Sử dụng hệ font phổ thông sắc nét (`Be Vietnam Pro` / `Inter` / `Source Serif 4` / `IBM Plex Mono`) tối ưu dấu xếp tầng tiếng Việt, `tabular-nums`, cỡ chữ công dân (`A- / A / A+`) và `@media print` khổ giấy A4.
- **5 Biến thể Thể chế KHÁC BIỆT CẤU TRÚC × Sáng/Tối:**
  1. `gov-portal` — Cổng Dịch vụ công (giấy trắng ấm OKLCH, viền mảnh trung tính, 1 màu nhấn đỏ son).
  2. `university` — Cổng Đại học / Học thuật (nền lam lạnh tinh khiết, bo góc 12px thoáng đãng, điểm nhấn xanh học thuật).
  3. `admin-ops` — Quản trị Nội bộ / Văn thư QLVB (mật độ cao 8h/ngày, viền `1px` sắc nét, bo `4px`, 0 bóng thừa).
  4. `civic-aaa` — Tiếp cận Tối đa chuẩn GOV.UK WCAG AAA (tương phản 19.6:1, bo `0–2px`, viền đen `2px`, vòng focus vàng `#FFDD00` + gạch chân đen `3px`, nút chính xanh lá `#00703C`).
  5. `decree-doc` — Văn bản Pháp quy Nghị định 30/2020/NĐ-CP (tờ giấy A4 trên bàn đá vôi ấm, `Source Serif 4`, đường kẻ mảnh & khung dấu CA tiết chế).
- **106 Registry Items + 68 Biểu tượng Hành chính & Học thuật (`@trungtien-org/gov-ui/icons`):**
  - 3 nền tảng (`gov-styles`, `gov-provider`, `gov-icons`)
  - 56 Base UI Primitives trên `@base-ui/react` (gồm cả `ErrorSummary` chuẩn GOV.UK)
  - 17 Khối chuyên ngành Công lập & Đại học (`OfficialBanner`, `PublicServiceWizard`, `DossierStatusTracker`, `DossierTimeline`, `OfficialDocumentViewer`, `DigitalSignatureBadge`, `AcademicScheduleGrid`, `StudentTranscriptTable`, `OfficialNoticeBoard`, `CitizenFeedbackCard`, `FeeScheduleTable`, `VneidSsoAuthCard`, `GovMetricGrid`, `DepartmentDirectory`, `GovThemeBar`, `CheckAnswers`, `GovIdentifier`)
  - 24 Khối Dữ liệu, AI & Điều hành (`DataTable`, `DataFlow`, `KanbanBoard`, `UptimeHeatmap`, `GovChart`, `AiAgentCard`, `AuditLogTerminal`, `AudioNoticePlayer`, ...)
  - 3 Xưởng Tương tác (`DecreeComposerStudio`, `ServiceWorkflowStudio`, `WcagAuditStudio`)
  - 3 Mẫu Ứng dụng Hoàn chỉnh (`PublicServicePortalTemplate`, `UniversityPortalTemplate`, `DocumentManagementTemplate`)
- **AI-Native:** CLI `@trungtien-org/gov-ui-cli`, built-in stdio MCP Server (8 công cụ), 8 kỹ năng AI (`skills/gov-*`) kèm script kiểm toán WCAG/NĐ30/Tiếng Việt và kiểm chứng 100% live showcase (`scripts/verify-showcase-coverage.mjs`) + guard chặn dữ liệu cơ quan thật (`scripts/check-no-real-entities.mjs`).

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
