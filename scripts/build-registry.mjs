#!/usr/bin/env node
/**
 * Gov UI Registry, llms.txt & sitemap.xml Generator
 *
 * Scans packages/ui/src/components/*.tsx and packages/ui/src/blocks/*.tsx for @registry
 * JSDoc pragmas, combines them with core base items (gov-styles, gov-provider,
 * gov-icons), rewrites relative imports to @/lib/gov/* and @/components/ui/gov/*,
 * emits full-URL registryDependencies for `npx shadcn@latest add`, and generates
 * apps/web/public/r/*.json, registry.json, llms.txt, and sitemap.xml.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const UI_SRC = path.join(ROOT, "packages", "ui", "src");
const PUBLIC_DIR = path.join(ROOT, "apps", "web", "public");
const REGISTRY_DIR = path.join(PUBLIC_DIR, "r");

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const REGISTRY_SCHEMA = "https://ui.shadcn.com/schema/registry.json";

const DEFAULT_BASE_URL = (
  process.env.GOV_REGISTRY_BASE_URL ||
  "https://trungtien-org.github.io/gov-ui"
).replace(/\/+$/, "");

function toRegistryDepUrl(dep) {
  if (/^https?:\/\//i.test(dep)) return dep;
  const slug = dep.replace(/\.json$/i, "");
  return `${DEFAULT_BASE_URL}/r/${slug}.json`;
}

function parseRegistryPragma(source) {
  const blockMatch = source.match(/\/\*\*[\s\S]*?@registry([\s\S]*?)\*\//);
  if (!blockMatch) return null;

  const body = blockMatch[1];
  const attrs = {};
  const attrRegex = /(\w+)\s*=\s*"([^"]*)"/g;
  let match;
  while ((match = attrRegex.exec(body)) !== null) {
    attrs[match[1]] = match[2].trim();
  }

  if (!attrs.name) return null;
  return attrs;
}

function splitCsv(value) {
  if (!value) return [];
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function toRegistryType(rawType) {
  switch (rawType) {
    case "block":
      return "registry:block";
    case "style":
      return "registry:style";
    case "lib":
      return "registry:lib";
    case "ui":
    default:
      return "registry:ui";
  }
}

function readUiFile(relPath) {
  const fullPath = path.join(UI_SRC, relPath);
  return fs.readFileSync(fullPath, "utf8");
}

function countGovIcons() {
  const source = readUiFile("icons/GovIcon.tsx");
  const mapMatch = source.match(
    /export const GOV_ICONS\s*=\s*\{([\s\S]*?)\}\s*as const;/,
  );
  if (!mapMatch) {
    throw new Error("Could not locate GOV_ICONS map in icons/GovIcon.tsx");
  }
  const entries = mapMatch[1].match(/^\s*[A-Za-z0-9_]+Icon\s*(?::|,)/gm);
  return entries ? entries.length : 0;
}

const GOV_ICON_COUNT = countGovIcons();

/**
 * Rewrite relative source imports inside registry items so they resolve cleanly
 * inside any standard Vite/Next.js + Tailwind v4 project with `@/* -> ./src/*`.
 */
function rewriteImportsForRegistry(content, kind) {
  return content.replace(
    /((?:from|import)\s+["'])(\.[^"']+)(["'])/g,
    (full, prefix, spec, suffix) => {
      if (kind === "provider") {
        if (spec === "../lib/types") return `${prefix}@/lib/gov/types${suffix}`;
        if (spec === "../lib/cn") return `${prefix}@/lib/gov/cn${suffix}`;
        return full;
      }
      if (kind === "icons-index") {
        if (spec === "./GovIcon") return `${prefix}./gov-icon${suffix}`;
        return full;
      }
      // components & blocks -> installed under src/components/ui/gov/
      if (spec === "../lib/cn") return `${prefix}@/lib/gov/cn${suffix}`;
      if (spec === "../lib/types") return `${prefix}@/lib/gov/types${suffix}`;
      if (spec === "../provider/GovProvider") {
        return `${prefix}@/components/ui/gov/gov-provider${suffix}`;
      }
      if (spec === "../icons/GovIcon") {
        return `${prefix}@/components/ui/gov/icons/gov-icon${suffix}`;
      }
      if (spec === "../icons" || spec === "../icons/index") {
        return `${prefix}@/components/ui/gov/icons${suffix}`;
      }
      if (spec.startsWith("../components/")) {
        const target = spec.slice("../components/".length).replace(/\.(ts|tsx)$/, "");
        return `${prefix}@/components/ui/gov/${target}${suffix}`;
      }
      if (spec.startsWith("../blocks/")) {
        const target = spec.slice("../blocks/".length).replace(/\.(ts|tsx)$/, "");
        return `${prefix}@/components/ui/gov/${target}${suffix}`;
      }
      if (spec.startsWith("./")) {
        const target = spec.slice(2).replace(/\.(ts|tsx)$/, "");
        return `${prefix}@/components/ui/gov/${target}${suffix}`;
      }
      return full;
    },
  );
}

