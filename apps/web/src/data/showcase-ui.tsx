import * as React from "react";
import {
  Accordion,
  ActionButton,
  Alert,
  AlertDialog,
  AnimatedNumber,
  AnnouncementBar,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  Calendar,
  Callout,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  Checkbox,
  CodeBlock,
  Collapsible,
  Combobox,
  CommandMenu,
  ContextMenu,
  CopyField,
  Countdown,
  DatePicker,
  DescriptionList,
  Dialog,
  Drawer,
  DropdownMenu,
  EmptyState,
  ErrorSummary,
  FileAttachment,
  FileDropzone,
  FilterChipBar,
  FormField,
  GovBuildingIcon,
  GovEmblemIcon,
  GovProvider,
  HoldButton,
  HoverCard,
  IconButton,
  InlineEdit,
  Input,
  InputGroup,
  Kbd,
  Label,
  NumberStepper,
  OfficialSealIcon,
  OtpInput,
  Pagination,
  Popover,
  Progress,
  ProgressMeter,
  RadioGroup,
  Resizable,
  ScrollArea,
  SecretField,
  SegmentedControl,
  Select,
  Separator,
  ServiceRating,
  Sheet,
  Skeleton,
  Slider,
  Sparkline,
  Spinner,
  SplitPane,
  StatusDot,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TagInput,
  Textarea,
  Toast,
  ToggleGroup,
  Tooltip,
  UniversityIcon,
} from "@trungtien-org/gov-ui";
import type { ShowcaseEntry } from "./types";

function downloadSampleFile(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function AlertDialogDemo() {
  const [revoked, setRevoked] = React.useState(false);
  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] px-3 py-2">
        <span className="font-mono font-semibold text-[var(--gov-text)]">428/QĐ-MHU</span>
        <Badge size="sm" variant={revoked ? "danger" : "success"}>
          {revoked ? "Đã thu hồi" : "Đang hiệu lực"}
        </Badge>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {revoked ? (
          <Button variant="outline" size="sm" onClick={() => setRevoked(false)}>
            Khôi phục hiệu lực mẫu
          </Button>
        ) : (
          <AlertDialog
            trigger={<Button variant="danger" size="sm">Thu hồi văn bản mẫu</Button>}
            title="Xác nhận thu hồi văn bản 428/QĐ-MHU?"
            description="Trạng thái văn bản mẫu sẽ chuyển từ Đang hiệu lực sang Đã thu hồi (cục bộ)."
            confirmLabel="Xác nhận thu hồi"
            onConfirm={() => setRevoked(true)}
          />
        )}
      </div>
    </div>
  );
}

function AnnouncementBarDemo() {
  const [showGuide, setShowGuide] = React.useState(false);
  const [resetKey, setResetKey] = React.useState(0);
  return (
    <div className="space-y-2">
      <AnnouncementBar
        key={resetKey}
        tag="THÔNG BÁO"
        message="Đã tích hợp Định danh điện tử (SSO Mẫu) cho 100% thủ tục hành chính mức độ 4 (Minh họa UI)."
        actionLabel={showGuide ? "Ẩn hướng dẫn" : "Xem hướng dẫn"}
        onAction={() => setShowGuide((v) => !v)}
        dismissible
      />
      <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--gov-muted)] px-1">
        {showGuide && (
          <p role="status">
            Hướng dẫn mẫu: Đăng nhập tài khoản SSO giả định tại mục VneidSsoAuthCard, không nhập thông tin thật.
          </p>
        )}
        <button
          type="button"
          className="text-[var(--gov-link)] underline underline-offset-4 cursor-pointer"
          onClick={() => setResetKey((k) => k + 1)}
        >
          Hiện lại thông báo
        </button>
      </div>
    </div>
  );
}

function BreadcrumbDemo() {
  const levels = ["Cổng DVC", "Giáo dục & Đào tạo", "Cấp bản sao văn bằng"];
  const [depth, setDepth] = React.useState(3);
  return (
    <div className="space-y-2">
      <Breadcrumb
        items={levels.slice(0, depth).map((label, idx) =>
          idx < depth - 1 ? { label, onClick: () => setDepth(idx + 1) } : { label },
        )}
      />
      <div className="flex items-center gap-3 text-xs text-[var(--gov-muted)]">
        <span role="status">Đang ở cấp {depth}: {levels[depth - 1]}</span>
        {depth < levels.length && (
          <button
            type="button"
            className="text-[var(--gov-link)] underline underline-offset-4 cursor-pointer"
            onClick={() => setDepth(levels.length)}
          >
            Trở lại cấp chi tiết
          </button>
        )}
      </div>
    </div>
  );
}

function ButtonCatalogDemo() {
  const [status, setStatus] = React.useState<"draft" | "submitted" | "cancelled">("draft");
  const [draftRev, setDraftRev] = React.useState(1);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] px-3 py-2 text-xs">
        <span className="font-mono font-semibold text-[var(--gov-text)] gov-tabular">
          HS-042 · Bản nháp #{draftRev}
        </span>
        <Badge
          size="sm"
          variant={status === "submitted" ? "success" : status === "cancelled" ? "danger" : "default"}
        >
          {status === "submitted" ? "Đã nộp mẫu" : status === "cancelled" ? "Đã hủy" : "Đang soạn nháp"}
        </Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="primary"
          size="sm"
          disabled={status === "submitted"}
          onClick={() => setStatus("submitted")}
        >
          Nộp hồ sơ
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setStatus("draft");
            setDraftRev((r) => r + 1);
          }}
        >
          Lưu nháp
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            downloadSampleFile(
              "bieu-mau-HS-042.txt",
              "TO KHAI DE NGHI CAP BAN SAO VAN BANG (MAU)\nMa ho so mau: HS-042\nDon vi mau: Truong DH Minh hoa MHU\n",
            )
          }
        >
          Tải biểu mẫu
        </Button>
        <Button variant="danger" size="sm" onClick={() => setStatus("cancelled")}>
          Hủy bỏ
        </Button>
      </div>
    </div>
  );
}

function CommandMenuDemo() {
  const [activeId, setActiveId] = React.useState<"1" | "2" | "3" | null>(null);
  return (
    <div className="space-y-2.5">
      <CommandMenu
        items={[
          { id: "1", group: "Dịch vụ công", label: "Cấp bản sao bằng tốt nghiệp", shortcut: "DVC4", onSelect: () => setActiveId("1") },
          { id: "2", group: "Đào tạo", label: "Xem bảng điểm tích lũy GPA", shortcut: "SV", onSelect: () => setActiveId("2") },
          { id: "3", group: "Văn bản", label: "Soạn Quyết định Nghị định 30", shortcut: "NĐ30", onSelect: () => setActiveId("3") },
        ]}
      />
      {activeId === "1" && (
        <dl className="grid grid-cols-2 gap-2 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-3 text-xs">
          <div><dt className="text-[var(--gov-muted)]">Thủ tục</dt><dd className="font-semibold">Cấp bản sao văn bằng (HS-042)</dd></div>
          <div><dt className="text-[var(--gov-muted)]">Thời hạn / Lệ phí</dt><dd className="font-mono gov-tabular">02 ngày · 20.000 đ</dd></div>
        </dl>
      )}
      {activeId === "2" && (
        <dl className="grid grid-cols-2 gap-2 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-3 text-xs">
          <div><dt className="text-[var(--gov-muted)]">Tín chỉ tích lũy (MHU-2026-001)</dt><dd className="font-mono font-semibold gov-tabular">109 / 130 TC</dd></div>
          <div><dt className="text-[var(--gov-muted)]">GPA hệ 4.0</dt><dd className="font-mono font-semibold gov-tabular">3.74 · Giỏi</dd></div>
        </dl>
      )}
      {activeId === "3" && (
        <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-3 text-xs space-y-1">
          <div className="font-mono font-semibold">428/QĐ-MHU · Nghị định 30/2020/NĐ-CP</div>
          <div className="text-[var(--gov-muted)]">Cơ quan mẫu: Trường ĐH Minh họa (MHU) · Ký số: Demo-CA</div>
        </div>
      )}
    </div>
  );
}

function CountdownDemo() {
  const [running, setRunning] = React.useState(false);
  const [seed, setSeed] = React.useState(0);
  return (
    <div className="space-y-2.5">
      <Countdown key={seed} seconds={5420} label="Hạn xử lý hồ sơ H29.26-004821" running={running} />
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant={running ? "secondary" : "primary"} onClick={() => setRunning((r) => !r)}>
          {running ? "Tạm dừng" : "Chạy đếm ngược"}
        </Button>
        <Button size="sm" variant="outline" onClick={() => { setRunning(false); setSeed((s) => s + 1); }}>
          Đặt lại
        </Button>
      </div>
    </div>
  );
}

function DropdownMenuDemo() {
  const [priority, setPriority] = React.useState(false);
  const [withdrawn, setWithdrawn] = React.useState(false);
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] px-3 py-2 text-xs">
        <span className="font-mono font-semibold text-[var(--gov-text)]">H29.26-004821</span>
        <div className="flex items-center gap-1.5">
          {priority && <Badge size="sm" variant="warning">Ưu tiên</Badge>}
          <Badge size="sm" variant={withdrawn ? "danger" : "info"}>
            {withdrawn ? "Đã rút" : "Đang thụ lý"}
          </Badge>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <DropdownMenu
          trigger={<Button variant="outline" size="sm">Thao tác hồ sơ ▾</Button>}
          items={[
            {
              id: "download",
              label: "Tải phiếu hẹn (.txt)",
              onSelect: () =>
                downloadSampleFile(
                  "phieu-hen-H29-26-004821.txt",
                  "PHIEU HEN MAU\nMa ho so: H29.26-004821\nQuay mau 02 · 12/05/2027\n",
                ),
            },
            {
              id: "priority",
              label: priority ? "Bỏ đánh dấu ưu tiên" : "Đánh dấu ưu tiên",
              onSelect: () => setPriority((p) => !p),
            },
            {
              id: "cancel",
              label: "Rút hồ sơ",
              danger: true,
              onSelect: () => setWithdrawn(true),
            },
          ]}
        />
        {withdrawn && (
          <Button size="sm" variant="ghost" onClick={() => setWithdrawn(false)}>
            Khôi phục hồ sơ
          </Button>
        )}
      </div>
    </div>
  );
}

