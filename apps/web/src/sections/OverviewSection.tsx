import {
  Badge,
  Button,
  CodeBlock,
  GovEmblemIcon,
  GovIdentifier,
  GovProvider,
  GovThemeBar,
  OfficialSealIcon,
  StatBar,
  UniversityIcon,
  useGov,
} from "gov-ui";
import { COPY, type Locale, type SectionId } from "../i18n";

export interface OverviewSectionProps {
  locale: Locale;
  onNavigate: (tab: SectionId) => void;
}

export function OverviewSection({ locale, onNavigate }: OverviewSectionProps) {
  const { theme, setTheme, mode } = useGov();
  const t = COPY[locale];

  return (
    <div className="space-y-8">
      {/* Authoritative Institutional Hero */}
      <section className="gov-card overflow-hidden">
        <div className="gov-card-header-surface px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[var(--gov-primary)]">{t.heroBadge}</span>
          <Badge variant="success" size="sm" className="whitespace-normal leading-snug">
            {t.liveCoverage}
          </Badge>
        </div>
        <div className="p-6 sm:p-8 space-y-5">
          <div className="max-w-4xl space-y-3">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--gov-text)] leading-tight">
              {t.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-[var(--gov-muted)] leading-relaxed max-w-3xl">
              {t.heroDesc}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button variant="primary" onClick={() => onNavigate("components")}>
              {t.ctaExploreComponents}
            </Button>
            <Button variant="secondary" onClick={() => onNavigate("blocks")}>
              {t.ctaExploreBlocks}
            </Button>
            <Button variant="outline" onClick={() => onNavigate("studios")}>
              {t.ctaOpenStudio}
            </Button>
          </div>

          <GovThemeBar locale={locale} />
        </div>
      </section>

      {/* THE 5 INSTITUTIONAL THEME COMPARISON CARDS ("5 cái thẻ") */}
      <section id="five-themes-cards" className="space-y-3.5 scroll-mt-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[var(--gov-text)]">
            {t.fiveThemesHeading}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--gov-muted)] mt-1">{t.fiveThemesSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 items-stretch">
          {/* 01 GOV-PORTAL */}
          <GovProvider target="self" theme="gov-portal" mode={mode} className="rounded-[6px] p-1.5 flex">
            <div
              onClick={() => setTheme("gov-portal")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTheme("gov-portal");
                }
              }}
              className={`w-full flex flex-col justify-between bg-[var(--gov-surface)] rounded-[6px] border border-[var(--gov-border)] border-t-[4px] border-t-[#B91C1C] shadow-[0_2px_8px_rgba(17,24,39,0.08)] overflow-hidden cursor-pointer ${
                theme === "gov-portal" ? "ring-2 ring-[#B91C1C]" : ""
              }`}
            >
              <div>
                <div className="px-3.5 py-2.5 bg-[var(--gov-header-bg)] border-b-2 border-[#CA8A04] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <GovEmblemIcon size={16} className="text-[#B91C1C]" />
                    <span className="font-mono text-[11px] font-bold text-[#B91C1C]">
                      01 GOV-PORTAL
                    </span>
                  </div>
                  <Badge size="sm" variant="accent">
                    DVC4
                  </Badge>
                </div>
                <div className="p-3.5 space-y-2.5">
                  <div className="text-sm font-bold text-[var(--gov-text)]">
                    {locale === "vi" ? "Cổng Dịch vụ công" : "Government Portal"}
                  </div>
                  <p className="text-xs text-[var(--gov-muted)] leading-relaxed">
                    {locale === "vi"
                      ? "Dải tiêu đề đỏ thẫm #B91C1C + đường chỉ vàng đồng #CA8A04, trang trọng chuẩn Bộ/UBND."
                      : "National crimson #B91C1C top bar + bronze #CA8A04 hairline for ministries & portals."}
                  </p>
                  <div className="rounded-[4px] bg-[var(--gov-surface-alt)] border border-[var(--gov-border)] px-2.5 py-2 text-[11px] space-y-1">
                    <div className="flex justify-between gap-2">
                      <span className="text-[var(--gov-muted)]">{locale === "vi" ? "Mã hồ sơ" : "Dossier"}</span>
                      <span className="font-mono font-bold text-[#B91C1C] gov-tabular whitespace-nowrap">
                        H29.26-004821
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[var(--gov-muted)]">{locale === "vi" ? "Đúng hạn" : "On-time"}</span>
                      <span className="font-mono font-bold text-[var(--gov-success)]">99,4%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-3.5 pt-0">
                <span className="block w-full text-center py-1.5 px-2.5 text-xs font-bold rounded-[4px] bg-[#B91C1C] text-white">
                  {theme === "gov-portal" ? `✓ ${t.applyTheme}` : t.selectTheme}
                </span>
              </div>
            </div>
          </GovProvider>

          {/* 02 UNIVERSITY */}
          <GovProvider target="self" theme="university" mode={mode} className="rounded-[8px] p-1.5 flex">
            <div
              onClick={() => setTheme("university")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTheme("university");
                }
              }}
              className={`w-full flex flex-col justify-between bg-[var(--gov-surface)] rounded-[8px] border border-[var(--gov-border)] border-l-[4px] border-l-[#0F3D7A] shadow-[0_2px_10px_rgba(15,61,122,0.08)] overflow-hidden cursor-pointer ${
                theme === "university" ? "ring-2 ring-[#2563EB]" : ""
              }`}
            >
              <div>
                <div className="px-3.5 py-2.5 bg-[var(--gov-header-bg)] border-b border-[var(--gov-border)] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <UniversityIcon size={16} className="text-[#0F3D7A]" />
                    <span className="font-mono text-[11px] font-bold text-[#0F3D7A]">
                      02 UNIVERSITY
                    </span>
                  </div>
                  <Badge size="sm" variant="info">
                    .EDU.VN
                  </Badge>
                </div>
                <div className="p-3.5 space-y-2.5">
                  <div className="text-sm font-bold text-[var(--gov-text)]">
                    {locale === "vi" ? "Cổng Đại học" : "University Academic"}
                  </div>
                  <p className="text-xs text-[var(--gov-muted)] leading-relaxed">
                    {locale === "vi"
                      ? "Dải nhấn dọc xanh navy #0F3D7A cạnh trái 4px + lam tri thức #2563EB, bo 8px thoáng đãng."
                      : "4px vertical academic navy stripe #0F3D7A + knowledge blue #2563EB, 8px radius."}
                  </p>
                  <div className="rounded-[6px] bg-[var(--gov-surface-alt)] p-2.5 space-y-1.5 text-[11px]">
                    <div className="flex items-center justify-between gap-2 font-semibold">
                      <span className="truncate">{locale === "vi" ? "Tín chỉ (109/130)" : "Credits (109/130)"}</span>
                      <span className="font-mono text-[#0F3D7A] gov-tabular whitespace-nowrap">GPA 3.63</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--gov-border)] overflow-hidden">
                      <div className="h-full w-[84%] bg-[#2563EB]" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-3.5 pt-0">
                <span className="block w-full text-center py-1.5 px-2.5 text-xs font-bold rounded-[6px] bg-[#0F3D7A] text-white">
                  {theme === "university" ? `✓ ${t.applyTheme}` : t.selectTheme}
                </span>
              </div>
            </div>
          </GovProvider>

          {/* 03 ADMIN-OPS */}
          <GovProvider target="self" theme="admin-ops" mode={mode} className="rounded-[4px] p-1.5 flex">
            <div
              onClick={() => setTheme("admin-ops")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTheme("admin-ops");
                }
              }}
              className={`w-full flex flex-col justify-between bg-[var(--gov-surface)] rounded-[4px] border border-[var(--gov-border-strong)] overflow-hidden cursor-pointer ${
                theme === "admin-ops" ? "ring-2 ring-[#0284C7]" : ""
              }`}
            >
              <div>
                <div className="px-3 py-2 bg-[var(--gov-header-bg)] border-b border-[var(--gov-border)] flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase text-[var(--gov-text)]">
                    03 ADMIN-OPS
                  </span>
                  <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 bg-[var(--gov-surface)] border border-[var(--gov-border)] rounded-[2px]">
                    QLVB
                  </span>
                </div>
                <div className="p-3 space-y-2">
                  <div className="text-sm font-bold text-[var(--gov-text)]">
                    {locale === "vi" ? "Quản trị Nội bộ" : "Admin Operations"}
                  </div>
                  <p className="text-xs text-[var(--gov-muted)] leading-snug">
                    {locale === "vi"
                      ? "Mật độ cao 8h/ngày, viền 1px sắc nét, bo 4px, 0 bóng thừa, header bảng xám slate."
                      : "Compact 8-hour workbench, crisp 1px slate borders, 4px corners, zero shadows."}
                  </p>
                  <div className="border border-[var(--gov-border)] rounded-[2px] text-[10.5px] divide-y divide-[var(--gov-border)]">
                    <div className="px-2 py-1 bg-[var(--gov-header-bg)] font-bold flex justify-between">
                      <span>{locale === "vi" ? "SỐ VB" : "DOC ID"}</span>
                      <span>{locale === "vi" ? "TRẠNG THÁI" : "STATUS"}</span>
                    </div>
                    <div className="px-2 py-1 flex justify-between">
                      <span className="font-mono">VB-041</span>
                      <span className="text-[#B91C1C] font-bold">{locale === "vi" ? "HỎA TỐC" : "URGENT"}</span>
                    </div>
                    <div className="px-2 py-1 flex justify-between">
                      <span className="font-mono">VB-042</span>
                      <span className="text-[#15803D] font-bold">{locale === "vi" ? "ĐÃ KÝ CA" : "CA SIGNED"}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-3 pt-0">
                <span className="block w-full text-center py-1.5 px-2.5 text-xs font-bold rounded-[2px] bg-[#1E3A5F] text-white">
                  {theme === "admin-ops" ? `✓ ${t.applyTheme}` : t.selectTheme}
                </span>
              </div>
            </div>
          </GovProvider>

          {/* 04 CIVIC-AAA (GOV.UK WCAG AAA) */}
          <GovProvider target="self" theme="civic-aaa" mode={mode} className="p-1.5 flex">
            <div
              onClick={() => setTheme("civic-aaa")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTheme("civic-aaa");
                }
              }}
              className={`w-full flex flex-col justify-between bg-[var(--gov-surface)] rounded-none border-2 border-[var(--gov-border)] overflow-hidden cursor-pointer ${
                theme === "civic-aaa" ? "ring-2 ring-[#FFDD00]" : ""
              }`}
            >
              <div>
                <div className="px-3.5 py-2 bg-[#0B0C0C] text-white flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold">04 CIVIC-AAA</span>
                  <span className="bg-[#FFDD00] text-[#0B0C0C] px-1.5 py-0.5 text-[10px] font-extrabold">
                    WCAG AAA
                  </span>
                </div>
                <div className="p-3.5 space-y-2.5">
                  <div className="text-sm font-extrabold text-[var(--gov-text)]">
                    {locale === "vi" ? "Tiếp cận Tối đa" : "Civic WCAG AAA"}
                  </div>
                  <p className="text-xs text-[var(--gov-text)] leading-relaxed">
                    {locale === "vi"
                      ? "Đen-trắng 19.6:1, góc 0px, viền đen 2px, focus vàng #FFDD00 & nút xanh lá GOV.UK."
                      : "Pure 19.6:1 contrast, 0px corners, 2px black border, #FFDD00 focus & GOV.UK green."}
                  </p>
                  <div
                    className="px-2.5 py-1.5 text-[11px] font-bold text-[#0B0C0C]"
                    style={{
                      backgroundColor: "#FFDD00",
                      borderBottom: "3px solid #0B0C0C",
                    }}
                  >
                    {locale === "vi" ? "Focus #FFDD00 + viền đen 3px" : "Focus #FFDD00 + 3px black"}
                  </div>
                </div>
              </div>
              <div className="p-3.5 pt-0">
                <span
                  className="block w-full text-center py-1.5 px-2.5 text-xs font-extrabold rounded-none bg-[#00703C] text-white"
                  style={{ boxShadow: "0 3px 0 #002D18" }}
                >
                  {theme === "civic-aaa" ? `✓ ${t.applyTheme}` : t.selectTheme}
                </span>
              </div>
            </div>
          </GovProvider>

          {/* 05 DECREE-DOC (Nghị định 30 A4 Serif) */}
          <GovProvider target="self" theme="decree-doc" mode={mode} className="rounded-[2px] p-2 flex bg-[#ECEAE4]">
            <div
              onClick={() => setTheme("decree-doc")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTheme("decree-doc");
                }
              }}
              className={`w-full flex flex-col justify-between bg-white text-[#1E293B] rounded-[1px] border border-[#94A3B8] border-t-[4px] border-t-[#1E293B] shadow-[0_2px_8px_rgba(30,41,59,0.14)] overflow-hidden cursor-pointer ${
                theme === "decree-doc" ? "ring-2 ring-[#B91C1C]" : ""
              }`}
              style={{ fontFamily: "var(--gov-font-serif)" }}
            >
              <div>
                <div className="px-3 py-2 border-b-[3px] border-double border-[#334155] text-center bg-[#FAF9F6]">
                  <div className="text-[9.5px] font-bold uppercase tracking-tight text-[#0F172A]">
                    CỘNG HÒA XHCN VIỆT NAM
                  </div>
                  <div className="text-[10px] font-bold text-[#1E293B]">
                    Độc lập - Tự do - Hạnh phúc
                  </div>
                </div>
                <div className="p-3 space-y-2">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[10px] font-bold text-[#475569]">
                      05 DECREE-DOC
                    </span>
                    <span className="font-mono text-[10px] font-bold text-[#B91C1C]">NĐ30 A4</span>
                  </div>
                  <div className="text-sm font-bold text-[#0F172A]">
                    {locale === "vi" ? "Văn bản Pháp quy" : "Decree 30 A4 Sheet"}
                  </div>
                  <p className="text-xs text-[#334155] leading-snug">
                    {locale === "vi"
                      ? "Tờ giấy trắng A4 trên bàn #ECEAE4, font Serif, kẻ đôi 3px và khung dấu đỏ CA."
                      : "White A4 sheet on #ECEAE4 desk, Source Serif 4, double rule & red CA seal."}
                  </p>
                  <div className="border-2 border-[#B91C1C] bg-[#FEF2F2] px-2 py-1 text-[10px] font-sans font-bold text-[#991B1B] flex items-center gap-1.5">
                    <OfficialSealIcon size={13} className="text-[#B91C1C] shrink-0" />
                    <span className="truncate">Ký số CA · 428/QĐ-ĐHQG</span>
                  </div>
                </div>
              </div>
              <div className="p-3 pt-0 font-sans">
                <span className="block w-full text-center py-1.5 px-2.5 text-xs font-bold rounded-[1px] bg-[#1E293B] text-white">
                  {theme === "decree-doc" ? `✓ ${t.applyTheme}` : t.selectTheme}
                </span>
              </div>
            </div>
          </GovProvider>
        </div>
      </section>

      {/* Institutional Metrics Strip */}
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
            <h3 className="text-base font-bold text-[var(--gov-text)]">
              {locale === "vi" ? "Cài đặt qua gói npm (Standalone)" : "Standalone npm Package"}
            </h3>
            <Badge variant="primary" size="sm">npm</Badge>
          </div>
          <CodeBlock
            title="bash"
            language="bash"
            code={`npm install gov-ui\n# hoặc cài từng khối qua CLI / shadcn Registry:\nnpx @gov-ui/cli init\nnpx @gov-ui/cli add gov-provider official-banner official-document-viewer`}
          />
        </div>
        <div className="gov-card p-5 space-y-3 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold text-[var(--gov-text)]">
              {locale === "vi" ? "Tích hợp AI Coding Agent (MCP & Skills)" : "AI-Native MCP & 8 Skills"}
            </h3>
            <Badge variant="success" size="sm">MCP · 8 tools</Badge>
          </div>
          <CodeBlock
            title="bash"
            language="bash"
            code={`npx @gov-ui/cli skill add all\nnpx @gov-ui/cli mcp\n# Registry JSON: https://trungtien-org.github.io/gov-ui/r/registry.json\n# LLMs Guide:    https://trungtien-org.github.io/gov-ui/llms.txt`}
          />
        </div>
      </section>

      <GovIdentifier
        agencyName={
          locale === "vi"
            ? undefined
            : "Public Service & Digital University Portal Design System"
        }
        parentAuthority={
          locale === "vi"
            ? undefined
            : "Reference Standard: GOV.UK · USWDS · SGDS · DSFR · Decree 30/2020/ND-CP"
        }
      />
    </div>
  );
}