function inferNpmDeps(content, declared) {
  const deps = new Set(declared);
  const pkgRe = /(?:from|import)\s+["']([^."'\/][^"']*)["']/g;
  let match;
  while ((match = pkgRe.exec(content)) !== null) {
    const spec = match[1];
    if (spec === "react" || spec === "react-dom" || spec.startsWith("react/") || spec.startsWith("node:")) {
      continue;
    }
    const pkgName = spec.startsWith("@")
      ? spec.split("/").slice(0, 2).join("/")
      : spec.split("/")[0];
    if (pkgName) deps.add(pkgName);
  }
  return Array.from(deps).sort();
}

function collectBaseItems() {
  const themeNames = ["gov-portal", "university", "admin-ops", "civic-aaa", "decree-doc"];
  const styleFiles = [
    "styles/tokens.css",
    ...themeNames.map((t) => `styles/themes/${t}.css`),
    "styles/index.css",
  ].map((relPath) => ({
    path: `gov-ui/${relPath}`,
    type: "registry:file",
    target: `src/${relPath.replace(/^styles\//, "styles/gov-ui/")}`,
    content: readUiFile(relPath),
  }));

  const providerFiles = [
    {
      path: "gov-ui/lib/types.ts",
      type: "registry:lib",
      target: "src/lib/gov/types.ts",
      content: readUiFile("lib/types.ts"),
    },
    {
      path: "gov-ui/lib/cn.ts",
      type: "registry:lib",
      target: "src/lib/gov/cn.ts",
      content: readUiFile("lib/cn.ts"),
    },
    {
      path: "gov-ui/provider/GovProvider.tsx",
      type: "registry:ui",
      target: "src/components/ui/gov/gov-provider.tsx",
      content: rewriteImportsForRegistry(readUiFile("provider/GovProvider.tsx"), "provider"),
    },
  ];

  const iconFiles = [
    {
      path: "gov-ui/icons/GovIcon.tsx",
      type: "registry:ui",
      target: "src/components/ui/gov/icons/gov-icon.tsx",
      content: readUiFile("icons/GovIcon.tsx"),
    },
    {
      path: "gov-ui/icons/index.ts",
      type: "registry:ui",
      target: "src/components/ui/gov/icons/index.ts",
      content: rewriteImportsForRegistry(readUiFile("icons/index.ts"), "icons-index"),
    },
  ];

  return [
    {
      $schema: ITEM_SCHEMA,
      name: "gov-styles",
      type: "registry:style",
      title: "Gov UI Styles & 5 Institutional Themes",
      description:
        "Core --gov-* CSS tokens, citizen font scale (A-/A/A+), high contrast, @media print A4 Decree 30 rules, and all 5 institutional themes (gov-portal, university, admin-ops, civic-aaa, decree-doc) in Light & Dark modes.",
      dependencies: [],
      registryDependencies: [],
      files: styleFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "gov-provider",
      type: "registry:ui",
      title: "GovProvider & Citizen Accessibility Context",
      description:
        "Context provider managing data-gov-theme, data-gov-mode, data-gov-scale (sm/md/lg), highContrast, reducedMotion, and scoped stages (target='self').",
      dependencies: ["clsx", "tailwind-merge"],
      registryDependencies: [toRegistryDepUrl("gov-styles")],
      files: providerFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "gov-icons",
      type: "registry:ui",
      title: `Gov Civic & Academic Icons (${GOV_ICON_COUNT} × 24x24)`,
      description: `${GOV_ICON_COUNT} custom civic, government, legal Decree 30, and university vector SVG icons with GOV_ICONS map, GOV_ICON_NAMES array, and VI/EN category metadata.`,
      dependencies: [],
      registryDependencies: [],
      files: iconFiles,
    },
  ];
}