function HoldButtonDemo() {
  const [cancelled, setCancelled] = React.useState(false);
  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] px-3 py-2">
        <span className="font-mono font-semibold text-[var(--gov-text)]">HS-042</span>
        <Badge size="sm" variant={cancelled ? "danger" : "info"}>
          {cancelled ? "Đã hủy mẫu" : "Đang tiếp nhận"}
        </Badge>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {cancelled ? (
          <Button size="sm" variant="outline" onClick={() => setCancelled(false)}>
            Đặt lại hồ sơ mẫu
          </Button>
        ) : (
          <HoldButton onConfirm={() => setCancelled(true)}>Giữ 1,2 giây để hủy hồ sơ</HoldButton>
        )}
      </div>
    </div>
  );
}

function IconButtonDemo() {
  const [active, setActive] = React.useState<"agency" | "university">("university");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex gap-2">
        <IconButton
          aria-label="Cơ quan nhà nước"
          aria-pressed={active === "agency"}
          variant={active === "agency" ? "primary" : "outline"}
          onClick={() => setActive("agency")}
        >
          <GovBuildingIcon size={18} />
        </IconButton>
        <IconButton
          aria-label="Trường đại học"
          aria-pressed={active === "university"}
          variant={active === "university" ? "primary" : "outline"}
          onClick={() => setActive("university")}
        >
          <UniversityIcon size={18} />
        </IconButton>
      </div>
      <span role="status" className="text-xs text-[var(--gov-muted)]">
        Chế độ chọn: <strong className="text-[var(--gov-text)]">{active === "agency" ? "Cơ quan nhà nước" : "Trường đại học"}</strong>
      </span>
    </div>
  );
}

function OtpInputDemo() {
  const [code, setCode] = React.useState("482910");
  return (
    <div className="space-y-2.5">
      <OtpInput length={6} value={code} onChange={setCode} />
      <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--gov-muted)]">
        <span role="status" className="gov-tabular">
          {code.length === 6 ? `Mã OTP mẫu đủ 6 số: ${code}` : `Đã nhập ${code.length}/6 chữ số`}
        </span>
        <button
          type="button"
          className="text-[var(--gov-link)] underline underline-offset-4 cursor-pointer"
          onClick={() => setCode("")}
        >
          Xóa
        </button>
        <button
          type="button"
          className="text-[var(--gov-link)] underline underline-offset-4 cursor-pointer"
          onClick={() => setCode("482910")}
        >
          Đặt lại mẫu
        </button>
      </div>
    </div>
  );
}

function ToastDemo() {
  const [visible, setVisible] = React.useState(true);
  const [variant, setVariant] = React.useState<"success" | "warning">("success");
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => { setVariant("success"); setVisible(true); }}>
          Hiện thông báo thành công
        </Button>
        <Button size="sm" variant="outline" onClick={() => { setVariant("warning"); setVisible(true); }}>
          Hiện cảnh báo bổ sung
        </Button>
      </div>
      {visible && (
        <Toast
          variant={variant}
          title={variant === "success" ? "Đã tiếp nhận hồ sơ H29.26-004821" : "Cần bổ sung giấy tờ hồ sơ H29.26-004905"}
          description={
            variant === "success"
              ? "Phiếu hẹn điện tử mẫu đã tạo cục bộ."
              : "Bổ sung bản scan thuyết minh trước 17:00 ngày 05/01/2027 (dữ liệu mẫu)."
          }
          onDismiss={() => setVisible(false)}
        />
      )}
    </div>
  );
}

