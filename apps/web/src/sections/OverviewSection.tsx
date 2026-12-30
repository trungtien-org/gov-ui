import * as React from "react";
import {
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
  shortTitleVi: string;
  shortTitleEn: string;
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

interface ProcedureBookingState {
  time: string;
  confirmed: boolean;
  bookedCode?: string;
}

interface ProcedureIntakeState {
  code: string;
  note: string;
  submitted: boolean;
  verified: boolean;
}

const SAMPLE_PROCEDURES: SampleProcedure[] = [
  {
    id: "diploma-copy",
    code: "HS-042",
    domainVi: "Học vụ đại học",
    domainEn: "University records",
    titleVi: "Hẹn nhận bản sao văn bằng",
    titleEn: "Collect a diploma copy",
    shortTitleVi: "Bản sao văn bằng",
    shortTitleEn: "Diploma copy",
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
    dotStatus: "processing",
    statusLabelVi: "Đang chờ nhận tại quầy",
    statusLabelEn: "Ready for counter pickup",
    stepHintVi: "Hồ sơ mẫu HS-042 đã đối chiếu sổ gốc (mốc mẫu 75%), sẵn sàng trả kết quả tại quầy.",
    stepHintEn: "Sample case HS-042 is verified against the ledger (75% sample milestone) and ready at the desk.",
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
    shortTitleVi: "Xác nhận cư trú CT07",
    shortTitleEn: "Residence CT07",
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
    dotStatus: "completed",
    statusLabelVi: "Đã có kết quả ký số Demo-CA",
    statusLabelEn: "Signed with Demo-CA",
    stepHintVi: "Hồ sơ mẫu HS-108 đã hoàn tất ký số điện tử (mốc mẫu 100%); chỉ cần đặt hẹn nếu nhận thêm bản giấy.",
    stepHintEn: "Sample case HS-108 is digitally signed (100% sample milestone); book a desk slot only for a paper copy.",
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
    shortTitleVi: "Cấp lại thẻ sinh viên",
    shortTitleEn: "Student ID card",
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
    dotStatus: "supplement",
    statusLabelVi: "Đang in phôi thẻ mẫu",
    statusLabelEn: "Printing sample card",
    stepHintVi: "Hồ sơ mẫu SV-215 đang ở công đoạn in phôi (mốc mẫu 60%); dự kiến trả thẻ từ sáng 15/05/2027.",
    stepHintEn: "Sample request SV-215 is in card production (60% sample milestone); desk pickup opens on 15/05/2027.",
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
    shortTitleVi: "Trích lục lưu trữ NĐ30",
    shortTitleEn: "Decree 30 extract",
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
    dotStatus: "processing",
    statusLabelVi: "Đang đối chiếu sổ đăng ký",
    statusLabelEn: "Checking archival ledger",
    stepHintVi: "Yêu cầu mẫu LT-089 đang được cán bộ văn thư kiểm tra bản gốc số 428/QĐ-MẪU (mốc mẫu 40%).",
    stepHintEn: "Sample request LT-089 is being matched against archived decision 428/QD-MAU (40% sample milestone).",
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

function prefersReducedMotion() {
  return (
    document.documentElement.getAttribute("data-gov-reduced-motion") === "true" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

const count = (kind: string) => ALL_SHOWCASE_ITEMS.filter((item) => item.kind === kind).length;
const foundations = ALL_SHOWCASE_ITEMS.filter((item) => item.groupEn === "Foundation").length;

/**
 * Demo-layer counter scheduler keeping AppointmentBooking's public API untouched.
 * Preserves per-procedure state (A -> B -> A without leakage), civic-aaa contrast
 * class (.gov-appointment-action), and keyboard focus restoration on change & cancel.
 */
function ProcedureCounterBooking({
  locale,
  procedure,
  state,
  onSelectSlot,
  onToggleConfirm,
  onCancel,
}: {
  locale: Locale;
  procedure: SampleProcedure;
  state: ProcedureBookingState | "cancelled" | undefined;
  onSelectSlot: (time: string) => void;
  onToggleConfirm: () => void;
  onCancel: () => void;
}) {
  const vi = locale === "vi";
  const group = React.useId();
  const booking = state && state !== "cancelled" ? state : undefined;
  const cancelled = state === "cancelled";
  const firstAvailableTime = procedure.slots.find((slot) => !slot.full)?.time;
  const chosenSlot = React.useRef<HTMLInputElement | null>(null);
  const firstSlot = React.useRef<HTMLInputElement | null>(null);
  const focusTarget = React.useRef<"chosen" | "first" | null>(null);

  React.useLayoutEffect(() => {
    if (focusTarget.current === "chosen") chosenSlot.current?.focus();
    if (focusTarget.current === "first") firstSlot.current?.focus();
    focusTarget.current = null;
  }, [state]);

  return (
    <div className="space-y-3.5 text-sm">
      <div>
        <h4 className="text-base font-semibold text-[var(--gov-text)]">
          {vi ? "Đặt giờ hẹn tại quầy" : "Book a counter visit"}
        </h4>
        <p className="mt-0.5 text-xs text-[var(--gov-muted)]">
          {vi ? procedure.counterVi : procedure.counterEn} · {procedure.dateLabel}
        </p>
      </div>

      <fieldset className="min-w-0" disabled={booking?.confirmed}>
        <legend className="mb-2 font-medium">{vi ? "Chọn giờ đến" : "Choose a time"}</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {procedure.slots.map(({ time, full }) => (
            <label
              key={time}
              className="flex flex-wrap justify-center items-center gap-1 min-h-[44px] px-1 py-2 rounded-[var(--gov-radius-control)] border border-[var(--gov-border-strong)] has-checked:border-[var(--gov-primary)] has-checked:bg-[var(--gov-primary-soft)] has-checked:text-[var(--gov-primary-soft-fg)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--gov-text)] has-disabled:cursor-default cursor-pointer"
            >
              <input
                ref={(el) => {
                  if (booking?.time === time) chosenSlot.current = el;
                  if (firstAvailableTime === time) firstSlot.current = el;
                }}
                type="radio"
                name={group}
                value={time}
                disabled={full}
                checked={booking?.time === time}
                onChange={() => onSelectSlot(time)}
              />
              <span className="gov-tabular">{time}</span>
              {booking?.time === time && (
                <span aria-hidden="true" className="font-bold">
                  ✓
                </span>
              )}
              {full && <span className="text-xs font-semibold">({vi ? "Đầy" : "Full"})</span>}
            </label>
          ))}
        </div>
      </fieldset>

      <p role="status" aria-atomic="true" className="text-xs text-[var(--gov-muted)] leading-relaxed">
        {booking?.confirmed
          ? `${vi ? "Đã xác nhận. Lịch mẫu" : "Confirmed. Sample appointment"}: ${booking.time} · ${procedure.dateLabel}${booking.bookedCode ? ` (${vi ? "Mã hẹn" : "Booked code"}: ${booking.bookedCode})` : ""}`
          : cancelled
            ? vi
              ? "Đã hủy lịch mẫu. Chọn khung giờ khác nếu cần."
              : "Sample appointment cancelled. Choose another time if needed."
            : vi
              ? "Chỉ minh họa cục bộ, không gửi yêu cầu đặt lịch."
              : "Local demo only. No booking will be sent."}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          className="gov-appointment-action min-h-[44px] max-w-full h-auto whitespace-normal py-1"
          disabled={!booking}
          onClick={() => {
            if (!booking) return;
            focusTarget.current = booking.confirmed ? "chosen" : null;
            onToggleConfirm();
          }}
        >
          {booking?.confirmed ? (vi ? "Đổi giờ" : "Change time") : vi ? "Xác nhận giờ hẹn" : "Confirm time"}
        </Button>
        {booking?.confirmed && (
          <Button
            variant="outline"
            className="min-h-[44px] max-w-full h-auto whitespace-normal py-1"
            onClick={() => {
              focusTarget.current = "first";
              onCancel();
            }}
          >
            {vi ? "Hủy lịch mẫu" : "Cancel booking"}
          </Button>
        )}
      </div>
    </div>
  );
}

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
    Record<string, ProcedureBookingState | "cancelled" | undefined>
  >({});
  const [intakeByProc, setIntakeByProc] = React.useState<Record<string, ProcedureIntakeState>>({});
  const detailPanelRef = React.useRef<HTMLDivElement>(null);
  const detailHeadingRef = React.useRef<HTMLHeadingElement>(null);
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
  const currentIntake: ProcedureIntakeState = intakeByProc[activeProc.id] ?? {
    code: activeProc.code,
    note: defaultNote,
    submitted: false,
    verified: false,
  };

  const updateIntake = (patch: Partial<ProcedureIntakeState>) => {
    setIntakeByProc((prev) => ({
      ...prev,
      [activeProc.id]: {
        ...(prev[activeProc.id] ?? {
          code: activeProc.code,
          note: defaultNote,
          submitted: false,
          verified: false,
        }),
        ...patch,
      },
    }));
  };

  const codeValid = /^[A-Z]{2}-\d{3}$/.test(currentIntake.code.trim().toUpperCase());
  const noteValid = currentIntake.note.trim().length >= 4;
  const intakeErrors = currentIntake.submitted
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
    updateIntake({ submitted: true, verified: codeValid && noteValid });
  };

  const resetIntake = () => {
    setIntakeByProc((prev) => {
      const next = { ...prev };
      delete next[activeProc.id];
      return next;
    });
  };

  /**
   * Explicit user click on a procedure row (even if already selected):
   * brings the detail pane into view & moves keyboard focus on narrow screens
   * while respecting reduced motion. Never triggered while typing search query.
   */
  const handleExplicitSelect = (procId: string) => {
    setSelectedId(procId);
    if (window.innerWidth < 1024 && detailPanelRef.current) {
      detailPanelRef.current.scrollIntoView({
        block: "start",
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
    detailHeadingRef.current?.focus({ preventScroll: true });
  };

  const handleBackToDirectory = () => {
    const target = document.getElementById(`proc-row-${activeProc.id}`);
    if (!target) return;
    target.scrollIntoView({
      block: "nearest",
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    target.focus({ preventScroll: true });
  };

  const activeBooking = bookingByProc[activeProc.id];
  const isConfirmedBooking = Boolean(activeBooking && activeBooking !== "cancelled" && activeBooking.confirmed);
  const isSelectingBooking = Boolean(activeBooking && activeBooking !== "cancelled" && !activeBooking.confirmed);
  const isCancelledBooking = activeBooking === "cancelled";

  const bookingStatusDot: "completed" | "processing" | "supplement" | "neutral" = isConfirmedBooking
    ? "completed"
    : isSelectingBooking
      ? "processing"
      : isCancelledBooking
        ? "supplement"
        : "neutral";

  const bookingStatusLabel =
    isConfirmedBooking && activeBooking && activeBooking !== "cancelled"
      ? vi
        ? `Đã giữ lịch mẫu ${activeBooking.time} · ${activeProc.dateLabel}${activeBooking.bookedCode ? ` (Mã hẹn: ${activeBooking.bookedCode})` : ""}`
        : `Sample slot held: ${activeBooking.time} · ${activeProc.dateLabel}${activeBooking.bookedCode ? ` (Booked code: ${activeBooking.bookedCode})` : ""}`
      : isSelectingBooking && activeBooking && activeBooking !== "cancelled"
        ? vi
          ? `Đang chọn giờ ${activeBooking.time} (chưa xác nhận)`
          : `Choosing ${activeBooking.time} (unconfirmed)`
        : isCancelledBooking
          ? vi
            ? "Đã hủy lịch hẹn mẫu"
            : "Sample booking cancelled"
          : vi
            ? "Chưa đặt lịch hẹn mẫu"
            : "No sample appointment yet";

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
      {/* 1. Authoritative Typographic Header Band */}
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

      {/* 2. Live Interactive Service Desk — Search -> Explicit Select -> Separate Dossier Progress & Booking Flow */}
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
              {/* Left Column / Compact Mobile 2x2 Directory */}
              <div
                role="region"
                aria-label={vi ? "Danh mục thủ tục mẫu" : "Sample procedure directory"}
                className="border-b lg:border-b-0 lg:border-r border-[var(--gov-border)]"
              >
                <div className="px-4 py-2 bg-[var(--gov-header-bg)] border-b border-[var(--gov-border)] text-xs font-semibold uppercase tracking-[0.06em] text-[var(--gov-muted)] flex items-center justify-between">
                  <span>{vi ? "Chọn nhu cầu" : "Choose a need"}</span>
                  <span className="gov-tabular">
                    {filteredProcedures.length} / {SAMPLE_PROCEDURES.length}
                  </span>
                </div>
                <div className="gov-proc-grid">
                  {filteredProcedures.map((proc) => {
                    const isSelected = proc.id === activeProc.id;
                    const procBooking = bookingByProc[proc.id];
                    const hasConfirmed = Boolean(
                      procBooking && procBooking !== "cancelled" && procBooking.confirmed,
                    );
                    return (
                      <button
                        key={proc.id}
                        id={`proc-row-${proc.id}`}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleExplicitSelect(proc.id)}
                        className="gov-proc-row w-full text-left px-3.5 lg:px-4 py-2.5 lg:py-3 min-h-[44px] cursor-pointer flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs text-[var(--gov-muted)]">
                          <span className="font-mono gov-tabular font-semibold text-[var(--gov-text)] whitespace-nowrap">
                            {proc.code}
                          </span>
                          <span className="hidden lg:inline truncate">{vi ? proc.slaVi : proc.slaEn}</span>
                        </div>
                        <span className="text-sm font-semibold text-[var(--gov-text)] leading-snug">
                          <span className="lg:hidden">{vi ? proc.shortTitleVi : proc.shortTitleEn}</span>
                          <span className="hidden lg:inline">{vi ? proc.titleVi : proc.titleEn}</span>
                        </span>
                        <span className="text-xs text-[var(--gov-muted)] truncate">
                          {hasConfirmed && procBooking && procBooking !== "cancelled" ? (
                            vi ? (
                              `Đã giữ ${procBooking.time}`
                            ) : (
                              `Held ${procBooking.time}`
                            )
                          ) : (
                            <>
                              <span className="hidden lg:inline">{vi ? proc.domainVi : proc.domainEn} · </span>
                              {vi ? proc.counterVi : proc.counterEn}
                            </>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Active Procedure Detail + Separated Dossier Progress vs Dynamic Booking Status */}
              <div
                id="procedure-detail-panel"
                ref={detailPanelRef}
                className="min-w-0 p-4 sm:p-6 space-y-5 scroll-mt-4"
              >
                {/* Procedure header + back-to-directory link for mobile/keyboard */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--gov-muted)]">
                        <span className="font-mono font-semibold text-[var(--gov-text)] gov-tabular">
                          {activeProc.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{vi ? activeProc.domainVi : activeProc.domainEn}</span>
                        <button
                          type="button"
                          onClick={handleBackToDirectory}
                          className="lg:hidden ml-auto inline-flex items-center min-h-[36px] text-xs font-medium text-[var(--gov-link)] underline underline-offset-4 cursor-pointer"
                        >
                          ← {vi ? "Quay lại danh sách" : "Back to list"}
                        </button>
                      </div>
                      <h3
                        id="procedure-detail-heading"
                        ref={detailHeadingRef}
                        tabIndex={-1}
                        className="text-lg sm:text-xl font-semibold tracking-tight text-[var(--gov-text)] focus:outline-none"
                      >
                        {vi ? activeProc.titleVi : activeProc.titleEn}
                      </h3>
                      <p className="text-sm text-[var(--gov-muted)] leading-relaxed max-w-[64ch]">
                        {vi ? activeProc.summaryVi : activeProc.summaryEn}
                      </p>
                    </div>
                    <StatusDot
                      status={bookingStatusDot}
                      label={bookingStatusLabel}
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

                {/* Operational 2-column split: Checklist + Static Sample Dossier Progress | Dynamic Counter Booking */}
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

                    {/* Strictly separated: Static Sample Dossier Progress (never faked by booking) */}
                    <div className="border-t border-[var(--gov-border)] pt-3.5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[var(--gov-text)]">
                          {vi ? `Tiến độ xử lý hồ sơ mẫu (${activeProc.code})` : `Sample dossier progress (${activeProc.code})`}
                        </span>
                        <StatusDot
                          status={activeProc.dotStatus}
                          size="sm"
                          label={vi ? activeProc.statusLabelVi : activeProc.statusLabelEn}
                        />
                      </div>
                      <Progress
                        value={activeProc.progress}
                        label={vi ? `Mốc xử lý hồ sơ mẫu ${activeProc.code}` : `Sample processing milestone ${activeProc.code}`}
                      />
                      <p className="text-xs text-[var(--gov-muted)] leading-relaxed">
                        {vi ? activeProc.stepHintVi : activeProc.stepHintEn}
                      </p>
                    </div>

                    {/* Dynamic booking & sample slip readout (separate from dossier processing progress) */}
                    <div
                      role="status"
                      aria-live="polite"
                      className="border-t border-[var(--gov-border)] pt-3 text-xs space-y-1 text-[var(--gov-muted)]"
                    >
                      <div>
                        <strong className="text-[var(--gov-text)]">
                          {vi ? "Trạng thái lịch hẹn động:" : "Live booking status:"}
                        </strong>{" "}
                        {bookingStatusLabel}
                      </div>
                      {currentIntake.verified && (
                        <div>
                          <strong className="text-[var(--gov-text)]">
                            {vi ? "Phiếu đối chiếu mẫu:" : "Sample intake slip:"}
                          </strong>{" "}
                          {vi
                            ? `Phiếu mẫu ${currentIntake.code.trim().toUpperCase()} hợp lệ (“${currentIntake.note.trim()}”)`
                            : `Sample slip ${currentIntake.code.trim().toUpperCase()} valid (“${currentIntake.note.trim()}”)`}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Integrated counter booking in demo layer (zero public API change on AppointmentBooking) */}
                  <div className="gov-desk-booking min-w-0 border-t xl:border-t-0 xl:border-l border-[var(--gov-border)] pt-4 xl:pt-0 xl:pl-6 space-y-3">
                    <ProcedureCounterBooking
                      key={activeProc.id}
                      locale={locale}
                      procedure={activeProc}
                      state={activeBooking}
                      onSelectSlot={(time) =>
                        setBookingByProc((prev) => ({
                          ...prev,
                          [activeProc.id]: { time, confirmed: false },
                        }))
                      }
                      onToggleConfirm={() =>
                        setBookingByProc((prev) => {
                          const cur = prev[activeProc.id];
                          if (!cur || cur === "cancelled") return prev;
                          const nextConfirmed = !cur.confirmed;
                          const snapshotCode =
                            currentIntake.verified && codeValid
                              ? currentIntake.code.trim().toUpperCase()
                              : activeProc.code;
                          return {
                            ...prev,
                            [activeProc.id]: {
                              ...cur,
                              confirmed: nextConfirmed,
                              bookedCode: nextConfirmed ? snapshotCode : cur.bookedCode,
                            },
                          };
                        })
                      }
                      onCancel={() =>
                        setBookingByProc((prev) => ({
                          ...prev,
                          [activeProc.id]: "cancelled",
                        }))
                      }
                    />
                  </div>
                </div>

                {/* Fictional Sample Intake Validation (Validate -> ErrorSummary focus -> Fix -> Isolated per procedure) */}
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
                        value={currentIntake.code}
                        aria-invalid={currentIntake.submitted && !codeValid}
                        onChange={(e) => updateIntake({ code: e.target.value, verified: false })}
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
                        value={currentIntake.note}
                        aria-invalid={currentIntake.submitted && !noteValid}
                        onChange={(e) => updateIntake({ note: e.target.value, verified: false })}
                        placeholder={defaultNote}
                        className="min-h-[44px]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button type="submit" variant="outline" className="min-h-[44px]">
                        {vi ? "Kiểm tra phiếu mẫu" : "Validate slip"}
                      </Button>
                      {(currentIntake.submitted ||
                        currentIntake.code !== activeProc.code ||
                        currentIntake.note !== defaultNote) && (
                        <Button type="button" variant="ghost" className="min-h-[44px]" onClick={resetIntake}>
                          {vi ? "Đặt lại" : "Reset"}
                        </Button>
                      )}
                    </div>
                  </div>
                </form>

                {/* Direct documentation links */}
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
                  <button
                    type="button"
                    onClick={handleBackToDirectory}
                    className="hidden lg:inline-flex items-center min-h-[44px] text-sm font-medium text-[var(--gov-muted)] hover:text-[var(--gov-text)] hover:underline underline-offset-4 cursor-pointer ml-auto"
                  >
                    ↑ {vi ? "Về dòng thủ tục đang chọn" : "Focus selected procedure"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Five Institutional Themes — Editorial Specimen Ledger */}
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

      {/* 4. Popular Institutional Specimens — Rule-Divided Directory */}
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
