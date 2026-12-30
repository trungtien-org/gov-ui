import fs from "node:fs";
import path from "node:path";
import { findLocalRegistryDir, loadSkillCatalog, readSkillContent } from "./skill";

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

interface RegistryEntry {
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
}

const TOOLS = [
  {
    name: "list_components",
    description: "List all Gov UI registry items (foundation, 71 base UI primitives & civic micro-components, 49 public/university/enterprise/studio/template blocks).",
    inputSchema: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["all", "registry:style", "registry:ui", "registry:block"] },
      },
    },
  },
  {
    name: "search_components",
    description: "Search Gov UI components and blocks by Vietnamese or English keyword.",
    inputSchema: {
      type: "object",
      required: ["query"],
      properties: {
        query: { type: "string" },
      },
    },
  },
  {
    name: "get_component",
    description: "Get full metadata, dependencies, and TSX source code of a Gov UI registry item.",
    inputSchema: {
      type: "object",
      required: ["name"],
      properties: {
        name: { type: "string" },
      },
    },
  },
  {
    name: "list_themes_and_tokens",
    description: "Return the 5 institutional themes (gov-portal, university, admin-ops, civic-aaa, decree-doc), attributes, typography stack, and WCAG targets.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_skills",
    description: "List all 8 modular Gov UI AI skills (gov-*).",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_skill",
    description: "Read the full SKILL.md instructions for a specific Gov UI AI skill.",
    inputSchema: {
      type: "object",
      required: ["name"],
      properties: {
        name: { type: "string" },
      },
    },
  },
  {
    name: "get_gov_accessibility_guide",
    description: "Get the WCAG 2.2 AA/AAA accessibility guide covering GOV.UK #FFDD00 focus rings, ErrorSummary, A-/A/A+ font scaling, and Vietnamese typography.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "generate_decree_template",
    description: "Generate a Decree 30/2020/ND-CP compliant OfficialDocumentData JSON and JSX snippet for OfficialDocumentViewer.",
    inputSchema: {
      type: "object",
      properties: {
        parentAgency: { type: "string" },
        issuingAgency: { type: "string" },
        docNumber: { type: "string" },
        docType: { type: "string" },
        subject: { type: "string" },
        signerName: { type: "string" },
      },
    },
  },
];

function loadRegistry(cwd: string): { dir: string | null; items: RegistryEntry[] } {
  const dir = findLocalRegistryDir(cwd);
  if (!dir) return { dir: null, items: [] };
  const raw = JSON.parse(fs.readFileSync(path.join(dir, "registry.json"), "utf8")) as {
    items: RegistryEntry[];
  };
  return { dir, items: raw.items ?? [] };
}

function executeTool(cwd: string, name: string, args: Record<string, unknown> = {}) {
  const { dir, items } = loadRegistry(cwd);

  switch (name) {
    case "list_components": {
      const filter = typeof args.type === "string" && args.type !== "all" ? args.type : null;
      const filtered = filter ? items.filter((i) => i.type === filter) : items;
      return { count: filtered.length, items: filtered };
    }
    case "search_components": {
      const q = String(args.query ?? "").trim().toLowerCase();
      const matches = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          (i.title?.toLowerCase().includes(q) ?? false) ||
          (i.description?.toLowerCase().includes(q) ?? false),
      );
      return { query: q, count: matches.length, items: matches };
    }
    case "get_component": {
      const target = String(args.name ?? "").trim();
      if (!dir) return { error: "Local registry not found" };
      const filePath = path.join(dir, `${target}.json`);
      if (!fs.existsSync(filePath)) return { error: `Component '${target}' not found` };
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
    case "list_themes_and_tokens": {
      return {
        attributes: {
          theme: "data-gov-theme",
          mode: "data-gov-mode",
          scale: "data-gov-scale (sm=A-, md=A, lg=A+)",
          contrast: "data-gov-contrast (normal|high)",
        },
        typography: {
          sans: '"Be Vietnam Pro", "Inter", system-ui, sans-serif',
          serif: '"Source Serif 4", "Times New Roman", Georgia, serif',
          mono: '"IBM Plex Mono", ui-monospace, monospace',
        },
        themes: [
          { id: "gov-portal", primary: "#B91C1C", accent: "#CA8A04", radius: "6px", signature: "National crimson top bar + bronze hairline" },
          { id: "university", primary: "#0F3D7A", accent: "#D97706", radius: "8px", signature: "4px vertical academic navy left stripe" },
          { id: "admin-ops", primary: "#1E3A5F", accent: "#0284C7", radius: "4px", signature: "Compact 1px crisp borders, shaded slate headers, 0 shadows" },
          { id: "civic-aaa", primary: "#00703C", accent: "#FFDD00", radius: "0px", signature: "GOV.UK WCAG AAA 2px black border, #FFDD00 focus + 3px black underline, #00703C ledge button" },
          { id: "decree-doc", primary: "#1E293B", accent: "#B91C1C", radius: "2px", signature: "A4 paper on #ECEAE4 desk, Source Serif 4, 3px double top rule, CA red seal" },
        ],
      };
    }
    case "list_skills": {
      const { skills } = loadSkillCatalog(cwd);
      return { count: skills.length, skills };
    }
    case "get_skill": {
      const skillName = String(args.name ?? "").trim();
      const content = readSkillContent(cwd, skillName);
      if (!content) return { error: `Skill '${skillName}' not found` };
      return { name: skillName, content };
    }
    case "get_gov_accessibility_guide": {
      return {
        standard: "WCAG 2.2 AA (all themes) & WCAG 2.2 AAA (civic-aaa)",
        rules: [
          "Never use pixel art or decorative game fonts; use Be Vietnam Pro / Inter / Source Serif 4 / IBM Plex Mono.",
          "Include <ErrorSummary autoFocus /> at top of public forms linking directly to invalid field IDs.",
          "Expose A- / A / A+ font scaling (data-gov-scale) via <OfficialBanner /> or <GovThemeBar />.",
          "Preserve GOV.UK #FFDD00 focus background + 3px #0B0C0C bottom shadow in civic-aaa.",
          "Apply .gov-tabular on dossier codes, student IDs, GPAs, and VND amounts.",
        ],
      };
    }
    case "generate_decree_template": {
      const doc = {
        parentAgency: String(args.parentAgency ?? "CƠ QUAN CHỦ QUẢN MINH HỌA"),
        issuingAgency: String(args.issuingAgency ?? "TRƯỜNG ĐẠI HỌC MINH HỌA (MHU)"),
        docNumber: String(args.docNumber ?? "Số: 428/QĐ-MHU"),
        placeAndDate: "Địa danh mẫu, ngày 29 tháng 12 năm 2026",
        docType: String(args.docType ?? "QUYẾT ĐỊNH"),
        subject: String(args.subject ?? "Về việc ban hành Quy chuẩn Cổng thông tin Điện tử (Dữ liệu mẫu)"),
        paragraphs: [
          "Căn cứ thể thức trình bày văn bản hành chính tham chiếu theo Nghị định 30/2020/NĐ-CP;",
          "Điều 1. Ban hành kèm theo Quyết định mẫu này quy trình số hóa văn bản và chứng thực chữ ký số mẫu (Demo-CA).",
        ],
        recipients: ["Các đơn vị trực thuộc;", "Lưu: VT."],
        signerRole: "THỦ TRƯỞNG ĐƠN VỊ",
        signerName: String(args.signerName ?? "GS.TS. Nguyễn Văn Mẫu"),
      };
      return {
        doc,
        jsx: `<OfficialDocumentViewer doc={${JSON.stringify(doc, null, 2)}} />`,
      };
    }
    default:
      return { error: `Unknown tool: ${name}` };
  }
}

