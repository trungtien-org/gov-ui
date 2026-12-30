import * as React from "react";
import {
  AccessibilityIcon,
  ArchiveBoxIcon,
  Badge,
  Button,
  CodeBlock,
  GovEmblemIcon,
  GovIdentifier,
  GovProvider,
  OfficialSealIcon,
  SegmentedControl,
  StatBar,
  StatusDot,
  UniversityIcon,
  useGov,
  type GovTheme,
} from "@trungtien-org/gov-ui";
import { COPY, type Locale, type SectionId } from "../i18n";

export interface OverviewSectionProps {
  locale: Locale;
  onNavigate: (tab: SectionId) => void;
}

type PreviewTab = "dvc" | "uni" | "decree";

const HERO_DOSSIERS = [
  {
    code: "HS-2026-000123",
    titleVi: "Cấp bản sao bằng đại học từ sổ gốc",
    titleEn: "Certified university diploma copy",
    slaVi: "2 giờ còn lại",
    slaEn: "2h remaining",
    dotStatus: "completed" as const,
    statusVi: "Hoàn tất",
    statusEn: "Completed",
  },
  {
    code: "HS-2026-000139",
    titleVi: "Xác nhận sinh viên vay vốn ưu đãi",
    titleEn: "Student loan enrollment certificate",
    slaVi: "Trong ngày",
    slaEn: "Same day",
    dotStatus: "processing" as const,
    statusVi: "Đang xử lý",
    statusEn: "Processing",
  },
  {
    code: "HS-2026-000185",
    titleVi: "Chứng thực bản sao điện tử (SSO Mẫu)",
    titleEn: "E-certified document copy (SSO Demo)",
    slaVi: "Ưu tiên 4h",
    slaEn: "Priority 4h",
    dotStatus: "supplement" as const,
    statusVi: "Chờ bổ sung",
    statusEn: "Needs info",
  },
];

const HERO_COURSES = [
  { code: "INT3306", nameVi: "Phát triển ứng dụng Web", nameEn: "Web Application Dev", room: "304-GĐ2", slot: "T2 · 07:30", credits: 3 },
  { code: "INT3401", nameVi: "Trí tuệ nhân tạo ứng dụng", nameEn: "Applied Artificial Intelligence", room: "208-GĐ3", slot: "T4 · 09:30", credits: 3 },
  { code: "LAW2010", nameVi: "Pháp luật đại cương & Văn thư", nameEn: "Administrative Law & Records", room: "105-E3", slot: "T6 · 13:30", credits: 2 },
];

