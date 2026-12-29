import * as React from "react";
import { Badge, CodeBlock } from "@trungtien-org/gov-ui";
import type { Locale } from "../i18n";

const SKILLS = [
  { name: "gov-ui", title: "Kiến trúc lõi & 5 Biến thể Thể chế", desc: "Cài đặt GovProvider, token OKLCH --gov-* và chọn đúng biến thể công lập." },
  { name: "gov-wcag-aaa", title: "Kiểm toán WCAG 2.2 AA/AAA", desc: "Kèm script check-contrast.mjs, vòng focus #FFDD00 và ErrorSummary." },
  { name: "gov-decree-30", title: "Thể thức Nghị định 30/2020 & Ký số CA", desc: "Kèm script check-decree30.mjs và chuẩn in A4." },
  { name: "gov-university-portal", title: "Cổng Sinh viên & Đào tạo Tín chỉ", desc: "Thời khóa biểu, bảng điểm GPA hệ 4/10, học phí và cố vấn AI." },
  { name: "gov-public-service-flow", title: "Quy trình Một cửa & Định danh SSO Mẫu", desc: "Wizard 4 bước, PhaseBanner, StepByStep, CheckAnswers và tra cứu SLA." },
  { name: "gov-bilingual-vietnamese", title: "Chữ Việt có dấu & Song ngữ VI/EN", desc: "Kèm script check-vietnamese.mjs kiểm tra UTF-8 NFC & Be Vietnam Pro." },
  { name: "gov-admin-ops-density", title: "Bàn làm việc QLVB mật độ cao", desc: "Cấu hình bảng dữ liệu dày, Kanban văn thư và nhật ký an toàn TT." },
  { name: "gov-mcp-registry", title: "CLI, shadcn Registry & stdio MCP", desc: "Kèm script check-registry.mjs và kết nối 8 công cụ MCP." },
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
    cmd: "node packages/cli/dist/index.js skill add all",
  },
  {
    step: "03",
    titleVi: "Kết nối stdio MCP Server (8 công cụ)",
    titleEn: "Connect stdio MCP Server (8 tools)",
    descVi: "Cho phép Claude Code, Codex, Cursor hoặc Antigravity tự tra cứu 108 mục, sinh văn bản NĐ30 mẫu và kiểm tra chuẩn truy cập.",
    descEn: "Let Claude Code, Codex, Cursor, or Antigravity query all 108 items, generate Decree 30 JSON, and verify accessibility rules.",
    cmd: "node packages/cli/dist/index.js mcp",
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

  const copyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore in headless browsers
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-[var(--gov-text)]">
            {locale === "vi"
              ? "Hệ sinh thái AI-Native: 8 Skills, stdio MCP & shadcn Registry"
              : "AI-Native Ecosystem: 8 Skills, stdio MCP & shadcn Registry"}
          </h1>
          <p className="text-[13px] text-[var(--gov-muted)] max-w-[68ch]">
            {locale === "vi"
              ? "Cho phép tác nhân AI (Claude Code, Codex, Cursor, Antigravity) tra cứu 108 thành phần, kiểm toán độ tương phản WCAG AAA và sinh mẫu văn bản Nghị định 30 trực tiếp qua MCP — lấy cảm hứng từ cách Nigeria Design System nổi bật AI Skills cho khu vực công."
              : "Enable AI coding agents to query all 108 components, audit WCAG AAA contrast, and scaffold Decree 30 documents via stdio MCP and 8 modular AI skills."}
          </p>
        </div>
        <Badge variant="success" size="sm">8 MCP Tools · 108 Registry JSON</Badge>
      </div>

      {/* Numbered 01 / 02 / 03 Integration Path (Inspired by Nigeria Design System developer guide) */}
      <div className="gov-card divide-y divide-[var(--gov-border)]">
        {AGENT_PATHS.map((item) => (
          <div
            key={item.step}
            className="px-5 py-4 grid md:grid-cols-[44px_1fr_minmax(0,340px)] items-center gap-3"
          >
            <span className="font-mono text-[13px] font-semibold text-[var(--gov-muted)] gov-tabular">
              {item.step}
            </span>
            <div className="space-y-0.5 min-w-0">
              <div className="text-[14px] font-semibold text-[var(--gov-text)]">
                {locale === "vi" ? item.titleVi : item.titleEn}
              </div>
              <p className="text-[12px] text-[var(--gov-muted)] leading-relaxed">
                {locale === "vi" ? item.descVi : item.descEn}
              </p>
            </div>
            <div className="rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] px-3 py-1.5 font-mono text-[11px] text-[var(--gov-text)] truncate">
              {item.cmd}
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <CodeBlock
          title="Cài trực tiếp qua shadcn Registry (Chạy ngay)"
          language="bash"
          code={`npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json\nnpx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/phase-banner.json\nnpx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/step-by-step.json\nnpx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/official-document-viewer.json`}
        />
        <CodeBlock
          title="mcp.json & CLI (@trungtien-org/gov-ui-cli v2.2.0)"
          language="json"
          code={`{\n  "mcpServers": {\n    "gov-ui": {\n      "command": "node",\n      "args": ["packages/cli/dist/index.js", "mcp"]\n    }\n  }\n}`}
        />
      </div>

      {/* Ready-to-copy AI Prompt Recipes */}
      <div className="space-y-3">
        <h2 className="text-[15px] font-semibold tracking-tight text-[var(--gov-text)]">
          {locale === "vi" ? "Mẫu Prompt chuẩn cho AI Coding Agent" : "Ready-to-Use AI Agent Prompt Recipes"}
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {PROMPT_RECIPES.map((recipe) => {
            const promptText = locale === "vi" ? recipe.promptVi : recipe.promptEn;
            const copied = copiedId === recipe.id;
            return (
              <div key={recipe.id} className="gov-card p-4 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="text-[13px] font-semibold text-[var(--gov-text)]">
                    {locale === "vi" ? recipe.labelVi : recipe.labelEn}
                  </div>
                  <p className="text-[12px] text-[var(--gov-muted)] leading-relaxed">
                    “{promptText}”
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => copyPrompt(recipe.id, promptText)}
                    className="h-7 px-2.5 text-[12px] font-medium rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
                  >
                    {copied
                      ? locale === "vi"
                        ? "✓ Đã chép prompt"
                        : "✓ Prompt copied"
                      : locale === "vi"
                        ? "Sao chép prompt"
                        : "Copy prompt"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {SKILLS.map((s) => (
          <div key={s.name} className="gov-card p-4 space-y-2">
            <span className="inline-block font-mono text-[11px] font-medium px-2 py-0.5 rounded-[var(--gov-radius-sm)] bg-[var(--gov-surface-alt)] text-[var(--gov-text)]">
              {s.name}
            </span>
            <div className="text-[13px] font-semibold text-[var(--gov-text)]">{s.title}</div>
            <p className="text-[12px] text-[var(--gov-muted)] leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