function sendJson(msg: unknown, useContentLength: boolean) {
  const payload = JSON.stringify(msg);
  if (useContentLength) {
    const len = Buffer.byteLength(payload, "utf8");
    process.stdout.write(`Content-Length: ${len}\r\n\r\n${payload}`);
  } else {
    process.stdout.write(`${payload}\n`);
  }
}

export async function runMcpServer(cwd: string): Promise<void> {
  let buffer = "";
  let useContentLength = false;

  const handleRequest = (req: JsonRpcRequest) => {
    if (req.id === undefined) return;
    if (req.method === "initialize") {
      sendJson(
        {
          jsonrpc: "2.0",
          id: req.id,
          result: {
            protocolVersion: "2024-11-05",
            capabilities: { tools: {} },
            serverInfo: { name: "gov-ui-mcp", version: "2.3.1" },
          },
        },
        useContentLength,
      );
      return;
    }

    if (req.method === "tools/list") {
      sendJson(
        { jsonrpc: "2.0", id: req.id, result: { tools: TOOLS } },
        useContentLength,
      );
      return;
    }

    if (req.method === "tools/call") {
      const toolName = String(req.params?.name ?? "");
      const toolArgs = (req.params?.arguments ?? {}) as Record<string, unknown>;
      const output = executeTool(cwd, toolName, toolArgs);
      sendJson(
        {
          jsonrpc: "2.0",
          id: req.id,
          result: {
            content: [{ type: "text", text: JSON.stringify(output, null, 2) }],
          },
        },
        useContentLength,
      );
      return;
    }

    sendJson(
      {
        jsonrpc: "2.0",
        id: req.id,
        error: { code: -32601, message: `Method not found: ${req.method}` },
      },
      useContentLength,
    );
  };

  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk: string) => {
    buffer += chunk;

    while (buffer.length > 0) {
      if (buffer.startsWith("Content-Length:")) {
        useContentLength = true;
        const headerEnd = buffer.indexOf("\r\n\r\n");
        if (headerEnd === -1) break;
        const header = buffer.slice(0, headerEnd);
        const match = header.match(/Content-Length:\s*(\d+)/i);
        if (!match) break;
        const bodyLen = Number(match[1]);
        const rest = buffer.slice(headerEnd + 4);
        if (Buffer.byteLength(rest, "utf8") < bodyLen) break;
        const body = rest.slice(0, bodyLen);
        buffer = rest.slice(bodyLen);
        try {
          handleRequest(JSON.parse(body) as JsonRpcRequest);
        } catch {
          // ignore malformed packet
        }
      } else {
        const nl = buffer.indexOf("\n");
        if (nl === -1) break;
        const line = buffer.slice(0, nl).trim();
        buffer = buffer.slice(nl + 1);
        if (!line) continue;
        try {
          handleRequest(JSON.parse(line) as JsonRpcRequest);
        } catch {
          // ignore malformed line
        }
      }
    }
  });

  await new Promise<void>((resolve) => {
    process.stdin.on("end", () => resolve());
  });
}
