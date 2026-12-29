import { Badge, CodeBlock } from "gov-ui";
import type { Locale } from "../i18n";

const SKILLS = [
  { name: "gov-ui", title: "Kiến trúc lõi & 5 Biến thể Thể chế", desc: "Cài đặt GovProvider, token --gov-* và chọn đúng biến thể công lập." },
  { name: "gov-wcag-aaa", title: "Kiểm toán WCAG 2.2 AA/AAA", desc: "Kèm script check-contrast.mjs, vòng focus #FFDD00 và ErrorSummary." },
  { name: "gov-decree-30", title: "Thể thức Nghị định 30/2020 & Ký số CA", desc: "Kèm script check-decree30.mjs và chuẩn in A4." },
  { name: "gov-university-portal", title: "Cổng Sinh viên & Đào tạo Tín chỉ", desc: "Thời khóa biểu, bảng điểm GPA hệ 4/10, học phí và cố vấn AI." },
  { name: "gov-public-service-flow", title: "Quy trình Một cửa & VNeID SSO", desc: "Wizard 4 bước, Check Answers, tra cứu SLA và định danh mức 2." },
  { name: "gov-bilingual-vietnamese", title: "Chữ Việt có dấu & Song ngữ VI/EN", desc: "Kèm script check-vietnamese.mjs kiểm tra UTF-8 NFC & Be Vietnam Pro." },
  { name: "gov-admin-ops-density", title: "Bàn làm việc QLVB mật độ cao", desc: "Cấu hình bảng dữ liệu dày, Kanban văn thư và nhật ký an toàn TT." },
  { name: "gov-mcp-registry", title: "CLI, shadcn Registry & stdio MCP", desc: "Kèm script check-registry.mjs và kết nối 8 công cụ MCP." },
];

export function SkillsMcpSection({ locale }: { locale: Locale }) {
  return (
    <section className="space-y-6">
      <div className="gov-card p-5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-[var(--gov-text)]">
            {locale === "vi"
              ? "Hệ sinh thái AI-Native: 8 Kỹ năng (gov-*), stdio MCP & shadcn Registry"
              : "AI-Native Ecosystem: 8 Modular Skills (gov-*), stdio MCP & shadcn Registry"}
          </h2>
          <Badge variant="success">8 MCP Tools · 106 Registry JSON</Badge>
        </div>
        <p className="text-sm text-[var(--gov-muted)]">
          {locale === "vi"
            ? "Cho phép tác nhân AI (Claude Code, Codex, Cursor, Antigravity) tra cứu component, kiểm toán độ tương phản WCAG AAA và sinh mẫu văn bản Nghị định 30 trực tiếp qua giao thức MCP."
            : "Enable AI coding agents to search components, verify WCAG AAA contrast, and scaffold Decree 30 documents via built-in stdio MCP."}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <CodeBlock
          title="mcp.json (Claude / Cursor / Antigravity)"
          language="json"
          code={`{\n  "mcpServers": {\n    "gov-ui": {\n      "command": "npx",\n      "args": ["@gov-ui/cli", "mcp"]\n    }\n  }\n}`}
        />
        <CodeBlock
          title="Cài đặt Skills & Registry"
          language="bash"
          code={`npx @gov-ui/cli skill list\nnpx @gov-ui/cli skill add all\nnpx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/official-document-viewer.json`}
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {SKILLS.map((s) => (
          <div key={s.name} className="gov-card p-4 space-y-2">
            <Badge variant="primary" size="sm" className="font-mono">
              {s.name}
            </Badge>
            <div className="text-sm font-bold text-[var(--gov-text)]">{s.title}</div>
            <p className="text-xs text-[var(--gov-muted)] leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
