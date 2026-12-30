import * as React from "react";
import { CodeBlock } from "@trungtien-org/gov-ui";
import type { Locale } from "../i18n";

const SKILLS = [
  {
    name: "gov-ui",
    titleVi: "Kiến trúc lõi & 5 Biến thể Thể chế",
    titleEn: "Core Architecture & 5 Institutional Themes",
    descVi: "Cài đặt GovProvider, token OKLCH --gov-* và chọn đúng biến thể công lập.",
    descEn: "Set up GovProvider, OKLCH --gov-* tokens, and pick the right public-sector theme.",
  },
  {
    name: "gov-wcag-aaa",
    titleVi: "Kiểm toán WCAG 2.2 AA/AAA",
    titleEn: "WCAG 2.2 AA/AAA Audit",
    descVi: "Kèm script check-contrast.mjs, vòng focus #FFDD00 và ErrorSummary.",
    descEn: "Includes check-contrast.mjs, #FFDD00 focus rings, and ErrorSummary guidance.",
  },
  {
    name: "gov-decree-30",
    titleVi: "Thể thức Nghị định 30/2020 & Ký số CA",
    titleEn: "Decree 30/2020 & CA Signature",
    descVi: "Kèm script check-decree30.mjs và chuẩn in A4.",
    descEn: "Includes check-decree30.mjs and A4 print stylesheet compliance.",
  },
  {
    name: "gov-university-portal",
    titleVi: "Cổng Sinh viên & Đào tạo Tín chỉ",
    titleEn: "University & Credit Portal",
    descVi: "Thời khóa biểu, bảng điểm GPA hệ 4/10, học phí và cố vấn AI.",
    descEn: "Timetables, GPA 4/10 transcripts, tuition schedules, and AI advising.",
  },
  {
    name: "gov-public-service-flow",
    titleVi: "Quy trình Một cửa & Định danh SSO Mẫu",
    titleEn: "One-Stop Service Flow & Demo SSO",
    descVi: "Wizard 4 bước, PhaseBanner, StepByStep, CheckAnswers và tra cứu SLA.",
    descEn: "4-step wizard, PhaseBanner, StepByStep, CheckAnswers, and SLA tracking.",
  },
  {
    name: "gov-bilingual-vietnamese",
    titleVi: "Chữ Việt có dấu & Song ngữ VI/EN",
    titleEn: "Vietnamese Diacritics & VI/EN i18n",
    descVi: "Kèm script check-vietnamese.mjs kiểm tra UTF-8 NFC & Be Vietnam Pro.",
    descEn: "Includes check-vietnamese.mjs checking UTF-8 NFC and Be Vietnam Pro rendering.",
  },
  {
    name: "gov-admin-ops-density",
    titleVi: "Bàn làm việc QLVB mật độ cao",
    titleEn: "High-Density QLVB Workbench",
    descVi: "Cấu hình bảng dữ liệu dày, Kanban văn thư và nhật ký an toàn TT.",
    descEn: "Configure compact data tables, document Kanban boards, and audit logs.",
  },
  {
    name: "gov-mcp-registry",
    titleVi: "CLI, shadcn Registry & stdio MCP",
    titleEn: "CLI, shadcn Registry & stdio MCP",
    descVi: "Kèm script check-registry.mjs và kết nối 8 công cụ MCP.",
    descEn: "Includes check-registry.mjs and wiring for all 8 stdio MCP tools.",
  },
];

