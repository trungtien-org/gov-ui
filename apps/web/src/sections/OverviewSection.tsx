import * as React from "react";
import {
  AppointmentBooking,
  Button,
  CodeBlock,
  DescriptionList,
  EmptyState,
  ErrorSummary,
  GOV_ICON_NAMES,
  GOV_THEMES,
  GOV_THEME_META,
  GovProvider,
  Input,
  Progress,
  StatusDot,
  useGov,
  type AppointmentBookingState,
  type GovTheme,
} from "@trungtien-org/gov-ui";
import { ALL_SHOWCASE_ITEMS } from "../data/showcase-catalog";
import { COPY, type Locale, type SectionId } from "../i18n";
import { buildHref } from "../router";

interface SampleProcedure {
  id: string;
  code: string;
  domainVi: string;
  domainEn: string;
  titleVi: string;
  titleEn: string;
  summaryVi: string;
  summaryEn: string;
  officeVi: string;
  officeEn: string;
  counterVi: string;
  counterEn: string;
  slaVi: string;
  slaEn: string;
  feeVi: string;
  feeEn: string;
  dateLabel: string;
  progress: number;
  statusVariant: "info" | "success" | "warning";
  dotStatus: "processing" | "completed" | "supplement";
  statusLabelVi: string;
  statusLabelEn: string;
  stepHintVi: string;
  stepHintEn: string;
  docsVi: string[];
  docsEn: string[];
  slots: readonly { time: string; full?: boolean }[];
  keywords: string;
}