function HeroLivePreview({ locale }: { locale: Locale }) {
  const [previewTab, setPreviewTab] = React.useState<PreviewTab>("dvc");

  const tabs: Array<{ id: PreviewTab; labelVi: string; labelEn: string }> = [
    { id: "dvc", labelVi: "Dịch vụ công", labelEn: "Public Service" },
    { id: "uni", labelVi: "Đào tạo ĐH", labelEn: "University" },
    { id: "decree", labelVi: "Văn bản NĐ30", labelEn: "Decree 30" },
  ];

  return (
    <div className="gov-card overflow-hidden">
      {/* Quiet workspace preview bar with tactile SegmentedControl */}
      <div className="px-3.5 py-2 border-b border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl
          size="sm"
          ariaLabel={locale === "vi" ? "Xem trước giao diện" : "Live preview modes"}
          value={previewTab}
          onValueChange={(next) => setPreviewTab(next as PreviewTab)}
          options={tabs.map((item) => ({
            value: item.id,
            label: locale === "vi" ? item.labelVi : item.labelEn,
          }))}
        />
        <span className="text-[0.6875rem] font-mono text-[var(--gov-muted)] gov-tabular hidden sm:inline">
          {previewTab === "dvc"
            ? locale === "vi"
              ? "SLA 99,4%"
              : "SLA 99.4%"
            : previewTab === "uni"
              ? locale === "vi"
                ? "HK1 2026–2027"
                : "Term 1 2026–2027"
              : locale === "vi"
                ? "NĐ30/2020"
                : "Decree 30/2020"}
        </span>
      </div>

      {/* Preview Body — max 2 bordered surface layers (outer card + tonal inner rows) */}
      <div className="p-4 min-h-[244px] flex flex-col justify-between gap-3 bg-[var(--gov-surface)]">
        {previewTab === "dvc" && (
          <>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[0.8125rem] font-semibold text-[var(--gov-text)]">
                  {locale === "vi" ? "Hàng đợi tiếp nhận Một cửa" : "One-Stop Dossier Queue"}
                </div>
                <div className="text-[0.6875rem] text-[var(--gov-muted)] truncate">
                  {locale === "vi" ? "Cổng Dịch vụ công Minh họa · dvc-mau.example.vn" : "Example Public Service Portal · dvc-mau.example.vn"}
                </div>
              </div>
              <Badge size="sm" variant="primary" className="shrink-0">
                {locale === "vi" ? "3 hồ sơ" : "3 dossiers"}
              </Badge>
            </div>

            <div className="divide-y divide-[var(--gov-border)]/70 gov-concentric-inner bg-[var(--gov-surface-alt)]/45 overflow-hidden">
              {HERO_DOSSIERS.map((row) => (
                <div
                  key={row.code}
                  className="px-3 py-2.5 flex items-center justify-between gap-3 text-xs hover:bg-[var(--gov-surface-alt)] transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-[var(--gov-text)] truncate">
                      {locale === "vi" ? row.titleVi : row.titleEn}
                    </div>
                    <div className="text-[0.6875rem] font-mono text-[var(--gov-muted)] gov-tabular mt-0.5">
                      {row.code} · {locale === "vi" ? row.slaVi : row.slaEn}
                    </div>
                  </div>
                  <StatusDot
                    size="sm"
                    status={row.dotStatus}
                    pulse={row.dotStatus === "processing"}
                    label={locale === "vi" ? row.statusVi : row.statusEn}
                    className="shrink-0"
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {previewTab === "uni" && (
          <>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[0.8125rem] font-semibold text-[var(--gov-text)] truncate">
                  {locale === "vi" ? "Lê Hoàng Minh Anh · MHU-2026-001" : "Minh Anh Le (Sample) · MHU-2026-001"}
                </div>
                <div className="text-[0.6875rem] text-[var(--gov-muted)]">
                  {locale === "vi" ? "Khoa Công nghệ Thông tin · K67" : "Faculty of Information Technology · Cohort 67"}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[0.9375rem] font-semibold font-mono text-[var(--gov-text)] gov-tabular leading-none">
                  3.63
                </div>
                <div className="text-[0.6875rem] text-[var(--gov-muted)] mt-0.5">GPA / 4.00</div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[0.6875rem] text-[var(--gov-muted)] gov-tabular">
                <span>{locale === "vi" ? "Tiến độ tích lũy tín chỉ" : "Credit completion"}</span>
                <span className="font-mono font-medium text-[var(--gov-text)]">
                  {locale === "vi" ? "109 / 130 TC (84%)" : "109 / 130 cr (84%)"}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[var(--gov-surface-alt)] overflow-hidden">
                <div className="h-full w-[84%] rounded-full bg-[var(--gov-primary)]" />
              </div>
            </div>

            <div className="divide-y divide-[var(--gov-border)]/70 gov-concentric-inner bg-[var(--gov-surface-alt)]/45 overflow-hidden">
              {HERO_COURSES.map((c) => (
                <div key={c.code} className="px-3 py-2 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0 truncate">
                    <span className="font-mono text-[0.6875rem] text-[var(--gov-muted)] mr-2">{c.code}</span>
                    <span className="font-medium text-[var(--gov-text)]">
                      {locale === "vi" ? c.nameVi : c.nameEn}
                    </span>
                  </div>
                  <span className="font-mono text-[0.6875rem] text-[var(--gov-muted)] shrink-0 gov-tabular">
                    {locale === "vi" ? `${c.slot} · ${c.room}` : `${c.slot.replace("T2", "Mon").replace("T4", "Wed").replace("T6", "Fri")} · ${c.room}`}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {previewTab === "decree" && (
          <div className="flex-1 flex flex-col justify-between gap-3">
            <div className="gov-concentric-inner bg-[var(--gov-surface-alt)]/55 p-3.5 space-y-2.5">
              <div className="grid grid-cols-2 gap-3 text-center pb-2.5 border-b border-[var(--gov-border)]">
                <div>
                  <div className="text-[0.625rem] uppercase tracking-wide text-[var(--gov-muted)]">
                    {locale === "vi" ? "TRƯỜNG ĐẠI HỌC MINH HỌA (MHU)" : "EXAMPLE UNIVERSITY (MHU)"}
                  </div>
                  <div className="text-[0.6875rem] font-mono text-[var(--gov-text)] mt-0.5 gov-tabular">
                    {locale === "vi" ? "Số: 428/QĐ-MHU" : "No: 428/QD-MHU"}
                  </div>
                </div>
                <div>
                  <div className="text-[0.625rem] font-semibold uppercase text-[var(--gov-text)]">
                    {locale === "vi" ? "CỘNG HÒA XHCN VIỆT NAM" : "DECREE 30 HEADER FORMAT"}
                  </div>
                  <div className="text-[0.625rem] text-[var(--gov-muted)] mt-0.5">
                    {locale === "vi" ? "Độc lập - Tự do - Hạnh phúc" : "Official National Motto Layout"}
                  </div>
                </div>
              </div>
              <div className="text-center space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wide text-[var(--gov-text)]">
                  {locale === "vi" ? "QUYẾT ĐỊNH" : "DECISION (SAMPLE)"}
                </div>
                <p className="text-xs text-[var(--gov-muted)] leading-snug">
                  {locale === "vi"
                    ? "Về việc ban hành Quy chuẩn Giao diện Dịch vụ công và Cổng thông tin Đào tạo số"
                    : "Promulgating UI standards for Public Service & University Digital Portals"}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-[var(--gov-radius-control)] bg-[var(--gov-danger-soft)] text-[var(--gov-danger-fg)] text-[0.6875rem]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <OfficialSealIcon size={14} className="text-[var(--gov-danger)] shrink-0" />
                <span>
                  {locale === "vi"
                    ? "Ký số CA mẫu · Demo-CA (Minh họa UI)"
                    : "Sample CA Signature · Demo-CA (UI Demo)"}
                </span>
              </span>
              <span className="font-mono gov-tabular shrink-0">29/12/2026</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface ThemeCardSpec {
  id: GovTheme;
  code: string;
  tag: string;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
}

const THEME_CARDS: ThemeCardSpec[] = [
  {
    id: "gov-portal",
    code: "01",
    tag: "DVC4",
    titleVi: "Cổng Dịch vụ công",
    titleEn: "Government Portal",
    descVi: "Giấy trắng ấm OKLCH, viền mảnh trung tính, một màu nhấn đỏ son trang trọng.",
    descEn: "Warm white OKLCH paper, neutral hairlines, single authoritative crimson accent.",
  },
  {
    id: "university",
    code: "02",
    tag: "MHU",
    titleVi: "Cổng Đại học",
    titleEn: "University Portal",
    descVi: "Nền lam lạnh tinh khiết, bo góc 12px thoáng đãng, điểm nhấn xanh học thuật.",
    descEn: "Crisp cool alabaster canvas, airy 12px corners, refined academic cobalt accent.",
  },
  {
    id: "admin-ops",
    code: "03",
    tag: "QLVB",
    titleVi: "Quản trị Nội bộ",
    titleEn: "Admin Operations",
    descVi: "Mật độ cao (dòng bảng 32px, nút 28px), nền slate phẳng, 0 bóng đổ thừa.",
    descEn: "High-density workbench (32px rows, 28px controls), cool flat slate, zero shadows.",
  },
  {
    id: "civic-aaa",
    code: "04",
    tag: "AAA",
    titleVi: "Tiếp cận Tối đa",
    titleEn: "Civic WCAG AAA",
    descVi: "Đơn sắc 19.6:1, góc 0–2px, viền đen 2px, nút xanh GOV.UK & focus vàng.",
    descEn: "Monochrome 19.6:1 contrast, 0–2px corners, 2px ink edge, GOV.UK green & yellow focus.",
  },
  {
    id: "decree-doc",
    code: "05",
    tag: "NĐ30 A4",
    titleVi: "Văn bản Pháp quy",
    titleEn: "Decree 30 A4",
    descVi: "Nền đá vôi ấm kiểu archival, tiêu đề Source Serif 4, kẻ mảnh & dấu đỏ CA tiết chế.",
    descEn: "Warm limestone archival desk, Source Serif 4 headings, fine rules & subtle CA seal.",
  },
];

export function OverviewSection({ locale, onNavigate }: OverviewSectionProps) {
  const { theme, setTheme, mode } = useGov();
  const [copiedInstall, setCopiedInstall] = React.useState(false);
  const t = COPY[locale];

  const installCmd =
    "npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json";

  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText(installCmd);
    } catch {
      // ignore in headless browsers
    }
    setCopiedInstall(true);
    window.setTimeout(() => setCopiedInstall(false), 1600);
  };

  return (
    <div className="space-y-12">
      {/* Quiet, High-Craft Product Hero (No heavy outer box) */}
      <section className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-1">
        <div className="lg:col-span-6 space-y-5 min-w-0">
          <div className="inline-flex items-start gap-2 text-xs font-medium text-[var(--gov-muted)]">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--gov-primary)] shrink-0"
            />
            <span>{t.heroEyebrow}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-[1.75rem] sm:text-[2.125rem] font-semibold tracking-tight leading-[1.16] text-[var(--gov-text)]">
              {t.heroTitle}
            </h1>
            <p className="text-sm text-[var(--gov-muted)] leading-relaxed max-w-[52ch]">
              {t.heroDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary" size="lg" onClick={() => onNavigate("components")}>
              {t.ctaExploreComponents}
            </Button>
            <Button variant="outline" size="lg" onClick={() => onNavigate("studios")}>
              {t.ctaOpenStudio}
            </Button>
          </div>

          <div className="flex sm:inline-flex items-center gap-2 w-full sm:w-auto max-w-full min-w-0 h-8 pl-3 pr-1 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-xs">
            <code
              title={installCmd}
              className="font-mono text-[var(--gov-text)] truncate min-w-0 flex-1 select-all"
            >
              npx shadcn@latest add .../r/gov-provider.json
            </code>
            <button
              type="button"
              onClick={copyInstall}
              className="h-6 px-2 text-[0.6875rem] font-medium shrink-0 rounded-[var(--gov-radius-sm)] text-[var(--gov-muted)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
            >
              {copiedInstall ? t.copied : t.copyCli}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 min-w-0">
          <HeroLivePreview locale={locale} />
        </div>
      </section>

      {/* THE 5 INSTITUTIONAL THEME COMPARISON CARDS — Quiet OKLCH Materiality */}
      <section id="five-themes-cards" className="space-y-4 scroll-mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-[1.1875rem] sm:text-[1.3125rem] font-semibold tracking-tight text-[var(--gov-text)]">
              {t.fiveThemesHeading}
            </h2>
            <p className="text-[0.8125rem] text-[var(--gov-muted)] max-w-[68ch]">
              {t.fiveThemesSub}
            </p>
          </div>
          <span className="text-xs font-mono text-[var(--gov-muted)]">
            data-gov-theme=&quot;{theme}&quot;
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3.5 items-stretch">
          {THEME_CARDS.map((card) => {
            const active = theme === card.id;
            return (
              <GovProvider
                key={card.id}
                target="self"
                theme={card.id}
                mode={mode}
                className="rounded-[calc(var(--gov-radius)+6px)] p-2 flex"
              >
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTheme(card.id)}
                  className={`gov-card w-full text-left flex flex-col justify-between overflow-hidden cursor-pointer transition-[border-color,box-shadow] duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] ${
                    active ? "ring-2 ring-[var(--gov-primary)] ring-offset-1 ring-offset-[var(--gov-bg)]" : ""
                  }`}
                >
                  <div className="w-full">
                    {/* Quiet specimen header */}
                    <div
                      className={`px-3.5 py-2.5 border-b border-[var(--gov-border)] flex items-center justify-between gap-2 ${
                        card.id === "gov-portal" ? "gov-official-strip" : ""
                      } ${card.id === "decree-doc" ? "gov-decree-rule" : ""}`}
                    >
                      <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] font-medium text-[var(--gov-muted)]">
                        {card.id === "gov-portal" && (
                          <GovEmblemIcon size={13} className="text-[var(--gov-primary)] shrink-0" />
                        )}
                        {card.id === "university" && (
                          <UniversityIcon size={13} className="text-[var(--gov-primary)] shrink-0" />
                        )}
                        {card.id === "admin-ops" && (
                          <ArchiveBoxIcon size={13} className="text-[var(--gov-primary)] shrink-0" />
                        )}
                        {card.id === "civic-aaa" && (
                          <AccessibilityIcon size={13} className="text-[var(--gov-primary)] shrink-0" />
                        )}
                        {card.id === "decree-doc" && (
                          <OfficialSealIcon size={13} className="text-[var(--gov-accent)] shrink-0" />
                        )}
                        <span>{card.code}</span>
                      </span>
                      <span className="font-mono text-[0.625rem] font-medium px-1.5 py-0.5 rounded-[var(--gov-radius-sm)] bg-[var(--gov-surface-alt)] text-[var(--gov-muted)]">
                        {card.tag}
                      </span>
                    </div>

                    {/* Specimen body */}
                    <div className="p-3.5 space-y-2.5">
                      <h3 className="text-sm font-semibold tracking-tight text-[var(--gov-text)] leading-snug">
                        {locale === "vi" ? card.titleVi : card.titleEn}
                      </h3>
                      <p className="text-xs text-[var(--gov-muted)] leading-relaxed">
                        {locale === "vi" ? card.descVi : card.descEn}
                      </p>

                      {/* Authentic miniature specimen unique to each theme (tonal, no nested borders) */}
                      {card.id === "gov-portal" && (
                        <div className="gov-concentric-inner bg-[var(--gov-surface-alt)] px-2.5 py-2 text-[0.6875rem] space-y-1 gov-tabular">
                          <div className="flex justify-between gap-2">
                            <span className="text-[var(--gov-muted)]">
                              {locale === "vi" ? "Hồ sơ" : "Dossier"}
                            </span>
                            <span className="font-mono font-medium text-[var(--gov-text)]">HS-000123</span>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[var(--gov-muted)]">
                              {locale === "vi" ? "Đúng hạn" : "On time"}
                            </span>
                            <span className="font-mono font-medium text-[var(--gov-success-fg)]">
                              {locale === "vi" ? "99,4%" : "99.4%"}
                            </span>
                          </div>
                        </div>
                      )}

                      {card.id === "university" && (
                        <div className="gov-concentric-inner bg-[var(--gov-surface-alt)] px-2.5 py-2 space-y-1.5 text-[0.6875rem] gov-tabular">
                          <div className="flex justify-between gap-2">
                            <span className="text-[var(--gov-muted)]">
                              {locale === "vi" ? "109/130 TC" : "109/130 cr"}
                            </span>
                            <span className="font-mono font-medium text-[var(--gov-primary-soft-fg)]">GPA 3.63</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[var(--gov-border)] overflow-hidden">
                            <div className="h-full w-[84%] bg-[var(--gov-primary)]" />
                          </div>
                        </div>
                      )}

                      {card.id === "admin-ops" && (
                        <div className="gov-concentric-inner bg-[var(--gov-surface-alt)] text-[0.6875rem] divide-y divide-[var(--gov-border)]/70 gov-tabular overflow-hidden">
                          <div className="px-2 py-1 flex justify-between">
                            <span className="font-mono text-[var(--gov-muted)]">VB-041</span>
                            <span className="font-medium text-[var(--gov-danger-fg)]">
                              {locale === "vi" ? "Hỏa tốc" : "Urgent"}
                            </span>
                          </div>
                          <div className="px-2 py-1 flex justify-between">
                            <span className="font-mono text-[var(--gov-muted)]">VB-042</span>
                            <span className="font-medium text-[var(--gov-success-fg)]">
                              {locale === "vi" ? "Đã ký CA" : "CA Signed"}
                            </span>
                          </div>
                        </div>
                      )}

                      {card.id === "civic-aaa" && (
                        <div className="px-2.5 py-1.5 text-[0.6875rem] font-medium text-[var(--gov-text)] bg-[var(--gov-surface-alt)]">
                          19.6:1 · Focus #FFDD00
                        </div>
                      )}

                      {card.id === "decree-doc" && (
                        <div className="bg-[var(--gov-danger-soft)] px-2.5 py-1.5 rounded-[var(--gov-radius-sm)] text-[0.6875rem] font-medium text-[var(--gov-danger-fg)] flex items-center gap-1.5">
                          <OfficialSealIcon size={12} className="text-[var(--gov-danger)] shrink-0" />
                          <span className="truncate">
                            {locale === "vi" ? "CA · 428/QĐ-MHU" : "CA · 428/QD-MHU"}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="w-full px-3.5 pb-3.5 pt-1">
                    <span
                      className={`flex items-center justify-center h-7 w-full text-xs font-medium rounded-[var(--gov-radius-control)] ${
                        active
                          ? "gov-btn-primary"
                          : "bg-[var(--gov-surface-alt)] text-[var(--gov-text)]"
                      }`}
                    >
                      {active ? `✓ ${t.applyTheme}` : t.selectTheme}
                    </span>
                  </div>
                </button>
              </GovProvider>
            );
          })}
        </div>
      </section>

      {/* Quiet Institutional Metrics Strip */}
      <StatBar
        items={
          locale === "vi"
            ? undefined
            : [
                { label: "Online Procedures", value: "1,428", note: "Level 4 E-Gov" },
                { label: "Enrolled Students", value: "38,650", note: "12 Faculties" },
                { label: "CA Signed Decrees", value: "98.7%", note: "Decree 30/2020" },
                { label: "WCAG Compliance", value: "AA / AAA", note: "Verified" },
              ]
        }
      />

      {/* Dual Distribution Quick Start */}
      <section className="grid md:grid-cols-2 gap-5">
        <div className="gov-card p-5 space-y-3 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[0.9375rem] font-semibold tracking-tight text-[var(--gov-text)]">
              {locale === "vi" ? "Cài trực tiếp qua shadcn Registry (Chạy ngay)" : "Install via shadcn Registry (Works now)"}
            </h3>
            <Badge variant="primary" size="sm">shadcn</Badge>
          </div>
          <CodeBlock
            title="bash"
            language="bash"
            code={`npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json\nnpx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/official-banner.json\nnpx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/official-document-viewer.json`}
          />
        </div>
        <div className="gov-card p-5 space-y-3 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[0.9375rem] font-semibold tracking-tight text-[var(--gov-text)]">
              {locale === "vi" ? "Tích hợp AI Coding Agent (MCP & Skills)" : "AI-Native MCP & 8 Skills"}
            </h3>
            <Badge variant="success" size="sm">MCP · 8 tools</Badge>
          </div>
          <CodeBlock
            title="bash"
            language="bash"
            code={`# CLI & stdio MCP (@trungtien-org/gov-ui-cli):\ngov-ui skill add all\ngov-ui mcp\n# Registry JSON: https://trungtien-org.github.io/gov-ui/r/registry.json\n# LLMs Guide:    https://trungtien-org.github.io/gov-ui/llms.txt`}
          />
        </div>
      </section>

      <GovIdentifier
        agencyName={
          locale === "vi"
            ? undefined
            : "Example Public Service & University Portal (gov-ui)"
        }
        parentAuthority={
          locale === "vi"
            ? undefined
            : "Managing Authority: Example Parent Agency · Reference: GOV.UK · USWDS · Decree 30/2020/ND-CP"
        }
        domain={
          locale === "vi"
            ? undefined
            : "dvc-mau.example.vn · daotao-mau.example.vn"
        }
        hotline={locale === "vi" ? undefined : "1800 0000 (Sample)"}
        disclaimer={
          locale === "vi"
            ? undefined
            : "Open-source UI & sample data demonstration (gov-ui) — does not represent any real government agency or university."
        }
      />
    </div>
  );
}