const AGENT_PATHS = [
  {
    step: "01",
    titleVi: "Cài trực tiếp qua shadcn Registry",
    titleEn: "Install directly via shadcn Registry",
    descVi: "Kéo từng component/block kèm toàn bộ phụ thuộc HTTPS và token CSS về dự án Vite 6 / Next.js / React 19.",
    descEn: "Pull any component or block with full HTTPS registry dependencies into Vite 6, Next.js, or React 19.",
    cmd: "npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json",
  },
  {
    step: "02",
    titleVi: "Nạp 8 AI Skills chuẩn hóa quy trình",
    titleEn: "Install 8 modular AI Skills",
    descVi: "Tiếp thu mô hình AI Skills của Nigeria Design System, mở rộng kèm 4 script kiểm toán WCAG AAA, NĐ30, Tiếng Việt và Registry.",
    descEn: "Building on Nigeria Design System's AI Skills model with 4 executable Node audit scripts for WCAG AAA, Decree 30, and Vietnamese typography.",
    cmd: "gov-ui skill add all",
  },
  {
    step: "03",
    titleVi: "Kết nối stdio MCP Server (8 công cụ)",
    titleEn: "Connect stdio MCP Server (8 tools)",
    descVi: "Cho phép Claude Code, Codex, Cursor hoặc Antigravity tự tra cứu registry, sinh văn bản NĐ30 mẫu và kiểm tra chuẩn truy cập.",
    descEn: "Let Claude Code, Codex, Cursor, or Antigravity query the registry, generate Decree 30 JSON, and verify accessibility rules.",
    cmd: "gov-ui mcp",
  },
];

const PROMPT_RECIPES = [
  {
    id: "dvc",
    labelVi: "Dựng luồng nộp hồ sơ Một cửa WCAG AAA",
    labelEn: "Scaffold a WCAG AAA Public Service Flow",
    promptVi:
      "Dùng gov-ui (theme civic-aaa + skill gov-public-service-flow & gov-wcag-aaa) dựng luồng nộp hồ sơ gồm OfficialBanner, PhaseBanner, StepByStep, PublicServiceWizard có ErrorSummary và CheckAnswers. Giữ 100% dữ liệu ví dụ *.example.vn.",
    promptEn:
      "Use gov-ui (civic-aaa theme + gov-public-service-flow & gov-wcag-aaa skills) to build an online procedure flow with OfficialBanner, PhaseBanner, StepByStep, PublicServiceWizard, ErrorSummary, and CheckAnswers using *.example.vn sample data only.",
  },
  {
    id: "decree",
    labelVi: "Tạo trang xem & in Văn bản NĐ30 A4",
    labelEn: "Build a Decree 30 A4 Document Viewer",
    promptVi:
      "Gọi MCP tool generate_decree_template của gov-ui và dùng skill gov-decree-30 để hiển thị OfficialDocumentViewer trong theme decree-doc kèm DigitalSignatureBadge (Demo-CA) và nút In A4.",
    promptEn:
      "Call gov-ui MCP tool generate_decree_template with skill gov-decree-30 to render OfficialDocumentViewer in the decree-doc theme with DigitalSignatureBadge (Demo-CA) and Print A4 support.",
  },
];