const SAMPLE_PROCEDURES: SampleProcedure[] = [
  {
    id: "diploma-copy",
    code: "HS-042",
    domainVi: "Học vụ đại học",
    domainEn: "University records",
    titleVi: "Hẹn nhận bản sao văn bằng",
    titleEn: "Collect a diploma copy",
    summaryVi: "Cấp bản sao bằng tốt nghiệp từ sổ gốc và đặt khung giờ đối chiếu trực tiếp tại quầy đào tạo.",
    summaryEn: "Request a certified diploma copy from the master register and pick a counter collection slot.",
    officeVi: "Phòng Đào tạo — ĐH Minh họa MHU",
    officeEn: "Academic Affairs — MHU Demo University",
    counterVi: "Quầy mẫu 02",
    counterEn: "Sample counter 02",
    slaVi: "02 ngày làm việc",
    slaEn: "2 working days",
    feeVi: "20.000 đ / bản (mẫu)",
    feeEn: "20,000 VND / copy (sample)",
    dateLabel: "12/05/2027",
    progress: 75,
    statusVariant: "info",
    dotStatus: "processing",
    statusLabelVi: "Đang chờ nhận tại quầy",
    statusLabelEn: "Ready for counter pickup",
    stepHintVi: "Hồ sơ mẫu HS-042 đã đối chiếu sổ gốc, sẵn sàng trả kết quả trong khung giờ đặt lịch.",
    stepHintEn: "Sample case HS-042 has been verified against the ledger and is ready at the counter.",
    docsVi: [
      "Tờ khai đề nghị cấp bản sao mẫu (không nhập thông tin cá nhân trên bản demo)",
      "Mã sinh viên hoặc năm tốt nghiệp để tra sổ gốc",
      "Giấy tờ tùy thân xuất trình trực tiếp khi đến quầy",
    ],
    docsEn: [
      "Sample request form (this demo never collects real personal details)",
      "Student number or graduation year for register lookup",
      "Photo ID shown in person at the sample counter",
    ],
    slots: [{ time: "08:30" }, { time: "09:00", full: true }, { time: "10:30" }, { time: "14:00" }],
    keywords: "van bang tot nghiep ban sao bang dai hoc diploma copy hoc vu hs-042",
  },
  {
    id: "residence-confirm",
    code: "HS-108",
    domainVi: "Dịch vụ công",
    domainEn: "Public service",
    titleVi: "Xác nhận thông tin cư trú mẫu",
    titleEn: "Sample residence confirmation",
    summaryVi: "Kiểm tra thành phần hồ sơ CT07 mẫu, theo dõi trạng thái ký số Demo-CA và hẹn nhận bản giấy khi cần.",
    summaryEn: "Review sample CT07 checklist, inspect Demo-CA signed status, and reserve an optional paper pickup slot.",
    officeVi: "Bộ phận Một cửa — Phường Mẫu 04",
    officeEn: "One-Stop Desk — Sample Ward 04",
    counterVi: "Quầy mẫu 04",
    counterEn: "Sample counter 04",
    slaVi: "01 ngày làm việc",
    slaEn: "1 working day",
    feeVi: "Miễn phí (minh họa)",
    feeEn: "Free (sample)",
    dateLabel: "14/05/2027",
    progress: 100,
    statusVariant: "success",
    dotStatus: "completed",
    statusLabelVi: "Đã có kết quả ký số Demo-CA",
    statusLabelEn: "Signed with Demo-CA",
    stepHintVi: "Hồ sơ mẫu HS-108 đã hoàn tất ký số điện tử; có thể đặt giờ nếu cần nhận thêm bản dấu đỏ.",
    stepHintEn: "Sample case HS-108 is digitally signed; reserve a counter slot only if a printed copy is needed.",
    docsVi: [
      "Phiếu đề nghị xác nhận thông tin cư trú mẫu (mã biểu mẫu CT07-M)",
      "Tài khoản định danh điện tử mẫu mức 2",
      "Bản sao giấy tờ chứng minh chỗ ở hợp pháp nếu cần đối chiếu bổ sung",
    ],
    docsEn: [
      "Sample residence confirmation form (CT07-M template)",
      "Level-2 sample SSO credential",
      "Optional supporting proof of residence for edge cases",
    ],
    slots: [{ time: "08:00" }, { time: "09:30" }, { time: "11:00", full: true }, { time: "15:00" }],
    keywords: "cu tru ct07 phuong mot cua dich vu cong residence confirmation hs-108",
  },
  {
    id: "student-card",
    code: "SV-215",
    domainVi: "Hỗ trợ sinh viên",
    domainEn: "Student services",
    titleVi: "Cấp lại thẻ sinh viên & xác nhận đang học",
    titleEn: "Student ID replacement & enrollment letter",
    summaryVi: "Đăng ký in lại phôi thẻ sinh viên mẫu kèm giấy xác nhận đang theo học để nộp vay vốn hoặc miễn giảm.",
    summaryEn: "Request a sample replacement student ID card together with an official enrollment verification letter.",
    officeVi: "Trung tâm Hỗ trợ Sinh viên MHU",
    officeEn: "MHU Student Support Center",
    counterVi: "Quầy mẫu 01",
    counterEn: "Sample counter 01",
    slaVi: "03 ngày làm việc",
    slaEn: "3 working days",
    feeVi: "35.000 đ (mẫu)",
    feeEn: "35,000 VND (sample)",
    dateLabel: "15/05/2027",
    progress: 60,
    statusVariant: "warning",
    dotStatus: "supplement",
    statusLabelVi: "Đang in phôi thẻ mẫu",
    statusLabelEn: "Printing sample card",
    stepHintVi: "Hồ sơ mẫu SV-215 đang ở công đoạn in phôi; dự kiến trả thẻ từ sáng 15/05/2027.",
    stepHintEn: "Sample request SV-215 is in card production; counter collection opens on 15/05/2027.",
    docsVi: [
      "Đơn đề nghị cấp lại thẻ và chọn mục đích xác nhận (mẫu trực tuyến)",
      "Mã lớp hành chính và khoa quản lý mẫu",
      "Ảnh chân dung chuẩn 3×4 xuất trình khi chụp/đối chiếu tại quầy",
    ],
    docsEn: [
      "Sample replacement request noting verification purpose",
      "Cohort class code and faculty name",
      "Standard 3×4 portrait verified in person at the desk",
    ],
    slots: [{ time: "08:30", full: true }, { time: "10:00" }, { time: "13:30" }, { time: "15:30" }],
    keywords: "the sinh vien xac nhan dang hoc giay xac nhan student card enrollment sv-215",
  },
  {
    id: "archive-extract",
    code: "LT-089",
    domainVi: "Văn thư & Lưu trữ",
    domainEn: "Records & Archives",
    titleVi: "Trích lục văn bản lưu trữ Nghị định 30",
    titleEn: "Decree 30 archival document extract",
    summaryVi: "Tra cứu số hiệu quyết định lưu trữ theo thể thức Nghị định 30/2020/NĐ-CP và hẹn nhận bản trích lục A4.",
    summaryEn: "Locate an archived Decree 30 administrative decision by number and schedule A4 extract collection.",
    officeVi: "Phòng Văn thư & Lưu trữ Mẫu",
    officeEn: "Sample Records & Archives Office",
    counterVi: "Phòng lưu trữ 03",
    counterEn: "Archive room 03",
    slaVi: "02 ngày làm việc",
    slaEn: "2 working days",
    feeVi: "15.000 đ / trang (mẫu)",
    feeEn: "15,000 VND / page (sample)",
    dateLabel: "18/05/2027",
    progress: 40,
    statusVariant: "info",
    dotStatus: "processing",
    statusLabelVi: "Đang đối chiếu sổ đăng ký",
    statusLabelEn: "Checking archival ledger",
    stepHintVi: "Yêu cầu mẫu LT-089 đang được cán bộ văn thư kiểm tra bản gốc số 428/QĐ-MẪU.",
    stepHintEn: "Sample request LT-089 is being matched against archived decision 428/QD-MAU.",
    docsVi: [
      "Phiếu yêu cầu trích lục ghi rõ số hiệu văn bản (VD: 428/QĐ-MẪU)",
      "Giấy giới thiệu mẫu nếu đại diện cho đơn vị tổ chức",
      "Xác nhận mục đích sử dụng tài liệu lưu trữ",
    ],
    docsEn: [
      "Extract request stating document number (e.g. 428/QD-MAU)",
      "Sample authorization letter when acting for a department",
      "Declared scope of archival document use",
    ],
    slots: [{ time: "09:00" }, { time: "10:30" }, { time: "14:00", full: true }, { time: "16:00" }],
    keywords: "trich luc luu tru van thu nghi dinh 30 quyet dinh archive decree extract lt-089",
  },
];