function EmptyStateDemo() {
  const [created, setCreated] = React.useState(false);
  const [showGuide, setShowGuide] = React.useState(false);
  if (created) {
    return (
      <div className="space-y-2 text-xs">
        <div role="status" className="font-semibold text-[var(--gov-text)]">
          Đã tạo hồ sơ mẫu HS-2026-000199 (chỉ lưu cục bộ trong phiên).
        </div>
        <Button size="sm" variant="outline" onClick={() => setCreated(false)}>
          Xóa để xem lại trạng thái trống
        </Button>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      <EmptyState
        compact
        title="Chưa có hồ sơ nào trong học kỳ này"
        description="Khi sinh viên MHU-2026-001 gửi đề nghị xác nhận hoặc bản sao bảng điểm, hồ sơ sẽ hiển thị ngay tại đây."
        action={<Button size="sm" onClick={() => setCreated(true)}>Tạo hồ sơ mẫu</Button>}
        secondaryAction={<Button size="sm" variant="outline" onClick={() => setShowGuide((g) => !g)}>{showGuide ? "Ẩn hướng dẫn" : "Xem hướng dẫn"}</Button>}
      />
      {showGuide && (
        <p role="status" className="text-xs text-[var(--gov-muted)]">
          Nhấn “Tạo hồ sơ mẫu” để xem cách danh sách chuyển từ trạng thái trống sang có bản ghi cục bộ.
        </p>
      )}
    </div>
  );
}

function PaginationDemo() {
  const [page, setPage] = React.useState(2);
  return <Pagination page={page} totalPages={5} onPageChange={setPage} />;
}

function SampleError({ vi }: { vi: boolean }) {
  const id = React.useId();
  const [value, setValue] = React.useState("");
  const valid = value.trim().toUpperCase() === "HS-042";
  return (
    <div className="space-y-3 text-sm">
      <ErrorSummary title={vi ? "Kiểm tra mã hồ sơ" : "Check the case number"}
        errors={valid ? [] : [{ id, message: vi ? "Nhập mã mẫu HS-042" : "Enter sample code HS-042" }]} />
      <label className="block" htmlFor={id}>{vi ? "Mã hồ sơ mẫu" : "Sample case number"}</label>
      <Input id={id} value={value} aria-invalid={!valid} onChange={event => setValue(event.target.value)} />
      <span role="status">{valid && (vi ? "Mã hợp lệ" : "Valid code")}</span>
    </div>
  );
}

export const SHOWCASE_UI_ITEMS: ShowcaseEntry[] = [
  /* Foundation (3) */
  {
    slug: "gov-styles",
    titleVi: "Gov Styles & 5 Biến thể CSS",
    titleEn: "Gov Styles & 5 Institutional CSS Themes",
    groupVi: "Nền tảng",
    groupEn: "Foundation",
    descriptionVi: "Token --gov-*, cỡ chữ công dân A-/A/A+, tương phản cao và quy tắc in A4 Nghị định 30.",
    descriptionEn: "Core --gov-* tokens, citizen font scaling (A-/A/A+), high contrast, and Decree 30 A4 print rules.",
    kind: "ui",
    code: `import "@trungtien-org/gov-ui/styles.css";\n// <html data-gov-theme="gov-portal" data-gov-mode="light" data-gov-scale="md">`,
    render: () => (
      <div className="flex flex-wrap gap-2 text-xs font-mono">
        <Badge variant="primary">gov-portal</Badge>
        <Badge variant="info">university</Badge>
        <Badge variant="default">admin-ops</Badge>
        <Badge variant="success">civic-aaa</Badge>
        <Badge variant="outline">decree-doc</Badge>
      </div>
    ),
  },
  {
    slug: "gov-provider",
    titleVi: "GovProvider (Bối cảnh Thể chế & Trợ năng)",
    titleEn: "GovProvider (Institutional & Accessibility Context)",
    groupVi: "Nền tảng",
    groupEn: "Foundation",
    descriptionVi: "Quản lý theme, sáng/tối, cỡ chữ A-/A/A+, tương phản cao và hỗ trợ bọc cục bộ target='self'.",
    descriptionEn: "Manages theme, mode, scale, highContrast, reducedMotion, and scoped target='self' previews.",
    kind: "ui",
    code: `<GovProvider defaultTheme="university" defaultMode="light" defaultScale="md">\n  <App />\n</GovProvider>`,
    render: () => (
      <GovProvider target="self" theme="university" mode="light" className="p-3 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)]">
        <div className="text-xs font-semibold">Vùng bọc cục bộ target=&quot;self&quot; (university)</div>
        <div className="text-xs text-[var(--gov-muted)] mt-1">Độc lập với biến thể của trang chính.</div>
      </GovProvider>
    ),
  },
  {
    slug: "gov-icons",
    titleVi: "68 Biểu tượng Hành chính & Học thuật",
    titleEn: "68 Civic & Academic SVG Icons",
    groupVi: "Nền tảng",
    groupEn: "Foundation",
    descriptionVi: "Bộ 68 icon SVG nét mảnh đồng nhất: Quốc huy, Con dấu, Văn bằng, Định danh SSO, Chữ ký số, In A4.",
    descriptionEn: "68 crisp optically balanced civic, legal Decree 30, and university SVG icons.",
    kind: "ui",
    code: `import { GovEmblemIcon, OfficialSealIcon, UniversityIcon } from "@trungtien-org/gov-ui/icons";`,
    render: () => (
      <div className="flex items-center gap-4 text-[var(--gov-primary)]">
        <GovEmblemIcon size={24} />
        <GovBuildingIcon size={24} />
        <UniversityIcon size={24} />
        <OfficialSealIcon size={24} />
      </div>
    ),
  },

  /* Base UI Primitives (56) */
  {
    slug: "accordion",
    titleVi: "Accordion (Hỏi đáp TTHC)",
    titleEn: "Accordion",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Danh sách đóng mở câu hỏi thường gặp về thủ tục hành chính và quy chế đào tạo.",
    descriptionEn: "Accessible collapsible FAQ and guidance accordion built on @base-ui/react.",
    kind: "ui",
    code: `<Accordion items={[{ value: "q1", title: "Thời hạn giải quyết?", content: "02 ngày làm việc." }]} />`,
    render: () => (
      <Accordion
        defaultValue={["q1"]}
        items={[
          { value: "q1", title: "Bản điện tử ký số có giá trị như bản giấy không?", content: "Có. Theo Nghị định 30/2020/NĐ-CP, văn bản điện tử có chữ ký số hợp lệ có giá trị pháp lý tương đương bản gốc." },
          { value: "q2", title: "Cần mức định danh SSO nào (Minh họa)?", content: "Công dân sử dụng tài khoản Định danh điện tử (SSO Mẫu) mức 2." },
        ]}
      />
    ),
  },
  {
    slug: "action-button",
    titleVi: "Action Button (Nút Xử lý Bất đồng bộ)",
    titleEn: "Action Button",
    groupVi: "Hành động",
    groupEn: "Actions",
    descriptionVi: "Nút thực thi có trạng thái đang xử lý và xác nhận hoàn tất cho thao tác nộp/ký hồ sơ.",
    descriptionEn: "Async button with pending and completed confirmation feedback.",
    kind: "ui",
    code: `<ActionButton onAction={async () => submitDossier()}>Ký số & Ban hành</ActionButton>`,
    render: () => (
      <ActionButton
        onAction={() => new Promise((r) => setTimeout(r, 600))}
        pendingLabel="Đang xác thực CA..."
        successLabel="Đã ký số thành công"
      >
        Ký số & Ban hành
      </ActionButton>
    ),
  },
  {
    slug: "alert",
    titleVi: "Alert (Cảnh báo & Lưu ý)",
    titleEn: "Alert",
    groupVi: "Phản hồi",
    groupEn: "Feedback",
    descriptionVi: "Hộp thông báo trạng thái chuẩn mực có vạch nhấn trái và vai trò ARIA.",
    descriptionEn: "Semantic callout alert with left accent bar and ARIA roles.",
    kind: "ui",
    code: `<Alert variant="warning" title="Hạn chót đăng ký học phần">Cổng đóng lúc 17:00 ngày 31/12/2026.</Alert>`,
    render: () => (
      <Alert variant="warning" title="Lưu ý về thời hạn nộp hồ sơ">
        Bộ phận Một cửa tiếp nhận trực tuyến 24/7; hồ sơ sau 17:00 được thụ lý vào sáng ngày làm việc kế tiếp.
      </Alert>
    ),
  },
  {
    slug: "alert-dialog",
    titleVi: "Alert Dialog (Hộp thoại Xác nhận)",
    titleEn: "Alert Dialog",
    groupVi: "Lớp phủ",
    groupEn: "Overlays",
    descriptionVi: "Hộp thoại xác nhận hành động quan trọng như rút hồ sơ hoặc thu hồi văn bản.",
    descriptionEn: "Modal confirmation dialog for critical public-sector actions.",
    kind: "ui",
    code: `<AlertDialog trigger={<Button variant="danger">Thu hồi văn bản</Button>} title="Xác nhận thu hồi" description="..." />`,
    render: () => <AlertDialogDemo />,
  },
  {
    slug: "animated-number",
    titleVi: "Animated Number (Số liệu Minh bạch)",
    titleEn: "Animated Number",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Hiển thị chỉ số KPI tabular-nums tôn trọng tùy chọn giảm chuyển động.",
    descriptionEn: "Tabular numeric counter respecting reduced-motion settings.",
    kind: "ui",
    code: `<AnimatedNumber value={99.4} decimals={1} suffix="%" />`,
    render: () => (
      <div className="flex items-baseline gap-6">
        <AnimatedNumber value={99.4} decimals={1} suffix="%" className="text-2xl text-[var(--gov-primary-soft-fg)]" />
        <AnimatedNumber value={14820} suffix=" hồ sơ" className="text-lg text-[var(--gov-text)]" />
      </div>
    ),
  },
  {
    slug: "announcement-bar",
    titleVi: "Announcement Bar (Dải Thông báo Đầu trang)",
    titleEn: "Announcement Bar",
    groupVi: "Phản hồi",
    groupEn: "Feedback",
    descriptionVi: "Dải thông báo khẩn cấp hoặc lịch mở cổng tuyển sinh có thể đóng gọn.",
    descriptionEn: "Dismissible institutional announcement banner.",
    kind: "ui",
    code: `<AnnouncementBar tag="KHẨN" message="Mở cổng đăng ký học phần HKII 2026–2027." />`,
    render: () => <AnnouncementBarDemo />,
  },
  {
    slug: "avatar",
    titleVi: "Avatar (Ảnh đại diện Cán bộ / SV)",
    titleEn: "Avatar",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Ảnh đại diện có cơ chế dự phòng chữ viết tắt tiếng Việt sắc nét.",
    descriptionEn: "Accessible user avatar with Vietnamese initials fallback.",
    kind: "ui",
    code: `<Avatar name="Nguyễn Hoàng Long" size="md" />`,
    render: () => (
      <div className="flex items-center gap-3">
        <Avatar name="Nguyễn Hoàng Long" size="sm" />
        <Avatar name="Trần Thị Lan Anh" size="md" />
        <Avatar name="Lê Minh Quang" size="lg" />
      </div>
    ),
  },
  {
    slug: "badge",
    titleVi: "Badge (Nhãn Trạng thái & Độ khẩn)",
    titleEn: "Badge",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Nhãn trạng thái độ tương phản cao cho HỎA TỐC, KHẨN, Đã ký số, Xuất sắc.",
    descriptionEn: "High-contrast institutional status and urgency badge.",
    kind: "ui",
    code: `<Badge variant="danger">HỎA TỐC</Badge>`,
    render: () => (
      <div className="flex flex-wrap gap-2">
        <Badge variant="danger">HỎA TỐC</Badge>
        <Badge variant="warning">KHẨN</Badge>
        <Badge variant="success">Đã ký số CA</Badge>
        <Badge variant="info">Mức độ 4</Badge>
        <Badge variant="primary">Chính thức</Badge>
      </div>
    ),
  },
  {
    slug: "breadcrumb",
    titleVi: "Breadcrumb (Đường dẫn Điều hướng)",
    titleEn: "Breadcrumb",
    groupVi: "Điều hướng",
    groupEn: "Navigation",
    descriptionVi: "Thanh phân cấp vị trí trang chuẩn GOV.UK & DSFR giúp công dân không bị lạc.",
    descriptionEn: "Accessible hierarchical breadcrumb trail.",
    kind: "ui",
    code: `<Breadcrumb items={[{ label: "Trang chủ", href: "#" }, { label: "Thủ tục hành chính" }]} />`,
    render: () => <BreadcrumbDemo />,
  },
  {
    slug: "button",
    titleVi: "Button · Nút hành động",
    titleEn: "Button",
    groupVi: "Hành động",
    groupEn: "Actions",
    descriptionVi: "Dùng để gửi biểu mẫu, lưu bản nháp hoặc xác nhận một thao tác.",
    descriptionEn: "Submit a form, save a draft or confirm an action.",
    kind: "ui",
    code: `<Button variant="primary">Nộp hồ sơ trực tuyến</Button>`,
    render: () => <ButtonCatalogDemo />,
  },
  {
    slug: "calendar",
    titleVi: "Calendar (Lịch Tiếng Việt)",
    titleEn: "Calendar",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Bộ chọn ngày tháng tiếng Việt (T2–CN) cho đặt lịch hẹn Một cửa & lịch thi.",
    descriptionEn: "Vietnamese monthly calendar selector.",
    kind: "ui",
    code: `<Calendar locale="vi" />`,
    render: () => <Calendar locale="vi" />,
  },
  {
    slug: "card",
    titleVi: "Card (Thẻ Thể chế Thích ứng)",
    titleEn: "Card",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Thẻ đổi hình hài cấu trúc theo 5 chế độ: dải đỏ trên, vạch navy trái, header xám, viền đen 2px, kẻ đôi NĐ30.",
    descriptionEn: "Structurally adaptive card transforming across all 5 institutional themes.",
    kind: "ui",
    code: `<Card><CardHeader shaded><CardTitle>Hồ sơ Một cửa</CardTitle></CardHeader><CardContent>...</CardContent></Card>`,
    render: () => (
      <Card>
        <CardHeader shaded>
          <CardTitle>Giấy biên nhận điện tử</CardTitle>
          <CardDescription>Mã số: H29.26-004821</CardDescription>
        </CardHeader>
        <CardContent className="text-xs text-[var(--gov-muted)]">
          Hồ sơ đã tiếp nhận đầy đủ và chuyển Phòng Đào tạo thẩm định theo quy trình ISO 9001.
        </CardContent>
        <CardFooter className="text-xs">
          <span>Hạn trả: 30/12/2026</span>
          <Badge size="sm" variant="success">Đúng hạn</Badge>
        </CardFooter>
      </Card>
    ),
  },
  {
    slug: "carousel",
    titleVi: "Carousel (Trình chiếu Hướng dẫn)",
    titleEn: "Carousel",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Trình chiếu từng bước bằng bàn phím cho bản tin tuyển sinh và hướng dẫn dịch vụ công.",
    descriptionEn: "Keyboard-accessible institutional slide deck.",
    kind: "ui",
    code: `<Carousel slides={[{ id: "1", title: "Bước 1", content: "..." }]} />`,
    render: () => (
      <Carousel
        slides={[
          { id: "s1", title: "Bước 1: Đăng nhập SSO Mẫu", subtitle: "Xác thực định danh minh họa", content: <p className="text-xs">Dùng mã QR trên ứng dụng Định danh điện tử (SSO Mẫu) để đăng nhập một lần vào Cổng DVC.</p> },
          { id: "s2", title: "Bước 2: Nhận kết quả ký số CA", subtitle: "Nghị định 30/2020/NĐ-CP", content: <p className="text-xs">Tải bản PDF có chữ ký số hợp lệ lưu vĩnh viễn trong Kho dữ liệu cá nhân.</p> },
        ]}
      />
    ),
  },
  {
    slug: "checkbox",
    titleVi: "Checkbox (Hộp kiểm Cam kết)",
    titleEn: "Checkbox",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Ô đánh dấu kích thước lớn dễ bấm cho cam kết kê khai trung thực.",
    descriptionEn: "Accessible large-target checkbox built on @base-ui/react.",
    kind: "ui",
    code: `<Checkbox defaultChecked label="Tôi cam đoan thông tin kê khai là chính xác" />`,
    render: () => (
      <Checkbox
        defaultChecked
        label="Tôi cam đoan nội dung kê khai là đúng sự thật"
        description="Chịu trách nhiệm trước pháp luật về hồ sơ đã nộp."
      />
    ),
  },
  {
    slug: "code-block",
    titleVi: "Code Block (Khối Mã nguồn & CLI)",
    titleEn: "Code Block",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Hiển thị lệnh CLI, JSON Nghị định 30 hoặc mã JSX kèm nút sao chép một chạm.",
    descriptionEn: "Monospace code block with one-click copy.",
    kind: "ui",
    code: `<CodeBlock language="bash" code="npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/official-document-viewer.json" />`,
    render: () => (
      <CodeBlock
        title="CLI"
        language="bash"
        code="npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/official-document-viewer.json"
      />
    ),
  },
  {
    slug: "collapsible",
    titleVi: "Collapsible (Chi tiết Mở rộng)",
    titleEn: "Collapsible",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Mẫu GOV.UK Details giúp giải thích căn cứ pháp lý mà không làm rối biểu mẫu.",
    descriptionEn: "GOV.UK Details disclosure pattern built on @base-ui/react.",
    kind: "ui",
    code: `<Collapsible triggerLabel="Căn cứ pháp lý áp dụng">Nghị định 30/2020/NĐ-CP...</Collapsible>`,
    render: () => (
      <Collapsible triggerLabel="Xem căn cứ pháp lý áp dụng cho thủ tục này">
        Thể thức văn bản tham chiếu Nghị định 30/2020/NĐ-CP về công tác văn thư và quy chế mẫu về quản lý văn bằng, chứng chỉ.
      </Collapsible>
    ),
  },
  {
    slug: "combobox",
    titleVi: "Combobox (Chọn Đơn vị / Ngành)",
    titleEn: "Combobox",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Ô chọn có tìm kiếm nhanh cho Tỉnh/Thành, Khoa/Viện và mã ngành tuyển sinh.",
    descriptionEn: "Searchable autocomplete selector for jurisdictions and academic majors.",
    kind: "ui",
    code: `<Combobox options={[{ value: "7480201", label: "Công nghệ thông tin", meta: "7480201" }]} />`,
    render: () => (
      <Combobox
        options={[
          { value: "7480201", label: "Công nghệ thông tin", meta: "7480201" },
          { value: "7480101", label: "Khoa học máy tính", meta: "7480101" },
          { value: "7340101", label: "Quản trị kinh doanh", meta: "7340101" },
        ]}
      />
    ),
  },
  {
    slug: "command-menu",
    titleVi: "Command Menu (Tra cứu Nhanh Ctrl+K)",
    titleEn: "Command Menu",
    groupVi: "Điều hướng",
    groupEn: "Navigation",
    descriptionVi: "Bảng tìm kiếm tức thì thủ tục hành chính, công văn và học phần bằng bàn phím.",
    descriptionEn: "Keyboard-first quick search palette.",
    kind: "ui",
    code: `<CommandMenu items={[{ id: "1", group: "Thủ tục", label: "Cấp bản sao văn bằng" }]} />`,
    render: () => <CommandMenuDemo />,
  },
  {
    slug: "context-menu",
    titleVi: "Context Menu (Menu Chuột phải)",
    titleEn: "Context Menu",
    groupVi: "Lớp phủ",
    groupEn: "Overlays",
    descriptionVi: "Menu thao tác nhanh trên dòng văn bản hoặc hồ sơ khi nhấn chuột phải.",
    descriptionEn: "Right-click action menu for dispatch rows.",
    kind: "ui",
    code: `<ContextMenu actions={[{ id: "sign", label: "Trình ký số CA" }]}>...</ContextMenu>`,
    render: () => (
      <ContextMenu
        actions={[
          { id: "view", label: "Xem thể thức Nghị định 30" },
          { id: "sign", label: "Trình ký số CA" },
          { id: "archive", label: "Chuyển lưu trữ văn thư" },
        ]}
      >
        <div className="rounded-[var(--gov-radius-sm)] border border-dashed border-[var(--gov-border-strong)] p-3 text-xs text-[var(--gov-muted)]">
          Nhấp chuột phải vào vùng này để mở Menu thao tác QLVB (428/QĐ-MHU).
        </div>
      </ContextMenu>
    ),
  },
  {
    slug: "countdown",
    titleVi: "Countdown (Đếm ngược Hạn SLA)",
    titleEn: "Countdown",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Đồng hồ đếm ngược thời hạn giải quyết hồ sơ hoặc hạn nộp bài thi trực tuyến.",
    descriptionEn: "Tabular SLA and deadline countdown timer.",
    kind: "ui",
    code: `<Countdown seconds={5420} label="Hạn giải quyết hồ sơ SLA" />`,
    render: () => <CountdownDemo />,
  },
  {
    slug: "date-picker",
    titleVi: "Date Picker (Chọn Ngày dd/mm/yyyy)",
    titleEn: "Date Picker",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Ô chọn ngày định dạng Việt Nam dd/mm/yyyy gắn kèm lịch tháng tương tác.",
    descriptionEn: "Vietnamese dd/mm/yyyy date picker with calendar popup.",
    kind: "ui",
    code: `<DatePicker label="Ngày ban hành văn bản" />`,
    render: () => <DatePicker label="Ngày hẹn trả kết quả" />,
  },
  {
    slug: "dialog",
    titleVi: "Dialog (Hộp thoại Chi tiết)",
    titleEn: "Dialog",
    groupVi: "Lớp phủ",
    groupEn: "Overlays",
    descriptionVi: "Hộp thoại chuẩn @base-ui/react để xem chi tiết hồ sơ hoặc thông tin chứng thư số.",
    descriptionEn: "Accessible modal dialog built on @base-ui/react.",
    kind: "ui",
    code: `<Dialog trigger={<Button>Xem chứng thư số</Button>} title="Chứng thư số CA">...</Dialog>`,
    render: () => (
      <Dialog
        trigger={<Button variant="outline" size="sm">Mở chi tiết chứng thư số</Button>}
        title="Thông tin Chứng thư số Mẫu (Demo-CA)"
        description="Số hiệu: DEMO-CA-2026-0001 · Trạng thái: Minh họa UI"
      >
        <p className="text-sm text-[var(--gov-muted)] leading-relaxed">
          Chứng thư số mẫu cấp cho Trường Đại học Minh họa (MHU), hiệu lực đến 31/12/2028, dùng để minh họa bố cục hộp thoại xác thực chữ ký số.
        </p>
      </Dialog>
    ),
  },
  {
    slug: "drawer",
    titleVi: "Drawer (Ngăn kéo Trượt)",
    titleEn: "Drawer",
    groupVi: "Lớp phủ",
    groupEn: "Overlays",
    descriptionVi: "Ngăn kéo trượt đáy/cạnh cho bộ lọc thủ tục di động và xem nhanh tệp đính kèm.",
    descriptionEn: "Slide-over drawer for mobile filters and quick previews.",
    kind: "ui",
    code: `<Drawer trigger={<Button>Mở bộ lọc</Button>} title="Lọc thủ tục hành chính">...</Drawer>`,
    render: () => (
      <Drawer
        trigger={<Button variant="outline" size="sm">Mở ngăn kéo bộ lọc</Button>}
        title="Lọc Thủ tục Hành chính"
        description="Chọn lĩnh vực và mức độ cung cấp trực tuyến"
      >
        <p className="text-sm text-[var(--gov-muted)]">Hiển thị các thủ tục mức độ 4 toàn trình hỗ trợ Định danh điện tử (SSO Mẫu).</p>
      </Drawer>
    ),
  },
  {
    slug: "dropdown-menu",
    titleVi: "Dropdown Menu (Menu Thao tác)",
    titleEn: "Dropdown Menu",
    groupVi: "Lớp phủ",
    groupEn: "Overlays",
    descriptionVi: "Trình đơn thả xuống chuẩn @base-ui/react cho thanh công cụ văn thư.",
    descriptionEn: "Accessible dropdown menu built on @base-ui/react.",
    kind: "ui",
    code: `<DropdownMenu trigger={<Button>Thao tác ▾</Button>} items={[{ id: "1", label: "In A4" }]} />`,
    render: () => <DropdownMenuDemo />,
  },
  {
    slug: "error-summary",
    titleVi: "Error Summary (Hộp Tóm tắt Lỗi GOV.UK)",
    titleEn: "Error Summary (GOV.UK)",
    groupVi: "Phản hồi",
    groupEn: "Feedback",
    descriptionVi: "Tóm tắt lỗi ở đầu biểu mẫu, kèm liên kết đến từng trường cần sửa.",
    descriptionEn: "A form error summary with links to the fields that need attention.",
    kind: "ui",
    code: `<>\n  <ErrorSummary errors={[{ id: "case", message: "Nhập mã mẫu HS-042" }]} />\n  <Input id="case" aria-label="Mã hồ sơ mẫu" aria-invalid />\n</>`,
    render: locale => <SampleError vi={locale !== "en"} />,
  },
  {
    slug: "file-dropzone",
    titleVi: "File Dropzone (Nộp Tệp Hồ sơ)",
    titleEn: "File Dropzone",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Vùng kéo thả tài liệu PDF/DOCX/XML ký số kèm danh sách tệp đã tải lên.",
    descriptionEn: "Accessible file upload dropzone for dossier attachments.",
    kind: "ui",
    code: `<FileDropzone initialFiles={[{ name: "To-khai.pdf", sizeLabel: "320 KB" }]} />`,
    render: () => (
      <FileDropzone initialFiles={[{ name: "To-khai-cap-ban-sao-NĐ30.pdf", sizeLabel: "342 KB" }]} />
    ),
  },
  {
    slug: "form-field",
    titleVi: "Form Field (Trường Kê khai Chuẩn GOV.UK)",
    titleEn: "Form Field",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Khung bọc nhãn, gợi ý, thông báo lỗi và thanh đỏ trái chuẩn tiếp cận.",
    descriptionEn: "Form field wrapper with label, hint, error message, and left error bar.",
    kind: "ui",
    code: `<FormField label="Mã sinh viên" hint="Gồm 8 chữ số" required><Input /></FormField>`,
    render: () => (
      <FormField
        htmlFor="demo-msv"
        label="Mã số sinh viên"
        hint="Nhập đúng 8 chữ số trên thẻ sinh viên (VD: 23020418)"
        required
      >
        <Input id="demo-msv" defaultValue="23020418" className="font-mono" />
      </FormField>
    ),
  },
  {
    slug: "hold-button",
    titleVi: "Hold Button (Giữ để Xác nhận)",
    titleEn: "Hold Button",
    groupVi: "Hành động",
    groupEn: "Actions",
    descriptionVi: "Nút nhấn giữ 1.2 giây ngăn thao tác nhầm khi hủy quyết định hoặc thu hồi chứng thư.",
    descriptionEn: "Press-and-hold confirmation button preventing accidental destructive actions.",
    kind: "ui",
    code: `<HoldButton onConfirm={() => revoke()}>Giữ để thu hồi chứng thư</HoldButton>`,
    render: () => <HoldButtonDemo />,
  },
  {
    slug: "hover-card",
    titleVi: "Hover Card (Giải thích Thuật ngữ)",
    titleEn: "Hover Card",
    groupVi: "Lớp phủ",
    groupEn: "Overlays",
    descriptionVi: "Thẻ giải thích ngắn khi di chuột hoặc focus bàn phím vào khái niệm pháp lý.",
    descriptionEn: "Glossary and department preview card on hover or focus.",
    kind: "ui",
    code: `<HoverCard trigger="DVC Mức độ 4" title="Dịch vụ công toàn trình">...</HoverCard>`,
    render: () => (
      <div className="text-sm">
        Thủ tục này cung cấp trực tuyến{" "}
        <HoverCard trigger="DVC Mức độ 4" title="Dịch vụ công Trực tuyến Toàn trình">
          Toàn bộ quy trình nộp hồ sơ, thanh toán lệ phí và nhận kết quả ký số thực hiện 100% trên môi trường mạng.
        </HoverCard>
        .
      </div>
    ),
  },
  {
    slug: "icon-button",
    titleVi: "Icon Button (Nút Biểu tượng)",
    titleEn: "Icon Button",
    groupVi: "Hành động",
    groupEn: "Actions",
    descriptionVi: "Nút biểu tượng vuông bắt buộc có aria-label cho thanh công cụ.",
    descriptionEn: "Accessible square icon button requiring aria-label.",
    kind: "ui",
    code: `<IconButton aria-label="Cơ quan"><GovBuildingIcon size={18} /></IconButton>`,
    render: () => <IconButtonDemo />,
  },
  {
    slug: "input",
    titleVi: "Input (Ô Nhập liệu)",
    titleEn: "Input",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Ô nhập liệu đường viền rõ ràng, tương thích hoàn hảo bộ gõ tiếng Việt IME.",
    descriptionEn: "High-clarity text input with clear invalid states.",
    kind: "ui",
    code: `<Input placeholder="Nhập họ và tên có dấu..." />`,
    render: () => <Input defaultValue="Nguyễn Minh Quang" aria-label="Họ và tên" />,
  },
  {
    slug: "input-group",
    titleVi: "Input Group (Ô Nhập ghép Tiền tố/Hậu tố)",
    titleEn: "Input Group",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Ô nhập gắn đơn vị VNĐ, tên miền ví dụ (.example.vn) hoặc mã tiền tố hồ sơ.",
    descriptionEn: "Compound input with prefix and suffix addons.",
    kind: "ui",
    code: `<InputGroup prefixText="https://" suffixText=".example.vn"><Input defaultValue="dvc-mau" /></InputGroup>`,
    render: () => (
      <InputGroup prefixText="https://" suffixText=".example.vn">
        <Input defaultValue="dvc-mau" aria-label="Tên miền cổng mẫu" />
      </InputGroup>
    ),
  },
  {
    slug: "kbd",
    titleVi: "Kbd (Phím tắt Bàn phím)",
    titleEn: "Kbd",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Hiển thị tổ hợp phím cho chuyên viên QLVB và hướng dẫn điều hướng WCAG.",
    descriptionEn: "Keyboard shortcut indicator.",
    kind: "ui",
    code: `<Kbd>Tab</Kbd>`,
    render: () => (
      <div className="flex items-center gap-2 text-xs">
        <span>Điều hướng bàn phím:</span>
        <Kbd>Tab</Kbd>
        <Kbd>Shift</Kbd>+<Kbd>Tab</Kbd>
        <Kbd>Ctrl</Kbd>+<Kbd>P</Kbd>
      </div>
    ),
  },
  {
    slug: "label",
    titleVi: "Label (Nhãn Trường Bắt buộc)",
    titleEn: "Label",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Nhãn biểu mẫu hỗ trợ dấu sao đỏ bắt buộc chuẩn tiếp cận.",
    descriptionEn: "Form label with required asterisk.",
    kind: "ui",
    code: `<Label required>Số định danh cá nhân (CCCD)</Label>`,
    render: () => <Label required>Số định danh cá nhân (CCCD 12 chữ số)</Label>,
  },
  {
    slug: "otp-input",
    titleVi: "OTP Input (Mã Xác thực SSO Mẫu 6 số)",
    titleEn: "OTP Input",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Ô nhập 6 chữ số OTP hỗ trợ dán tự động và nhảy ô bằng bàn phím.",
    descriptionEn: "6-digit SMS/SSO OTP input with paste and keyboard navigation.",
    kind: "ui",
    code: `<OtpInput length={6} value="482910" />`,
    render: () => <OtpInputDemo />,
  },
  {
    slug: "pagination",
    titleVi: "Pagination (Phân trang Văn bản)",
    titleEn: "Pagination",
    groupVi: "Điều hướng",
    groupEn: "Navigation",
    descriptionVi: "Điều hướng phân trang rõ nét cho kho văn bản pháp quy và danh sách hồ sơ.",
    descriptionEn: "Accessible numeric pagination.",
    kind: "ui",
    code: `<Pagination page={2} totalPages={5} onPageChange={setPage} />`,
    render: () => <PaginationDemo />,
  },
  {
    slug: "popover",
    titleVi: "Popover (Hộp Thông tin Nổi)",
    titleEn: "Popover",
    groupVi: "Lớp phủ",
    groupEn: "Overlays",
    descriptionVi: "Bảng nổi chuẩn @base-ui/react hiển thị hướng dẫn tra cứu nhanh.",
    descriptionEn: "Floating accessible popover built on @base-ui/react.",
    kind: "ui",
    code: `<Popover trigger={<Button variant="outline">Hướng dẫn</Button>} title="Tra cứu mã">...</Popover>`,
    render: () => (
      <Popover
        trigger={<Button variant="outline" size="sm">Xem cấu trúc mã hồ sơ</Button>}
        title="Cấu trúc mã H29.26-004821"
      >
        H29 là mã đơn vị tiếp nhận, 26 là năm 2026 và 004821 là số thứ tự hồ sơ trong năm.
      </Popover>
    ),
  },
  {
    slug: "progress",
    titleVi: "Progress (Thanh Tiến độ Tín chỉ / SLA)",
    titleEn: "Progress",
    groupVi: "Phản hồi",
    groupEn: "Feedback",
    descriptionVi: "Thanh tiến độ theo dõi tỷ lệ hoàn thành tín chỉ hoặc thời hạn giải quyết hồ sơ.",
    descriptionEn: "Accessible progress bar built on @base-ui/react.",
    kind: "ui",
    code: `<Progress value={84} label="Tín chỉ tích lũy (109/130 TC)" />`,
    render: () => <Progress value={84} label="Tín chỉ hoàn thành (109/130 TC)" />,
  },
  {
    slug: "radio-group",
    titleVi: "Radio Group (Lựa chọn Đơn)",
    titleEn: "Radio Group",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Nhóm nút chọn đơn rõ ràng kiểu GOV.UK kèm mô tả gợi ý từng phương án.",
    descriptionEn: "GOV.UK-style radio choice list built on @base-ui/react.",
    kind: "ui",
    code: `<RadioGroup defaultValue="online" options={[{ value: "online", label: "Nhận bản ký số" }]} />`,
    render: () => (
      <RadioGroup
        defaultValue="online"
        options={[
          { value: "online", label: "Nhận bản điện tử ký số CA", hint: "Miễn phí, có ngay khi lãnh đạo ký" },
          { value: "post", label: "Nhận bản giấy qua Bưu chính công ích", hint: "Giao tận địa chỉ đăng ký" },
        ]}
      />
    ),
  },
  {
    slug: "resizable",
    titleVi: "Resizable (Chia Khung Điều chỉnh)",
    titleEn: "Resizable",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Khung chia đôi kéo giãn cho màn hình xem văn bản NĐ30 song song luồng trình ký.",
    descriptionEn: "Adjustable split-pane layout for document viewing and metadata.",
    kind: "ui",
    code: `<Resizable left={<div>Danh sách công văn</div>} right={<div>Nội dung NĐ30</div>} />`,
    render: () => (
      <Resizable
        left={<div className="text-xs"><strong>Văn bản đến:</strong> 428/QĐ-MHU</div>}
        right={<div className="text-xs text-[var(--gov-muted)]">Kéo thanh giữa hoặc dùng phím mũi tên để điều chỉnh tỷ lệ.</div>}
      />
    ),
  },
  {
    slug: "scroll-area",
    titleVi: "Scroll Area (Vùng Cuộn Văn bản)",
    titleEn: "Scroll Area",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Khung cuộn tinh gọn cho điều khoản pháp quy và đề cương môn học dài.",
    descriptionEn: "Accessible scroll container built on @base-ui/react.",
    kind: "ui",
    code: `<ScrollArea className="h-28">...</ScrollArea>`,
    render: () => (
      <ScrollArea className="h-28 text-xs text-[var(--gov-muted)] space-y-2">
        <p><strong>Điều 1.</strong> Phạm vi điều chỉnh của Nghị định 30/2020/NĐ-CP về công tác văn thư.</p>
        <p><strong>Điều 2.</strong> Đối tượng áp dụng tại cơ quan nhà nước và đơn vị sự nghiệp công lập.</p>
        <p><strong>Điều 3.</strong> Giá trị pháp lý của văn bản điện tử có chữ ký số hợp lệ.</p>
      </ScrollArea>
    ),
  },
  {
    slug: "secret-field",
    titleVi: "Secret Field (Số CCCD / Mã Bảo mật)",
    titleEn: "Secret Field",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Ẩn che số định danh cá nhân CCCD hoặc mã PIN ký số kèm nút hiện/chép an toàn.",
    descriptionEn: "Masked citizen ID or signing token field with reveal and copy.",
    kind: "ui",
    code: `<SecretField label="Số định danh cá nhân mẫu" value="000000000001" />`,
    render: () => <SecretField label="Số định danh cá nhân mẫu" value="000000000001" />,
  },
  {
    slug: "select",
    titleVi: "Select (Danh sách Chọn)",
    titleEn: "Select",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Danh sách chọn chuẩn @base-ui/react cho học kỳ, đơn vị hành chính và loại văn bản.",
    descriptionEn: "Accessible dropdown select built on @base-ui/react.",
    kind: "ui",
    code: `<Select options={[{ value: "hk1", label: "Học kỳ I — 2026–2027" }]} />`,
    render: () => (
      <Select
        ariaLabel="Chọn học kỳ"
        options={[
          { value: "hk1", label: "Học kỳ I — Năm học 2026–2027" },
          { value: "hk2", label: "Học kỳ II — Năm học 2026–2027" },
          { value: "he", label: "Học kỳ Hè 2027" },
        ]}
      />
    ),
  },
  {
    slug: "separator",
    titleVi: "Separator (Đường phân cách & Kẻ đôi NĐ30)",
    titleEn: "Separator",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Đường kẻ mảnh và đường kẻ đôi hành chính 3px chuẩn thể thức văn bản.",
    descriptionEn: "Horizontal/vertical divider with Decree 30 double-rule option.",
    kind: "ui",
    code: `<Separator double />`,
    render: () => (
      <div className="space-y-3 text-xs">
        <div>Đường kẻ đơn chuẩn giao diện</div>
        <Separator />
        <div>Đường kẻ đôi hành chính (Nghị định 30)</div>
        <Separator double />
      </div>
    ),
  },
  {
    slug: "sheet",
    titleVi: "Sheet (Bảng Trượt Cạnh)",
    titleEn: "Sheet",
    groupVi: "Lớp phủ",
    groupEn: "Overlays",
    descriptionVi: "Khung trượt cạnh phải xem chi tiết tài liệu đính kèm hoặc lịch sử xử lý.",
    descriptionEn: "Side inspection sheet built on @base-ui/react.",
    kind: "ui",
    code: `<Sheet trigger={<Button>Xem đính kèm</Button>} title="Thành phần hồ sơ">...</Sheet>`,
    render: () => (
      <Sheet
        trigger={<Button variant="outline" size="sm">Mở bảng trượt chi tiết</Button>}
        title="Hồ sơ đính kèm H29.26-004821"
        description="Đã kiểm tra chữ ký số hợp lệ"
      >
        <p className="text-sm text-[var(--gov-muted)]">1. Tờ khai đề nghị cấp bản sao (PDF). 2. Định danh điện tử (SSO Mẫu).</p>
      </Sheet>
    ),
  },
  {
    slug: "skeleton",
    titleVi: "Skeleton (Khung Chờ Tải)",
    titleEn: "Skeleton",
    groupVi: "Phản hồi",
    groupEn: "Feedback",
    descriptionVi: "Khung chờ dữ liệu nhẹ nhàng, tự tắt hiệu ứng khi bật chế độ Giảm chuyển động.",
    descriptionEn: "Accessible loading skeleton respecting reduced motion.",
    kind: "ui",
    code: `<Skeleton className="h-4 w-3/4" />`,
    render: () => (
      <div className="space-y-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    ),
  },
  {
    slug: "slider",
    titleVi: "Slider (Thanh Trượt Số lượng)",
    titleEn: "Slider",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Thanh trượt chuẩn @base-ui/react để ước tính số tín chỉ học phí hoặc ngày SLA.",
    descriptionEn: "Accessible range slider built on @base-ui/react.",
    kind: "ui",
    code: `<Slider label="Số tín chỉ đăng ký" min={12} max={24} defaultValue={18} unit=" TC" />`,
    render: () => <Slider label="Số tín chỉ đăng ký học kỳ" min={12} max={24} defaultValue={18} unit=" TC" />,
  },
  {
    slug: "spinner",
    titleVi: "Spinner (Chỉ báo Đang tải)",
    titleEn: "Spinner",
    groupVi: "Phản hồi",
    groupEn: "Feedback",
    descriptionVi: "Biểu tượng tải nhẹ kèm thông báo screen-reader aria-live polite.",
    descriptionEn: "Accessible spinner with polite status announcement.",
    kind: "ui",
    code: `<Spinner label="Đang đồng bộ Trục liên thông văn bản..." />`,
    render: () => <Spinner label="Đang xác thực chứng thư số CA..." />,
  },
  {
    slug: "switch",
    titleVi: "Switch (Công tắc Bật/Tắt)",
    titleEn: "Switch",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Công tắc chuẩn @base-ui/react cho tùy chọn nhận SMS và trợ năng.",
    descriptionEn: "Accessible binary toggle switch built on @base-ui/react.",
    kind: "ui",
    code: `<Switch defaultChecked label="Nhận thông báo kết quả qua SSO Mẫu & SMS" />`,
    render: () => (
      <Switch
        defaultChecked
        label="Nhận kết quả điện tử qua SSO Mẫu"
        description="Tự động lưu bản ký số vào Kho dữ liệu công dân"
      />
    ),
  },
  {
    slug: "table",
    titleVi: "Table (Bảng Dữ liệu Chuẩn mực)",
    titleEn: "Table",
    groupVi: "Hiển thị & Bố cục",
    groupEn: "Display & Layout",
    descriptionVi: "Bảng HTML nguyên bản độ rõ cao, chữ số thẳng cột tabular-nums, không tràn ngang.",
    descriptionEn: "Clean authoritative table primitives with tabular numerals.",
    kind: "ui",
    code: `<Table><TableHeader>...</TableHeader><TableBody>...</TableBody></Table>`,
    render: () => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Mã</TableHead>
            <TableHead>Nội dung</TableHead>
            <TableHead className="text-right">Hạn xử lý</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-mono font-semibold">H29-01</TableCell>
            <TableCell>Cấp bản sao bằng tốt nghiệp</TableCell>
            <TableCell className="text-right font-mono">02 ngày</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-mono font-semibold">H29-02</TableCell>
            <TableCell>Xác nhận sinh viên vay vốn</TableCell>
            <TableCell className="text-right font-mono">04 giờ</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
  },
  {
    slug: "tabs",
    titleVi: "Tabs (Thẻ Phân mục)",
    titleEn: "Tabs",
    groupVi: "Điều hướng",
    groupEn: "Navigation",
    descriptionVi: "Thanh chuyển phân mục chuẩn @base-ui/react với đường nhấn chân đậm dễ nhận diện.",
    descriptionEn: "Accessible tabbed navigation built on @base-ui/react.",
    kind: "ui",
    code: `<Tabs items={[{ value: "a", label: "Văn bản đến", content: "..." }]} />`,
    render: () => (
      <Tabs
        items={[
          { value: "in", label: "Văn bản đến (12)", content: <p className="text-xs text-[var(--gov-muted)]">Hiển thị công văn đến từ Cơ quan Chủ quản Minh họa và các đơn vị trực thuộc.</p> },
          { value: "out", label: "Văn bản đi (8)", content: <p className="text-xs text-[var(--gov-muted)]">Các Quyết định, Thông báo đã ký số CA phát hành trong tuần.</p> },
        ]}
      />
    ),
  },
  {
    slug: "tag-input",
    titleVi: "Tag Input (Nhập Nơi nhận / Từ khóa)",
    titleEn: "Tag Input",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Ô nhập danh sách Nơi nhận văn bản Nghị định 30 hoặc từ khóa đề tài nghiên cứu.",
    descriptionEn: "Accessible tag input for Decree 30 distribution lists.",
    kind: "ui",
    code: `<TagInput initialTags={["Ban Giám hiệu", "Phòng Đào tạo", "Lưu: VT"]} />`,
    render: () => <TagInput initialTags={["Ban Giám hiệu", "Phòng Đào tạo", "Lưu: VT"]} />,
  },
  {
    slug: "textarea",
    titleVi: "Textarea (Vùng Soạn nội dung)",
    titleEn: "Textarea",
    groupVi: "Biểu mẫu",
    groupEn: "Forms",
    descriptionVi: "Ô soạn nhiều dòng cho trích yếu công văn, kiến nghị công dân và nhận xét thẩm định.",
    descriptionEn: "Multi-line accessible textarea.",
    kind: "ui",
    code: `<Textarea rows={3} placeholder="Nhập trích yếu văn bản..." />`,
    render: () => (
      <Textarea
        rows={2}
        aria-label="Trích yếu nội dung"
        defaultValue="Về việc triển khai chuẩn giao diện tiếp cận WCAG 2.2 AA/AAA trên Cổng dịch vụ công."
      />
    ),
  },
  {
    slug: "toast",
    titleVi: "Toast (Thông báo Xác nhận Tức thì)",
    titleEn: "Toast",
    groupVi: "Phản hồi",
    groupEn: "Feedback",
    descriptionVi: "Thẻ thông báo vùng sống (aria-live) khi lưu nháp, nộp hồ sơ hoặc ký số thành công.",
    descriptionEn: "Accessible live-region notification toast.",
    kind: "ui",
    code: `<Toast variant="success" title="Đã tiếp nhận hồ sơ H29.26-004821" />`,
    render: () => <ToastDemo />,
  },
  {
    slug: "toggle-group",
    titleVi: "Toggle Group (Nhóm Chọn phân đoạn)",
    titleEn: "Toggle Group",
    groupVi: "Hành động",
    groupEn: "Actions",
    descriptionVi: "Nhóm nút chuyển trạng thái cho cỡ chữ A-/A/A+, bộ lọc học kỳ và độ khẩn.",
    descriptionEn: "Segmented toggle button group.",
    kind: "ui",
    code: `<ToggleGroup options={[{ value: "sm", label: "A-" }, { value: "md", label: "A" }, { value: "lg", label: "A+" }]} />`,
    render: () => (
      <ToggleGroup
        defaultValue="md"
        ariaLabel="Cỡ chữ mẫu"
        options={[
          { value: "sm", label: "A- Nhỏ" },
          { value: "md", label: "A Chuẩn" },
          { value: "lg", label: "A+ Lớn" },
        ]}
      />
    ),
  },
  {
    slug: "tooltip",
    titleVi: "Tooltip (Chú giải Thuật ngữ)",
    titleEn: "Tooltip",
    groupVi: "Lớp phủ",
    groupEn: "Overlays",
    descriptionVi: "Chú thích ngắn giải nghĩa ký hiệu viết tắt (NĐ30, CA, GPA, CT07) chuẩn @base-ui/react.",
    descriptionEn: "Accessible tooltip built on @base-ui/react.",
    kind: "ui",
    code: `<Tooltip content="Tổ chức Chứng thực Số Mẫu (Demo-CA)"><Button variant="outline">Demo-CA</Button></Tooltip>`,
    render: () => (
      <Tooltip content="Tổ chức Chứng thực Số Mẫu (Demo-CA — Minh họa UI)">
        <Button variant="outline" size="sm">Di chuột hoặc Focus: Demo-CA</Button>
      </Tooltip>
    ),
  },

  /* Institutional & Academic Micro-Components v2.3 (12) */
  {
    slug: "segmented-control",
    titleVi: "SegmentedControl (Chuyển Chế độ Trượt)",
    titleEn: "SegmentedControl",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Chuyển đổi chế độ xem hồ sơ hoặc học kỳ với thanh chọn trượt mượt bằng transform và điều hướng bàn phím mũi tên.",
    descriptionEn: "Tactile segmented switcher for dossier views or academic terms with transform-sliding indicator and roving arrow keys.",
    kind: "ui",
    code: `<SegmentedControl\n  defaultValue="all"\n  options={[\n    { value: "all", label: "Tất cả", count: 12 },\n    { value: "processing", label: "Đang xử lý", count: 5 },\n    { value: "done", label: "Hoàn tất", count: 7 },\n  ]}\n/>`,
    render: () => (
      <div className="space-y-3">
        <SegmentedControl
          ariaLabel="Bộ lọc hồ sơ một cửa mẫu"
          defaultValue="processing"
          options={[
            { value: "all", label: "Tất cả", count: 12 },
            { value: "processing", label: "Đang xử lý", count: 5 },
            { value: "done", label: "Hoàn tất", count: 7 },
          ]}
        />
        <SegmentedControl
          size="sm"
          ariaLabel="Chọn học kỳ mẫu"
          defaultValue="hk1"
          options={[
            { value: "hk1", label: "HK1 2026–2027" },
            { value: "hk2", label: "HK2 2026–2027" },
            { value: "he", label: "Học kỳ Hè" },
          ]}
        />
      </div>
    ),
  },
  {
    slug: "number-stepper",
    titleVi: "NumberStepper (Tăng giảm Bản sao / Tín chỉ)",
    titleEn: "NumberStepper",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Bộ chọn số lượng bản sao văn bằng hoặc số tín chỉ đăng ký với chữ số thẳng cột tabular-nums và giới hạn min/max.",
    descriptionEn: "Numeric stepper for certified copy counts or course credits with tabular numerals and min/max keyboard bounds.",
    kind: "ui",
    code: `<NumberStepper label="Số bản sao trích lục" defaultValue={3} min={1} max={10} unit="bản" />`,
    render: () => (
      <div className="flex flex-wrap items-center gap-4">
        <NumberStepper
          label="Số bản sao bằng tốt nghiệp"
          defaultValue={3}
          min={1}
          max={10}
          unit="bản"
        />
        <NumberStepper
          label="Tín chỉ đăng ký bổ sung"
          defaultValue={6}
          min={2}
          max={24}
          step={2}
          unit="TC"
        />
      </div>
    ),
  },
  {
    slug: "status-dot",
    titleVi: "StatusDot (Chấm Trạng thái Hồ sơ)",
    titleEn: "StatusDot",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Chỉ báo 5 trạng thái chuẩn quy trình Một cửa: tiếp nhận, đang xử lý, chờ bổ sung, hoàn tất và từ chối.",
    descriptionEn: "Compact semantic status dots for public-service dossier stages (received, processing, supplement, completed, rejected).",
    kind: "ui",
    code: `<StatusDot status="processing" pulse />\n<StatusDot status="completed" />`,
    render: () => (
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <StatusDot status="received" />
        <StatusDot status="processing" pulse />
        <StatusDot status="supplement" />
        <StatusDot status="completed" />
        <StatusDot status="rejected" />
      </div>
    ),
  },
  {
    slug: "callout",
    titleVi: "Callout (Lưu ý Pháp lý & Học vụ)",
    titleEn: "Callout",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Khung lưu ý pháp lý hoặc hướng dẫn học vụ trang nghiêm với viền trái ngữ nghĩa, bề mặt tĩnh lặng không chói.",
    descriptionEn: "Restrained legal or academic guidance callout with semantic left rule and calm neutral fill.",
    kind: "ui",
    code: `<Callout variant="legal" title="Lưu ý thể thức văn bản" citation="Nghị định 30/2020/NĐ-CP · Minh họa">\n  Bản sao điện tử từ sổ gốc chỉ có giá trị pháp lý khi kèm chữ ký số CA hợp lệ.\n</Callout>`,
    render: () => (
      <div className="space-y-3">
        <Callout
          variant="legal"
          title="Lưu ý pháp lý về bản sao điện tử"
          citation="Tham chiếu Nghị định 30/2020/NĐ-CP · Dữ liệu minh họa"
        >
          Bản sao điện tử cấp trên dvc-mau.example.vn có chữ ký số Demo-CA mang giá trị đối chiếu tương đương bản giấy.
        </Callout>
        <Callout
          variant="academic"
          title="Ghi chú học vụ — Trường ĐH Minh họa (MHU)"
          citation="Phòng Đào tạo · daotao-mau.example.vn"
        >
          Sinh viên hoàn tất tối thiểu 12 tín chỉ/học kỳ để đủ điều kiện xét học bổng khuyến khích học tập mẫu.
        </Callout>
      </div>
    ),
  },
  {
    slug: "copy-field",
    titleVi: "CopyField (Sao chép Mã Hồ sơ / Mã SV)",
    titleEn: "CopyField",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Trường hiển thị mã hồ sơ mẫu (HS-2026-000123) hoặc mã sinh viên (MHU-2026-001) kèm nút sao chép 1 chạm có thông báo aria-live.",
    descriptionEn: "One-click copyable identifier field for sample dossier codes and student IDs with live status feedback.",
    kind: "ui",
    code: `<CopyField label="Mã hồ sơ mẫu" value="HS-2026-000123" />\n<CopyField label="Mã sinh viên mẫu" value="MHU-2026-001" />`,
    render: () => (
      <div className="space-y-3">
        <CopyField
          label="Mã hồ sơ Một cửa mẫu"
          value="HS-2026-000123"
          hint="Dùng mã này để tra cứu tiến độ trên dvc-mau.example.vn"
        />
        <CopyField
          label="Mã sinh viên Trường ĐH Minh họa (MHU)"
          value="MHU-2026-001"
        />
      </div>
    ),
  },
  {
    slug: "inline-edit",
    titleVi: "InlineEdit (Chỉnh sửa Nhanh Tại chỗ)",
    titleEn: "InlineEdit",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Chỉnh sửa trực tiếp tên hồ sơ, trích yếu hoặc ghi chú xử lý ngay trên dòng — hỗ trợ Enter để lưu và Esc để hủy.",
    descriptionEn: "In-place editable dossier title or administrative note with Enter-to-save and Escape-to-cancel.",
    kind: "ui",
    code: `<InlineEdit label="Tiêu đề ghi chú hồ sơ" defaultValue="Bổ sung bản scan giấy xác nhận sinh viên (MHU-2026-001)" />`,
    render: () => (
      <div className="space-y-2">
        <InlineEdit
          label="Tên hồ sơ mẫu (nhấp để sửa, Enter lưu, Esc hủy)"
          defaultValue="Đề nghị cấp 03 bản sao bảng điểm tiếng Việt — MHU-2026-001"
        />
      </div>
    ),
  },
  {
    slug: "avatar-group",
    titleVi: "AvatarGroup (Hội đồng & Nhóm Giảng viên)",
    titleEn: "AvatarGroup",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Hiển thị danh sách hội đồng thẩm định hoặc nhóm giảng viên mẫu kèm huy hiệu +N mở rộng và chú giải thành viên.",
    descriptionEn: "Overlapping committee or faculty avatar stack with +N overflow drawer and member role tooltip.",
    kind: "ui",
    code: `<AvatarGroup max={3} members={[{ id: "1", name: "GS.TS. Nguyễn Văn Mẫu", role: "Chủ tịch" }]} />`,
    render: () => (
      <AvatarGroup
        ariaLabel="Hội đồng thẩm định đề tài mẫu (MHU)"
        max={4}
        members={[
          { id: "1", name: "GS.TS. Nguyễn Văn Mẫu", role: "Chủ tịch Hội đồng" },
          { id: "2", name: "PGS.TS. Trần Thị Minh", role: "Phản biện 1" },
          { id: "3", name: "TS. Lê Quang An", role: "Phản biện 2" },
          { id: "4", name: "ThS. Phạm Thu Hà", role: "Thư ký khoa học" },
          { id: "5", name: "TS. Vũ Hoàng Nam", role: "Ủy viên" },
          { id: "6", name: "ThS. Đỗ Bảo Ngọc", role: "Ủy viên" },
        ]}
      />
    ),
  },
  {
    slug: "rating",
    titleVi: "ServiceRating (Đánh giá Hài lòng Dịch vụ công)",
    titleEn: "ServiceRating",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Khảo sát mức độ hài lòng theo thang điểm 1–5, hỗ trợ bàn phím mũi tên, phím số 1–5 và nhãn mô tả rõ ràng.",
    descriptionEn: "A 1–5 public-service satisfaction rating with keyboard arrows, number keys, and explicit text levels.",
    kind: "ui",
    code: `<ServiceRating defaultValue={5} label="Đánh giá thủ tục cấp bản sao văn bằng (Mẫu)" />`,
    render: () => (
      <ServiceRating
        defaultValue={4}
        label="Mức độ hài lòng với Cổng dvc-mau.example.vn"
        helperText="Dữ liệu khảo sát minh họa — dùng mũi tên Trái/Phải hoặc phím 1–5 để chọn mức đánh giá."
      />
    ),
  },
  {
    slug: "sparkline",
    titleVi: "Sparkline (Biểu đồ Mini Tiến độ Hồ sơ)",
    titleEn: "Sparkline",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Biểu đồ đường thu gọn 0 thư viện ngoài theo dõi sản lượng giải quyết hồ sơ theo tuần/tháng với số liệu tabular-nums.",
    descriptionEn: "Zero-dependency SVG mini trend chart for weekly/monthly dossier throughput with tabular-nums readout.",
    kind: "ui",
    code: `<Sparkline title="Hồ sơ giải quyết theo tuần" data={[{ label: "Tuần 1", value: 118 }, { label: "Tuần 2", value: 142 }]} />`,
    render: () => (
      <Sparkline
        title="Hồ sơ hoàn tất đúng hạn theo tuần (dvc-mau.example.vn)"
        unit="hồ sơ"
        tone="primary"
        data={[
          { label: "Tuần 1", value: 118 },
          { label: "Tuần 2", value: 134 },
          { label: "Tuần 3", value: 129 },
          { label: "Tuần 4", value: 156 },
          { label: "Tuần 5", value: 168 },
          { label: "Tuần 6", value: 184 },
        ]}
      />
    ),
  },
  {
    slug: "meter",
    titleVi: "ProgressMeter (Thanh đo 3 Ngưỡng Tín chỉ / SLA)",
    titleEn: "ProgressMeter",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Thanh đo ngữ nghĩa role='meter' hiển thị tỉ lệ tích lũy tín chỉ hoặc SLA xử lý hồ sơ theo 3 vùng ngưỡng rõ ràng.",
    descriptionEn: "Semantic role='meter' progress bar with 3 threshold zones for credit completion and SLA compliance.",
    kind: "ui",
    code: `<ProgressMeter label="Tín chỉ tích lũy (MHU-2026-001)" value={109} max={130} lowThreshold={60} highThreshold={104} unit="TC" />`,
    render: () => (
      <div className="space-y-4">
        <ProgressMeter
          label="Tín chỉ tích lũy (MHU-2026-001)"
          value={109}
          max={130}
          lowThreshold={60}
          highThreshold={104}
          unit="TC"
          zoneLabels={{ low: "Chậm tiến độ", medium: "Đúng lộ trình", high: "Đủ điều kiện tốt nghiệp" }}
        />
        <ProgressMeter
          label="Tỷ lệ SLA xử lý đúng hạn quý IV"
          value={74}
          max={100}
          lowThreshold={60}
          highThreshold={90}
          unit="%"
          zoneLabels={{ low: "Cảnh báo SLA", medium: "Cần tăng tốc", high: "Đạt chuẩn SLA" }}
        />
      </div>
    ),
  },
  {
    slug: "empty-state",
    titleVi: "EmptyState (Trạng thái Trống Chuẩn)",
    titleEn: "EmptyState",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Khung thông báo trạng thái trống có role='status' khi chưa có hồ sơ nộp hoặc không tìm thấy học phần phù hợp.",
    descriptionEn: "Standard institutional empty state with role='status' for zero-dossier queues or empty course searches.",
    kind: "ui",
    code: `<EmptyState title="Chưa có hồ sơ trực tuyến nào" description="Nộp hồ sơ mới trên dvc-mau.example.vn để theo dõi tiến độ." />`,
    render: () => <EmptyStateDemo />,
  },
  {
    slug: "split-pane",
    titleVi: "SplitPane (Chia 2 Khung Đối chiếu Văn bản)",
    titleEn: "SplitPane",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Khung chia đôi kéo giãn bằng chuột/cảm ứng hoặc phím mũi tên để đối chiếu văn bản mẫu và tờ trình; tự thu gọn mượt trên di động.",
    descriptionEn: "Pointer & keyboard resizable dual pane for comparing sample decrees and routing memos with mobile switcher collapse.",
    kind: "ui",
    wide: true,
    code: `<SplitPane variant="flush" leftTitle="Dự thảo văn bản mẫu" rightTitle="Phiếu tờ trình đối chiếu" left={...} right={...} />`,
    render: () => (
      <SplitPane
        variant="flush"
        leftTitle="Dự thảo Quyết định (428/QĐ-MHU)"
        rightTitle="Tờ trình thẩm định (HS-2026-000123)"
        defaultSplit={52}
        left={
          <div className="space-y-2 text-[0.8125rem] leading-relaxed">
            <div className="font-semibold text-[var(--gov-text)]">Điều 1. Phạm vi áp dụng mẫu</div>
            <p className="text-[var(--gov-muted)]">
              Ban hành bộ tiêu chuẩn giao diện web cho cổng dịch vụ công dvc-mau.example.vn và cổng đào tạo daotao-mau.example.vn theo WCAG 2.2 AA/AAA.
            </p>
          </div>
        }
        right={
          <div className="space-y-2 text-[0.8125rem] leading-relaxed">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-[var(--gov-text)]">Ý kiến Phòng Pháp chế mẫu</span>
              <StatusDot status="completed" size="sm" label="Đã đối chiếu" />
            </div>
            <p className="text-[var(--gov-muted)]">
              Thể thức quốc hiệu, tiêu ngữ và khối ký số Demo-CA khớp quy định minh họa. Đề xuất trình ký ban hành.
            </p>
          </div>
        }
      />
    ),
  },
  {
    slug: "description-list",
    titleVi: "DescriptionList (Bảng Trích yếu Key–Value)",
    titleEn: "DescriptionList",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Bảng mô tả <dl>/<dt>/<dd> gọn sạch cho chi tiết hồ sơ một cửa, lý lịch sinh viên và thông tin văn bản, hỗ trợ sao chép 1 chạm.",
    descriptionEn: "Clean semantic <dl>/<dt>/<dd> metadata summary for dossiers, student records, and decrees with tabular numerals and optional copy actions.",
    kind: "ui",
    code: `<DescriptionList\n  columns={2}\n  items={[\n    { label: "Mã hồ sơ", value: "HS-2026-000123", mono: true, copyValue: "HS-2026-000123" },\n    { label: "Người nộp", value: "Nguyễn Văn Mẫu" },\n  ]}\n/>`,
    render: () => (
      <DescriptionList
        columns={2}
        items={[
          { label: "Mã hồ sơ", value: "HS-2026-000123", mono: true, copyValue: "HS-2026-000123" },
          { label: "Mã sinh viên", value: "MHU-2026-001", mono: true, copyValue: "MHU-2026-001" },
          { label: "Người nộp", value: "Nguyễn Văn Mẫu" },
          { label: "Hạn trả kết quả", value: "30/12/2026 17:00", mono: true },
          { label: "Đơn vị tiếp nhận", value: "Bộ phận Một cửa — dvc-mau.example.vn", span: 2 },
        ]}
      />
    ),
  },
  {
    slug: "file-attachment",
    titleVi: "FileAttachment (Tệp Đính kèm & Chứng thực CA)",
    titleEn: "FileAttachment",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Hàng tệp đính kèm 1 dòng hiển thị định dạng monospace, dung lượng KB/MB thẳng cột, huy hiệu ký số Demo-CA và nút thao tác chuẩn cảm ứng.",
    descriptionEn: "Single-row attachment display with fixed format badge, tabular file size, CA signature verification, and touch-safe preview/download/remove actions.",
    kind: "ui",
    code: `<FileAttachment\n  name="428-QD-MHU-Mau.pdf"\n  sizeBytes={430080}\n  fileType="PDF"\n  signedBy="Demo-CA"\n  onDownload={() => {}}\n/>`,
    render: () => <FileAttachmentDemo />,
  },
  {
    slug: "filter-chip-bar",
    titleVi: "FilterChipBar (Thanh Bộ lọc Nhanh aria-pressed)",
    titleEn: "FilterChipBar",
    groupVi: "Vi thành phần Công vụ",
    groupEn: "Civic Micro-Components",
    descriptionVi: "Thanh chip lọc nhanh đơn/đa chọn có aria-pressed, bộ đếm tabular-nums, nút Đặt lại và cuộn ngang mượt trên di động.",
    descriptionEn: "Accessible single- or multi-select filter chip bar with aria-pressed states, tabular counts, reset action, and mobile scroll fade.",
    kind: "ui",
    code: `<FilterChipBar\n  options={[\n    { value: "all", label: "Tất cả", count: 24 },\n    { value: "urgent", label: "Hỏa tốc", count: 3 },\n    { value: "signed", label: "Đã ký Demo-CA", count: 13 },\n  ]}\n  value={active}\n  onValueChange={setActive}\n  onReset={() => setActive("all")}\n/>`,
    render: () => <FilterChipBarDemo />,
  },
];

function FileAttachmentDemo() {
  const initialFiles = [
    {
      id: "decree",
      name: "428-QD-MHU-Mau.txt",
      sizeBytes: 430080,
      fileType: "PDF",
      signedBy: "Demo-CA",
      body: "QUYET DINH MAU 428/QD-MHU — Truong DH Minh hoa (MHU). Ky so mau boi Demo-CA.",
    },
    {
      id: "transcript",
      name: "Bang-diem-MHU-2026-001.txt",
      sizeBytes: 189440,
      fileType: "PDF",
      signedBy: "daotao-mau.example.vn",
      body: "BANG DIEM HOC PHAN MAU — MHU-2026-001 — Tin chi tich luy: 109/130 — GPA: 3.74.",
    },
  ];
  const [files, setFiles] = React.useState(initialFiles);
  const [previewId, setPreviewId] = React.useState<string | null>(null);
  const previewFile = files.find((f) => f.id === previewId) ?? null;

  return (
    <div className="space-y-2.5 min-w-0">
      {files.map((file) => (
        <FileAttachment
          key={file.id}
          name={file.name}
          sizeBytes={file.sizeBytes}
          fileType={file.fileType}
          signedBy={file.signedBy}
          onPreview={() => setPreviewId((cur) => (cur === file.id ? null : file.id))}
          onDownload={() => downloadSampleFile(file.name, file.body)}
          onRemove={() => {
            setFiles((prev) => prev.filter((item) => item.id !== file.id));
            if (previewId === file.id) setPreviewId(null);
          }}
        />
      ))}
      <FileAttachment
        name="To-trinh-du-thao.docx"
        sizeBytes={94208}
        fileType="DOCX"
        status="uploading"
        progress={68}
      />
      {files.length < initialFiles.length && (
        <Button size="sm" variant="outline" onClick={() => setFiles(initialFiles)}>
          Khôi phục tệp mẫu
        </Button>
      )}
      {previewFile && (
        <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/60 p-3 text-xs space-y-1">
          <div className="font-mono font-semibold text-[var(--gov-text)]">{previewFile.name}</div>
          <p className="text-[var(--gov-muted)]">{previewFile.body}</p>
        </div>
      )}
    </div>
  );
}

function FilterChipBarDemo() {
  const [selected, setSelected] = React.useState<string>("all");
  const options = [
    { value: "all", label: "Tất cả", count: 24 },
    { value: "urgent", label: "Hỏa tốc", count: 3 },
    { value: "pending", label: "Chờ duyệt", count: 8 },
    { value: "signed", label: "Đã ký Demo-CA", count: 13 },
  ];
  const current = options.find((o) => o.value === selected);
  return (
    <div className="space-y-2.5 min-w-0">
      <FilterChipBar
        ariaLabel="Lọc sổ văn bản mẫu"
        options={options}
        value={selected}
        onValueChange={(next) => setSelected(String(next))}
        onReset={() => setSelected("all")}
        liveSummary={`Đang lọc: ${current?.label ?? selected}`}
      />
      <div className="text-xs text-[var(--gov-muted)] gov-tabular">
        Đang hiển thị nhóm: <strong className="text-[var(--gov-text)]">{current?.label}</strong> ({current?.count} văn bản mẫu)
      </div>
    </div>
  );
}