export function SkillsMcpSection({ locale }: { locale: Locale }) {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [failedId, setFailedId] = React.useState<string | null>(null);
  const timerRef = React.useRef<number | null>(null);
  const vi = locale === "vi";

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyPrompt = async (id: string, text: string) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      setFailedId(null);
      setCopiedId(id);
      timerRef.current = window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
      setFailedId(id);
    }
  };

  return (
    <section className="space-y-8">
      <div className="gov-page-rule pb-5 flex flex-wrap items-baseline justify-between gap-3">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[var(--gov-text)]">
            {vi
              ? "Hệ sinh thái AI-Native: 8 Skills, stdio MCP & shadcn Registry"
              : "AI-Native Ecosystem: 8 Skills, stdio MCP & shadcn Registry"}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--gov-muted)] max-w-[70ch]">
            {vi
              ? "Cho phép tác nhân AI tra cứu các mục registry, kiểm toán tương phản WCAG AAA và sinh mẫu văn bản Nghị định 30 trực tiếp qua MCP."
              : "Enable AI coding agents to query registry items, audit WCAG AAA contrast, and scaffold Decree 30 documents via stdio MCP and 8 modular AI skills."}
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-[var(--gov-muted)]">8 MCP Tools · Registry JSON</span>
      </div>

      {/* Numbered 01 / 02 / 03 Integration Path */}
      <div className="border-y border-[var(--gov-border)] bg-[var(--gov-surface)] divide-y divide-[var(--gov-border)]">
        {AGENT_PATHS.map((item) => (
          <div
            key={item.step}
            className="px-4 sm:px-5 py-4 grid md:grid-cols-[40px_1fr_minmax(0,340px)] items-center gap-3"
          >
            <span className="font-mono text-sm font-semibold text-[var(--gov-muted)] gov-tabular">
              {item.step}
            </span>
            <div className="space-y-0.5 min-w-0">
              <div className="text-sm font-semibold text-[var(--gov-text)]">
                {vi ? item.titleVi : item.titleEn}
              </div>
              <p className="text-xs text-[var(--gov-muted)] leading-relaxed">
                {vi ? item.descVi : item.descEn}
              </p>
            </div>
            <div className="rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] px-3 py-2 font-mono text-xs text-[var(--gov-text)] overflow-x-auto">
              {item.cmd}
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        <CodeBlock
          title={vi ? "Cài trực tiếp qua shadcn Registry" : "Install via shadcn Registry"}
          language="bash"
          wrap
          copyLabel={vi ? "Sao chép" : "Copy"}
          copiedLabel={vi ? "✓ Đã chép" : "✓ Copied"}
          code={`npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json\nnpx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/appointment-booking.json\nnpx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/description-list.json\nnpx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/filter-chip-bar.json`}
        />
        <CodeBlock
          title="mcp.json & CLI (@trungtien-org/gov-ui-cli)"
          language="json"
          wrap
          copyLabel={vi ? "Sao chép" : "Copy"}
          copiedLabel={vi ? "✓ Đã chép" : "✓ Copied"}
          code={`{\n  "mcpServers": {\n    "gov-ui": {\n      "command": "gov-ui",\n      "args": ["mcp"]\n    }\n  }\n}`}
        />
      </div>

      {/* Ready-to-copy AI Prompt Recipes */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold tracking-tight text-[var(--gov-text)]">
          {vi ? "Mẫu Prompt chuẩn cho AI Coding Agent" : "Ready-to-Use AI Agent Prompt Recipes"}
        </h2>
        <div className="border-y border-[var(--gov-border)] grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--gov-border)] bg-[var(--gov-surface)]">
          {PROMPT_RECIPES.map((recipe) => {
            const promptText = vi ? recipe.promptVi : recipe.promptEn;
            const copied = copiedId === recipe.id;
            return (
              <div key={recipe.id} className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="text-sm font-semibold text-[var(--gov-text)]">
                    {vi ? recipe.labelVi : recipe.labelEn}
                  </div>
                  <p className="text-xs text-[var(--gov-muted)] leading-relaxed">“{promptText}”</p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => copyPrompt(recipe.id, promptText)}
                    className="min-h-[44px] px-3.5 text-xs font-semibold rounded-[var(--gov-radius-control)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
                  >
                    {copied
                      ? vi
                        ? "✓ Đã chép prompt"
                        : "✓ Prompt copied"
                      : failedId === recipe.id
                        ? vi
                          ? "Trình duyệt chặn chép"
                          : "Clipboard blocked"
                        : vi
                          ? "Sao chép prompt"
                          : "Copy prompt"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Skills Directory Ledger */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold tracking-tight text-[var(--gov-text)]">
          {vi ? "Danh mục 8 AI Skills" : "8 Modular AI Skills"}
        </h2>
        <div className="border-y border-[var(--gov-border)] divide-y divide-[var(--gov-border)] bg-[var(--gov-surface)]">
          {SKILLS.map((s) => (
            <div key={s.name} className="px-4 sm:px-5 py-3.5 grid sm:grid-cols-[minmax(0,220px)_1fr] gap-2 sm:gap-5 items-baseline">
              <span className="font-mono text-xs font-semibold text-[var(--gov-text)]">{s.name}</span>
              <div className="space-y-0.5">
                <div className="text-sm font-semibold text-[var(--gov-text)]">{vi ? s.titleVi : s.titleEn}</div>
                <p className="text-xs text-[var(--gov-muted)] leading-relaxed">{vi ? s.descVi : s.descEn}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