const THEME_LEDGER_META: Record<
  GovTheme,
  {
    index: string;
    traitVi: string;
    traitEn: string;
    sampleCode: string;
    sampleVi: string;
    sampleEn: string;
  }
> = {
  "gov-portal": {
    index: "01",
    traitVi: "Nền giấy sáng, đỏ son tiết chế, vạch đồng mảnh",
    traitEn: "Warm white paper, restrained crimson, bronze hairline",
    sampleCode: "HS-042",
    sampleVi: "Một cửa hành chính · Đang xử lý",
    sampleEn: "Public portal · In review",
  },
  university: {
    index: "02",
    traitVi: "Nền sáng dịu, xanh học thuật, bo góc hiện đại",
    traitEn: "Cool alabaster canvas, academic cobalt, modern radii",
    sampleCode: "109 / 130 TC",
    sampleVi: "Học vụ đại học · GPA 3.74",
    sampleEn: "Academic portal · GPA 3.74",
  },
  "admin-ops": {
    index: "03",
    traitVi: "Mật độ cao 32px/hàng, viền 1px, không bóng đổ",
    traitEn: "High-density 32px rows, crisp 1px borders, zero shadow",
    sampleCode: "VB-041 · VB-042",
    sampleVi: "Bàn làm việc QLVB · Chờ trình ký",
    sampleEn: "Operations desk · Pending approval",
  },
  "civic-aaa": {
    index: "04",
    traitVi: "Đơn sắc tương phản cao, viền 2px, focus vàng #FFDD00",
    traitEn: "Monochrome high contrast, 2px borders, #FFDD00 focus",
    sampleCode: "AAA · 0px",
    sampleVi: "Đọc rõ, gờ nút chuẩn GOV.UK",
    sampleEn: "Maximum legibility · GOV.UK focus",
  },
  "decree-doc": {
    index: "05",
    traitVi: "Giấy A4 trên mặt bàn ấm, tiêu đề Serif, kẻ đôi NĐ30",
    traitEn: "A4 paper on warm limestone, Serif headings, double rules",
    sampleCode: "428/QĐ-MẪU",
    sampleVi: "Văn bản pháp quy · Sẵn sàng in A4",
    sampleEn: "Formal decree · Print-first A4",
  },
};

const FEATURED_DESTINATIONS = [
  {
    slug: "official-document-viewer",
    code: "NĐ30",
    titleVi: "Xem & in văn bản Nghị định 30",
    titleEn: "Decree 30 A4 document viewer",
    descVi: "Quốc hiệu mẫu, số hiệu, trích yếu, dấu ký số Demo-CA và CSS in khổ A4.",
    descEn: "Structured legal header, reference numbers, Demo-CA badge, and A4 print rules.",
  },
  {
    slug: "student-transcript-table",
    code: "GPA",
    titleVi: "Bảng điểm & tiến độ tín chỉ đại học",
    titleEn: "Student transcript & credit table",
    descVi: "Số học tabular-nums thẳng hàng, xếp loại học lực và trạng thái học phần.",
    descEn: "Tabular-numeral grades, GPA 4.0/10 summary, and clear course status.",
  },
  {
    slug: "error-summary",
    code: "AAA",
    titleVi: "Báo lỗi đầu biểu mẫu chuẩn GOV.UK",
    titleEn: "GOV.UK-style error summary",
    descVi: "Tự chuyển tiêu điểm bàn phím đến đúng trường nhập còn thiếu khi nhấn liên kết lỗi.",
    descEn: "Keyboard focus jumps straight to the invalid field from each error link.",
  },
] as const;

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("đ", "d");
}

const count = (kind: string) => ALL_SHOWCASE_ITEMS.filter((item) => item.kind === kind).length;
const foundations = ALL_SHOWCASE_ITEMS.filter((item) => item.groupEn === "Foundation").length;

