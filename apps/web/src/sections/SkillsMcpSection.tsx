import { Badge, CodeBlock } from "@trungtien-org/gov-ui";
import type { Locale } from "../i18n";

const SKILLS = [
  { name: "gov-ui", title: "Kiến trúc lõi & 5 Biến thể Thể chế", desc: "Cài đặt GovProvider, token OKLCH --gov-* và chọn đúng biến thể công lập." },
  { name: "gov-wcag-aaa", title: "Kiểm toán WCAG 2.2 AA/AAA", desc: "Kèm script check-contrast.mjs, vòng focus #FFDD00 và ErrorSummary." },
  { name: "gov-decree-30", title: "Thể thức Nghị định 30/2020 & Ký số CA", desc: "Kèm script check-decree30.mjs và chuẩn in A4." },
  { name: "gov-university-portal", title: "Cổng Sinh viên & Đào tạo Tín chỉ", desc: "Thời khóa biểu, bảng điểm GPA hệ 4/10, học phí và cố vấn AI." },
  { name: "gov-public-service-flow", title: "Quy trình Một cửa & Định danh SSO Mẫu", desc: "Wizard 4 bước, Check Answers, tra cứu SLA và luồng xác thực mẫu." },
  { name: "gov-bilingual-vietnamese", title: "Chữ Việt có dấu & Song ngữ VI/EN", desc: "Kèm script check-vietnamese.mjs kiểm tra UTF-8 NFC & Be Vietnam Pro." },
  { name: "gov-admin-ops-density", title: "Bàn làm việc QLVB mật độ cao", desc: "Cấu hình bảng dữ liệu dày, Kanban văn thư và nhật ký an toàn TT." },
  { name: "gov-mcp-registry", title: "CLI, shadcn Registry & stdio MCP", desc: "Kèm script check-registry.mjs và kết nối 8 công cụ MCP." },
];

export function SkillsMcpSection({ locale }: { locale: Locale }) {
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
              ? "Cho phép tác nhân AI (Claude Code, Codex, Cursor, Antigravity) tra cứu component, kiểm toán độ tương phản WCAG AAA và sinh mẫu văn bản Nghị định 30 trực tiếp qua giao thức MCP — tiếp thu mô hình AI Skills của Nigeria Design System nhưng đi sâu với 8 script kiểm toán tự động."
              : "Enable AI coding agents to search components, verify WCAG AAA contrast, and scaffold Decree 30 documents via built-in stdio MCP and 8 modular AI skills."}
          </p>
        </div>
        <Badge variant="success" size="sm">8 MCP Tools · 106 Registry JSON</Badge>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <CodeBlock
          title="Cài trực tiếp qua shadcn Registry (Chạy ngay)"
          language="bash"
          code={`npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/gov-provider.json\nnpx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/official-document-viewer.json`}
        />
        <CodeBlock
          title="mcp.json & CLI (@trungtien-org/gov-ui-cli)"
          language="json"
          code={`{\n  "mcpServers": {\n    "gov-ui": {\n      "command": "node",\n      "args": ["packages/cli/dist/index.js", "mcp"]\n    }\n  }\n}`}
        />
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