function inferRegistryDeps(content, declared) {
  const deps = new Set(declared);
  const importRe = /(?:from|import)\s+["'](\.[^"']+)["']/g;
  let match;
  while ((match = importRe.exec(content)) !== null) {
    const spec = match[1];
    if (spec.startsWith("../lib/") || spec.startsWith("../provider/")) {
      deps.add("gov-provider");
    } else if (spec.startsWith("../icons")) {
      deps.add("gov-icons");
    } else if (spec.startsWith("../components/")) {
      const target = spec.slice("../components/".length).split("/")[0];
      if (target && target !== "index") {
        deps.add(target.replace(/\.(ts|tsx)$/, ""));
      }
    } else if (spec.startsWith("../blocks/")) {
      const target = spec.slice("../blocks/".length).split("/")[0];
      if (target && target !== "index") {
        deps.add(target.replace(/\.(ts|tsx)$/, ""));
      }
    } else if (spec.startsWith("./")) {
      const target = spec.slice(2).split("/")[0].replace(/\.(ts|tsx)$/, "");
      if (target && target !== "index") {
        deps.add(target);
      }
    }
  }
  return Array.from(deps).sort().map(toRegistryDepUrl);
}

function scanDirectoryItems(subdir, defaultType) {
  const dir = path.join(UI_SRC, subdir);
  if (!fs.existsSync(dir)) return [];

  const entries = fs
    .readdirSync(dir)
    .filter(
      (file) =>
        file.endsWith(".tsx") &&
        !file.endsWith(".test.tsx") &&
        !file.endsWith(".spec.tsx") &&
        file !== "index.tsx",
    )
    .sort();

  const items = [];
  for (const file of entries) {
    const fullPath = path.join(dir, file);
    const rawContent = fs.readFileSync(fullPath, "utf8");
    const pragma = parseRegistryPragma(rawContent);
    if (!pragma) {
      console.warn(`[build-registry] Skipping ${subdir}/${file}: missing @registry pragma`);
      continue;
    }

    const type = toRegistryType(pragma.type || defaultType);
    const registryDependencies = inferRegistryDeps(
      rawContent,
      splitCsv(pragma.registryDependencies),
    );
    const dependencies = inferNpmDeps(rawContent, splitCsv(pragma.dependencies));
    const rewrittenContent = rewriteImportsForRegistry(rawContent, subdir);

    items.push({
      $schema: ITEM_SCHEMA,
      name: pragma.name,
      type,
      title: pragma.title || pragma.name,
      description: pragma.description || "",
      dependencies,
      registryDependencies,
      files: [
        {
          path: `gov-ui/${subdir}/${file}`,
          type,
          target: `src/components/ui/gov/${file}`,
          content: rewrittenContent,
        },
      ],
    });
  }

  return items;
}