export function OverviewSection({
  locale,
  onNavigate,
  onNavigatePath,
}: {
  locale: Locale;
  onNavigate: (id: SectionId) => void;
  onNavigatePath: (path: string) => void;
}) {
  const { theme, setTheme, mode } = useGov();
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(SAMPLE_PROCEDURES[0].id);
  const [bookingByProc, setBookingByProc] = React.useState<
    Record<string, AppointmentBookingState | "cancelled" | null>
  >({});
  const vi = locale === "vi";
  const t = COPY[locale];

  const filteredProcedures = React.useMemo(() => {
    const q = normalizeText(query.trim());
    if (!q) return SAMPLE_PROCEDURES;
    return SAMPLE_PROCEDURES.filter((proc) => {
      const haystack = normalizeText(
        `${proc.code} ${proc.titleVi} ${proc.titleEn} ${proc.domainVi} ${proc.domainEn} ${proc.officeVi} ${proc.officeEn} ${proc.keywords}`,
      );
      return haystack.includes(q);
    });
  }, [query]);

  const activeProc =
    filteredProcedures.find((p) => p.id === selectedId) ?? filteredProcedures[0] ?? SAMPLE_PROCEDURES[0];

  const defaultNote = vi ? "Nhận 01 bản sao mẫu" : "Collect 1 sample copy";
  const [sampleCode, setSampleCode] = React.useState(activeProc.code);
  const [sampleNote, setSampleNote] = React.useState(defaultNote);
  const [intakeSubmitted, setIntakeSubmitted] = React.useState(false);
  const [intakeVerified, setIntakeVerified] = React.useState(false);

  React.useEffect(() => {
    setSampleCode(activeProc.code);
    setSampleNote(vi ? "Nhận 01 bản sao mẫu" : "Collect 1 sample copy");
    setIntakeSubmitted(false);
    setIntakeVerified(false);
  }, [activeProc.id, activeProc.code, vi]);

  const codeValid = /^[A-Z]{2}-\d{3}$/.test(sampleCode.trim().toUpperCase());
  const noteValid = sampleNote.trim().length >= 4;
  const intakeErrors = intakeSubmitted
    ? [
        ...(!codeValid
          ? [
              {
                id: "sample-case-code",
                message: vi
                  ? `Nhập mã hồ sơ mẫu đúng dạng AA-000 (VD: ${activeProc.code})`
                  : `Enter a sample code matching AA-000 (e.g. ${activeProc.code})`,
              },
            ]
          : []),
        ...(!noteValid
          ? [
              {
                id: "sample-case-note",
                message: vi
                  ? "Nhập ghi chú mẫu tối thiểu 4 ký tự (không nhập thông tin cá nhân thật)"
                  : "Enter a sample note of at least 4 characters (no real personal info)",
              },
            ]
          : []),
      ]
    : [];

  const handleValidateIntake = (event: React.FormEvent) => {
    event.preventDefault();
    setIntakeSubmitted(true);
    setIntakeVerified(codeValid && noteValid);
  };

  const resetIntake = () => {
    setSampleCode(activeProc.code);
    setSampleNote(defaultNote);
    setIntakeSubmitted(false);
    setIntakeVerified(false);
  };

  const bookingState = bookingByProc[activeProc.id] ?? null;
  const isConfirmedBooking = Boolean(bookingState && bookingState !== "cancelled" && bookingState.confirmed);
  const isChangingBooking = Boolean(bookingState && bookingState !== "cancelled" && !bookingState.confirmed);
  const isCancelledBooking = bookingState === "cancelled";

  const liveProgress = isConfirmedBooking ? 100 : intakeVerified ? Math.min(90, activeProc.progress + 10) : activeProc.progress;
  const liveDotStatus = isConfirmedBooking
    ? "completed"
    : isCancelledBooking
      ? "supplement"
      : activeProc.dotStatus;
  const liveStatusLabel = isConfirmedBooking && bookingState && bookingState !== "cancelled"
    ? vi
      ? `Đã giữ lịch mẫu ${bookingState.time}`
      : `Sample slot held: ${bookingState.time}`
    : isChangingBooking && bookingState && bookingState !== "cancelled"
      ? vi
        ? `Đang chọn giờ ${bookingState.time} (chưa xác nhận)`
        : `Selecting ${bookingState.time} (unconfirmed)`
      : isCancelledBooking
        ? vi
          ? "Đã hủy lịch hẹn mẫu"
          : "Sample booking cancelled"
        : intakeVerified
          ? vi
            ? `Phiếu mẫu ${sampleCode.trim().toUpperCase()} hợp lệ`
            : `Sample slip ${sampleCode.trim().toUpperCase()} valid`
          : vi
            ? activeProc.statusLabelVi
            : activeProc.statusLabelEn;
  const liveStepHint = isConfirmedBooking && bookingState && bookingState !== "cancelled"
    ? vi
      ? `Đã cập nhật trạng thái cục bộ: giữ lịch mẫu ${bookingState.time} · ${bookingState.date} tại ${activeProc.counterVi} cho mã ${sampleCode.trim().toUpperCase()}.`
      : `Local status updated: sample visit reserved at ${bookingState.time} · ${bookingState.date} (${activeProc.counterEn}) for ${sampleCode.trim().toUpperCase()}.`
    : isCancelledBooking
      ? vi
        ? "Lịch hẹn mẫu đã hủy ở trạng thái cục bộ; bạn có thể chọn lại khung giờ mới bên cạnh."
        : "Sample appointment cancelled locally; pick a new slot beside to reschedule."
      : intakeVerified
        ? vi
          ? `Phiếu đối chiếu mẫu ${sampleCode.trim().toUpperCase()} đã hợp lệ (“${sampleNote.trim()}”). Chọn giờ bên cạnh để giữ lịch mẫu.`
          : `Sample slip ${sampleCode.trim().toUpperCase()} validated (“${sampleNote.trim()}”). Pick a time slot beside to confirm.`
        : vi
          ? activeProc.stepHintVi
          : activeProc.stepHintEn;

  const docLink = (path: string, label: string) => (
    <a
      href={buildHref(path)}
      className="inline-flex items-center min-h-[44px] text-sm font-medium text-[var(--gov-link)] hover:underline underline-offset-4"
      onClick={(event) => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        onNavigatePath(path);
      }}
    >
      {label}
    </a>
  );

  return (
    <div className="space-y-9 sm:space-y-11">
      {/* 1. Authoritative Typographic Header Band (Compact so full Service Desk + Booking lands above the fold) */}
      <section className="gov-page-rule pb-4 sm:pb-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-[64ch]">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--gov-primary-soft-fg)]">
              {t.heroEyebrow}
            </p>
            <h1 className="text-[1.625rem] sm:text-[2.125rem] font-semibold tracking-tight leading-[1.16] text-balance text-[var(--gov-text)]">
              {t.heroTitle}
            </h1>
            <p className="text-sm sm:text-[0.9375rem] leading-relaxed text-[var(--gov-muted)]">{t.heroDesc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button
              className="gov-contrast-action min-h-[44px] px-4"
              size="lg"
              onClick={() => onNavigate("components")}
            >
              {t.ctaExploreComponents}
            </Button>
            <Button
              className="min-h-[44px] px-4"
              size="lg"
              variant="outline"
              onClick={() => onNavigate("blocks")}
            >
              {t.ctaBlocks}
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Live Interactive Service Desk — Search -> Need -> Checklist + Status + Integrated AppointmentBooking */}
      <section aria-labelledby="service-desk-heading" className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <h2 id="service-desk-heading" className="text-base sm:text-lg font-semibold tracking-tight text-[var(--gov-text)]">
            {vi ? "Danh mục thủ tục mẫu và lịch hẹn tại quầy" : "Sample procedures and counter booking"}
          </h2>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Input
              id="procedure-search"
              aria-label={vi ? "Tìm thủ tục mẫu theo tên hoặc mã" : "Search sample procedures by name or code"}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={vi ? "Tìm thủ tục theo tên hoặc mã..." : "Search procedure by name or code..."}
              className="w-full md:w-72 min-h-[44px]"
            />
            {query.trim() !== "" && (
              <Button variant="outline" className="min-h-[44px] shrink-0" onClick={() => setQuery("")}>
                {vi ? "Xóa lọc" : "Clear"}
              </Button>
            )}
          </div>
        </div>

        <div className="border-y border-[var(--gov-border)] bg-[var(--gov-surface)]">
          {filteredProcedures.length === 0 ? (
            <div className="p-6">
              <EmptyState
                title={vi ? "Không tìm thấy thủ tục mẫu phù hợp" : "No matching sample procedure"}
                description={
                  vi
                    ? "Bản minh họa chỉ có 4 thủ tục hữu hạn (văn bằng, cư trú, thẻ sinh viên, lưu trữ NĐ30). Đặt lại để xem đầy đủ."
                    : "This demo includes 4 finite sample procedures (diploma, residence, student ID, Decree 30 archive). Reset to view all."
                }
                action={
                  <Button variant="outline" className="min-h-[44px]" onClick={() => setQuery("")}>
                    {vi ? "Hiển thị cả 4 thủ tục mẫu" : "Show all 4 sample procedures"}
                  </Button>
                }
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
              {/* Left Column: Searchable Need Directory */}
              <div
                role="region"
                aria-label={vi ? "Danh mục thủ tục mẫu" : "Sample procedure directory"}
                className="border-b lg:border-b-0 lg:border-r border-[var(--gov-border)] divide-y divide-[var(--gov-border)]"
              >
                <div className="px-4 py-2 bg-[var(--gov-header-bg)] text-xs font-semibold uppercase tracking-[0.06em] text-[var(--gov-muted)] flex items-center justify-between">
                  <span>{vi ? "Chọn nhu cầu" : "Choose a need"}</span>
                  <span className="gov-tabular">
                    {filteredProcedures.length} / {SAMPLE_PROCEDURES.length}
                  </span>
                </div>
                {filteredProcedures.map((proc) => {
                  const isSelected = proc.id === activeProc.id;
                  return (
                    <button
                      key={proc.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(proc.id)}
                      className="gov-proc-row w-full text-left px-4 py-3 min-h-[44px] cursor-pointer flex flex-col gap-0.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--gov-muted)]">
                        <span className="font-mono gov-tabular font-semibold text-[var(--gov-text)]">
                          {proc.code}
                        </span>
                        <span>{vi ? proc.slaVi : proc.slaEn}</span>
                      </div>
                      <span className="text-sm font-semibold text-[var(--gov-text)] leading-snug">
                        {vi ? proc.titleVi : proc.titleEn}
                      </span>
                      <span className="text-xs text-[var(--gov-muted)]">
                        {vi ? proc.domainVi : proc.domainEn} · {vi ? proc.counterVi : proc.counterEn}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Integrated Procedure Details + Status + AppointmentBooking (all visible above fold on 1440x900) */}
              <div className="min-w-0 p-4 sm:p-6 space-y-5">
                {/* Active procedure heading & single authoritative status */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--gov-muted)]">
                        <span className="font-mono font-semibold text-[var(--gov-text)] gov-tabular">
                          {activeProc.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{vi ? activeProc.domainVi : activeProc.domainEn}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[var(--gov-text)]">
                        {vi ? activeProc.titleVi : activeProc.titleEn}
                      </h3>
                      <p className="text-sm text-[var(--gov-muted)] leading-relaxed max-w-[64ch]">
                        {vi ? activeProc.summaryVi : activeProc.summaryEn}
                      </p>
                    </div>
                    <StatusDot
                      status={liveDotStatus}
                      label={liveStatusLabel}
                      className="shrink-0 mt-0.5"
                    />
                  </div>

                  <div className="border-t border-[var(--gov-border)] pt-2">
                    <DescriptionList
                      columns={3}
                      compact
                      divided={false}
                      items={[
                        {
                          label: vi ? "Đơn vị thụ lý mẫu" : "Sample office",
                          value: vi ? activeProc.officeVi : activeProc.officeEn,
                        },
                        {
                          label: vi ? "Thời hạn giải quyết" : "Processing time",
                          value: vi ? activeProc.slaVi : activeProc.slaEn,
                        },
                        {
                          label: vi ? "Lệ phí minh họa" : "Sample fee",
                          value: vi ? activeProc.feeVi : activeProc.feeEn,
                          mono: true,
                        },
                      ]}
                    />
                  </div>
                </div>

                {/* Operational 2-column split: Checklist + Sample Status | Integrated AppointmentBooking */}
                <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-6 border-t border-[var(--gov-border)] pt-5">
                  <div className="space-y-4 min-w-0">
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-[var(--gov-text)]">
                        {vi ? "Giấy tờ cần chuẩn bị" : "What you need to prepare"}
                      </h4>
                      <ol className="space-y-1.5 text-sm text-[var(--gov-text)]">
                        {(vi ? activeProc.docsVi : activeProc.docsEn).map((doc, idx) => (
                          <li key={doc} className="flex items-start gap-2 leading-snug">
                            <span className="font-mono text-xs font-semibold text-[var(--gov-muted)] gov-tabular mt-0.5 shrink-0">
                              0{idx + 1}
                            </span>
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="border-t border-[var(--gov-border)] pt-3.5 space-y-2">
                      <Progress
                        value={liveProgress}
                        label={vi ? `Trạng thái hồ sơ mẫu ${sampleCode.trim().toUpperCase() || activeProc.code}` : `Sample dossier ${sampleCode.trim().toUpperCase() || activeProc.code}`}
                      />
                      <p role="status" aria-live="polite" className="text-xs text-[var(--gov-muted)] leading-relaxed">
                        {liveStepHint}
                      </p>
                    </div>
                  </div>

                  {/* Integrated real AppointmentBooking right in the operational flow */}
                  <div className="gov-desk-booking min-w-0 border-t xl:border-t-0 xl:border-l border-[var(--gov-border)] pt-4 xl:pt-0 xl:pl-6 space-y-3">
                    <AppointmentBooking
                      key={activeProc.id}
                      locale={locale}
                      title={vi ? "Đặt giờ hẹn tại quầy" : "Book a counter visit"}
                      counterLabel={vi ? activeProc.counterVi : activeProc.counterEn}
                      dateLabel={activeProc.dateLabel}
                      slots={activeProc.slots}
                      onStateChange={(next) =>
                        setBookingByProc((prev) => ({
                          ...prev,
                          [activeProc.id]: next === null ? "cancelled" : next,
                        }))
                      }
                    />
                  </div>
                </div>

                {/* Fictional Sample Intake Validation (Validate -> ErrorSummary focus -> Fix -> Update status) */}
                <form
                  id="sample-intake-form"
                  onSubmit={handleValidateIntake}
                  noValidate
                  className="border-t border-[var(--gov-border)] pt-4 space-y-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[var(--gov-text)]">
                      {vi
                        ? "Kiểm tra phiếu đối chiếu mẫu (dữ liệu giả định)"
                        : "Verify sample intake slip (fictional data only)"}
                    </h4>
                    <span className="text-xs text-[var(--gov-muted)]">
                      {vi ? "Chạy cục bộ, không nhập CCCD/SĐT thật" : "Local demo only, no real personal info"}
                    </span>
                  </div>

                  {intakeErrors.length > 0 && (
                    <ErrorSummary
                      title={vi ? "Cần sửa thông tin phiếu mẫu" : "Fix sample intake details"}
                      errors={intakeErrors}
                    />
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)_auto] gap-3 items-end">
                    <div className="space-y-1 min-w-0">
                      <label htmlFor="sample-case-code" className="block text-xs font-medium text-[var(--gov-text)]">
                        {vi ? "Mã hồ sơ mẫu" : "Sample dossier code"}
                      </label>
                      <Input
                        id="sample-case-code"
                        value={sampleCode}
                        aria-invalid={intakeSubmitted && !codeValid}
                        onChange={(e) => {
                          setSampleCode(e.target.value);
                          setIntakeVerified(false);
                        }}
                        placeholder={activeProc.code}
                        className="font-mono gov-tabular min-h-[44px]"
                      />
                    </div>

                    <div className="space-y-1 min-w-0">
                      <label htmlFor="sample-case-note" className="block text-xs font-medium text-[var(--gov-text)]">
                        {vi ? "Ghi chú quầy mẫu" : "Sample counter note"}
                      </label>
                      <Input
                        id="sample-case-note"
                        value={sampleNote}
                        aria-invalid={intakeSubmitted && !noteValid}
                        onChange={(e) => {
                          setSampleNote(e.target.value);
                          setIntakeVerified(false);
                        }}
                        placeholder={defaultNote}
                        className="min-h-[44px]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button type="submit" variant="outline" className="min-h-[44px]">
                        {vi ? "Kiểm tra phiếu mẫu" : "Validate slip"}
                      </Button>
                      {(intakeSubmitted || sampleCode !== activeProc.code || sampleNote !== defaultNote) && (
                        <Button type="button" variant="ghost" className="min-h-[44px]" onClick={resetIntake}>
                          {vi ? "Đặt lại" : "Reset"}
                        </Button>
                      )}
                    </div>
                  </div>
                </form>

                {/* Direct documentation links for the live components shown above */}
                <div className="pt-2 border-t border-[var(--gov-border)] flex flex-wrap items-center gap-x-5 gap-y-1">
                  {docLink(
                    "/docs/appointment-booking",
                    vi ? "Xem mã ví dụ đặt lịch →" : "View booking example code →",
                  )}
                  {docLink(
                    "/docs/dossier-status-tracker",
                    vi ? "Tra cứu tiến độ hồ sơ →" : "Dossier status tracker →",
                  )}
                  {docLink("/docs/step-by-step", vi ? "Quy trình từng bước →" : "Step-by-step guide →")}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Five Institutional Themes — Editorial Specimen Ledger (Replaces 5 standing vertical cards) */}
      <section id="five-themes-cards" aria-labelledby="themes-ledger-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="themes-ledger-heading" className="text-lg font-semibold tracking-tight text-[var(--gov-text)]">
            {t.fiveThemesHeading}
          </h2>
          <p className="text-sm text-[var(--gov-muted)] max-w-[68ch]">{t.fiveThemesSub}</p>
        </div>

        <div className="border-y border-[var(--gov-border)] divide-y divide-[var(--gov-border)]">
          {GOV_THEMES.map((id) => {
            const meta = GOV_THEME_META[id];
            const spec = THEME_LEDGER_META[id];
            const active = id === theme;
            return (
              <GovProvider key={id} theme={id} mode={mode} target="self" className="gov-scoped-stage">
                <div className="px-4 sm:px-5 py-3.5 grid grid-cols-1 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)_auto] items-center gap-3 sm:gap-5">
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-semibold text-[var(--gov-muted)] gov-tabular shrink-0">
                      {spec.index}
                    </span>
                    <div className="min-w-0">
                      <div
                        className="text-base font-semibold text-[var(--gov-text)] leading-snug"
                        style={{ fontFamily: "var(--gov-font-heading)" }}
                      >
                        {vi ? meta.labelVi : meta.labelEn}
                      </div>
                      <div className="text-xs text-[var(--gov-muted)]">{vi ? spec.sampleVi : spec.sampleEn}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0 text-sm">
                    <span className="font-mono text-xs font-semibold gov-tabular px-2 py-0.5 border border-[var(--gov-border-strong)] rounded-[var(--gov-radius-sm)] bg-[var(--gov-surface)] text-[var(--gov-text)] shrink-0">
                      {spec.sampleCode}
                    </span>
                    <span className="text-[var(--gov-muted)] text-xs sm:text-sm leading-relaxed">
                      {vi ? spec.traitVi : spec.traitEn}
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTheme(id)}
                    className={`min-h-[44px] px-4 text-sm font-semibold rounded-[var(--gov-radius-control)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] shrink-0 ${
                      active
                        ? "gov-btn-primary gov-contrast-action"
                        : "bg-[var(--gov-surface)] text-[var(--gov-text)] border border-[var(--gov-border-strong)] hover:bg-[var(--gov-surface-alt)]"
                    }`}
                  >
                    {active ? `✓ ${t.applyTheme}` : t.selectTheme}
                  </button>
                </div>
              </GovProvider>
            );
          })}
        </div>
      </section>

      {/* 4. Popular Institutional Specimens — Rule-Divided Directory (Not Card Wall) */}
      <section aria-labelledby="featured-specimens-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="featured-specimens-heading" className="text-lg font-semibold tracking-tight text-[var(--gov-text)]">
            {vi ? "Các mẫu nghiệp vụ tiêu biểu" : "Featured public-sector specimens"}
          </h2>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {docLink("/studios", vi ? "3 Xưởng tương tác →" : "3 Interactive studios →")}
            {docLink("/templates", vi ? "3 Mẫu ứng dụng →" : "3 Full app templates →")}
          </div>
        </div>

        <div className="border-y border-[var(--gov-border)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--gov-border)]">
          {FEATURED_DESTINATIONS.map((item) => (
            <div key={item.slug} className="py-4 md:px-5 md:first:pl-0 md:last:pr-0 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <span className="font-mono text-xs font-semibold text-[var(--gov-primary-soft-fg)] gov-tabular">
                  {item.code}
                </span>
                <h3 className="text-base font-semibold text-[var(--gov-text)]">
                  {vi ? item.titleVi : item.titleEn}
                </h3>
                <p className="text-sm text-[var(--gov-muted)] leading-relaxed">
                  {vi ? item.descVi : item.descEn}
                </p>
              </div>
              <div>{docLink(`/docs/${item.slug}`, vi ? "Mở tài liệu & xem trực tiếp →" : "Open docs & live preview →")}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Developer & Registry Band */}
      <section
        aria-labelledby="developers-heading"
        className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] gap-6 border-t border-[var(--gov-border)] pt-7 items-start"
      >
        <div className="space-y-3">
          <h2 id="developers-heading" className="text-lg font-semibold tracking-tight text-[var(--gov-text)]">
            {vi ? "Dành cho lập trình viên" : "For developers"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--gov-muted)] max-w-[60ch]">
            {vi
              ? `${ALL_SHOWCASE_ITEMS.length} mục registry gồm ${foundations} mục nền tảng (CSS, provider và bộ ${GOV_ICON_NAMES.length} biểu tượng), ${count("ui") - foundations} thành phần UI, ${count("block")} khối nghiệp vụ, ${count("studio")} xưởng và ${count("template")} mẫu ứng dụng.`
              : `${ALL_SHOWCASE_ITEMS.length} registry items: ${foundations} foundations (CSS, provider and ${GOV_ICON_NAMES.length} icons), ${count("ui") - foundations} UI controls, ${count("block")} service blocks, ${count("studio")} studios and ${count("template")} app templates.`}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {docLink("/components", vi ? "Danh mục thành phần" : "Component catalog")}
            {docLink("/icons", vi ? `${GOV_ICON_NAMES.length} Biểu tượng` : `${GOV_ICON_NAMES.length} Icons`)}
            {docLink("/skills", "AI & MCP")}
            {docLink("/releases", vi ? "Ghi chú phát hành" : "Release notes")}
          </div>
        </div>
        <CodeBlock
          title="shadcn"
          language="bash"
          wrap
          copyLabel={t.copyCli}
          copiedLabel={t.copied}
          code="npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json"
        />
      </section>
    </div>
  );
}