function generateLlmsTxt(items) {
  const baseItems = items.filter((item) =>
    ["gov-styles", "gov-provider", "gov-icons"].includes(item.name),
  );
  const uiItems = items.filter(
    (item) =>
      item.type === "registry:ui" &&
      !["gov-provider", "gov-icons"].includes(item.name),
  );
  const blockItems = items.filter((item) => item.type === "registry:block");

  const formatList = (list) =>
    list
      .map(
        (item) =>
          `- **${item.title}** (\`${item.name}\`): ${item.description} — Docs: \`${DEFAULT_BASE_URL}/docs/${item.name}\` · Registry: \`${DEFAULT_BASE_URL}/r/${item.name}.json\``,
      )
      .join("\n");

  return `# Gov UI (@trungtien-org/gov-ui v2.3.0)

> Authoritative, WCAG 2.2 AA/AAA React 19 & Tailwind CSS v4 component library built for Universities, Research Institutes, Public Service Portals, and Government Agencies. Standard crisp typography (Be Vietnam Pro, Inter, Source Serif 4, IBM Plex Mono) with 5 distinct institutional themes (\`gov-portal\`, \`university\`, \`admin-ops\`, \`civic-aaa\`, \`decree-doc\`) × Light/Dark × Citizen Font Scale (\`A- / A / A+\`), Vietnamese Decree 30/2020/ND-CP A4 document formatting, GOV.UK ErrorSummary & #FFDD00 focus states, and ${GOV_ICON_COUNT} custom civic & academic SVG icons.
> Note: All live demo domains (\`*.example.vn\`), agencies, certificates (\`Demo-CA\`), and hotlines (\`1800 0000\`) are fictional examples and do not represent any real government agency or university.

## Installation

### Option 1: shadcn-compatible Registry JSON (Recommended — works immediately)
\`\`\`bash
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/gov-provider.json
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/official-banner.json
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/official-document-viewer.json
\`\`\`

\`\`\`tsx
import "@/styles/gov-ui/index.css";
import { GovProvider } from "@/components/ui/gov/gov-provider";
import { OfficialBanner } from "@/components/ui/gov/official-banner";
import { OfficialDocumentViewer } from "@/components/ui/gov/official-document-viewer";

export function App() {
  return (
    <GovProvider defaultTheme="gov-portal" defaultMode="light" defaultScale="md">
      <OfficialBanner />
      <OfficialDocumentViewer />
    </GovProvider>
  );
}
\`\`\`

### Option 2: Self-contained CLI & stdio MCP Server (@trungtien-org/gov-ui-cli)
\`\`\`bash
gov-ui init
gov-ui list
gov-ui add gov-provider official-banner official-document-viewer
gov-ui skill list
gov-ui skill add all
gov-ui mcp
\`\`\`

## Institutional Themes & Attributes
- \`data-gov-theme\`: \`"gov-portal"\` | \`"university"\` | \`"admin-ops"\` | \`"civic-aaa"\` | \`"decree-doc"\`
- \`data-gov-mode\`: \`"light"\` | \`"dark"\`
- \`data-gov-scale\`: \`"sm"\` (A-) | \`"md"\` (A) | \`"lg"\` (A+)
- \`data-gov-contrast\`: \`"normal"\` | \`"high"\`

## Typography Stack (Vietnamese Diacritic Safe)
- UI Sans: \`"Be Vietnam Pro", "Inter", system-ui, sans-serif\`
- Decree 30 / Legal Serif: \`"Source Serif 4", "Times New Roman", Georgia, serif\`
- Dossier Codes / Student IDs (\`tabular-nums\`): \`"IBM Plex Mono", ui-monospace, monospace\`

## Foundation Registry Items (${baseItems.length})
${formatList(baseItems)}

## Base UI Primitives (${uiItems.length})
${formatList(uiItems)}

## Public-Sector, University, Enterprise, Studio & Template Blocks (${blockItems.length})
${formatList(blockItems)}

## Full Registry Index & Routes
- Live Docs: \`${DEFAULT_BASE_URL}/\`
- Registry JSON: \`${DEFAULT_BASE_URL}/r/registry.json\`
- LLMs guide: \`${DEFAULT_BASE_URL}/llms.txt\`
- Sitemap: \`${DEFAULT_BASE_URL}/sitemap.xml\`
`;
}

function generateSitemapXml(items) {
  const staticRoutes = [
    "",
    "/components",
    "/blocks",
    "/studios",
    "/templates",
    "/icons",
    "/skills",
    "/releases",
  ];
  const docRoutes = items.map((item) => `/docs/${item.name}`);
  const allUrls = [...staticRoutes, ...docRoutes].map(
    (route) => `  <url>\n    <loc>${DEFAULT_BASE_URL}${route || "/"}</loc>\n  </url>`,
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.join("\n")}
</urlset>
`;
}

function main() {
  const baseItems = collectBaseItems();
  const componentItems = scanDirectoryItems("components", "ui");
  const blockItems = scanDirectoryItems("blocks", "block");
  const allItems = [...baseItems, ...componentItems, ...blockItems];

  fs.rmSync(REGISTRY_DIR, { recursive: true, force: true });
  fs.mkdirSync(REGISTRY_DIR, { recursive: true });

  for (const item of allItems) {
    const outPath = path.join(REGISTRY_DIR, `${item.name}.json`);
    fs.writeFileSync(outPath, `${JSON.stringify(item, null, 2)}\n`, "utf8");
  }

  const registryIndex = {
    $schema: REGISTRY_SCHEMA,
    name: "gov-ui",
    homepage: DEFAULT_BASE_URL,
    items: allItems.map(({ $schema: _s, files, ...meta }) => ({
      ...meta,
      files: files.map(({ path: filePath, type, target }) => ({
        path: filePath,
        type,
        ...(target ? { target } : {}),
      })),
    })),
  };

  fs.writeFileSync(
    path.join(REGISTRY_DIR, "registry.json"),
    `${JSON.stringify(registryIndex, null, 2)}\n`,
    "utf8",
  );

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "llms.txt"),
    generateLlmsTxt(allItems),
    "utf8",
  );

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "sitemap.xml"),
    generateSitemapXml(allItems),
    "utf8",
  );

  console.log(
    `[build-registry] Generated ${allItems.length} registry items (${baseItems.length} base, ${componentItems.length} ui, ${blockItems.length} blocks), registry.json, llms.txt, and sitemap.xml`,
  );
}

main();
