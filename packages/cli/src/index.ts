import fs from "node:fs";
import path from "node:path";
import { runMcpServer } from "./commands/mcp";
import { findLocalRegistryDir, handleSkillCommand } from "./commands/skill";

const DEFAULT_REGISTRY_URL = "https://trungtien-org.github.io/gov-ui/r";

interface RegistryFile {
  path: string;
  type: string;
  target?: string;
  content: string;
}

interface RegistryItemPayload {
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: RegistryFile[];
}

interface ParsedArgs {
  command: string;
  positionals: string[];
  registry: string;
  cwd: string;
  overwrite: boolean;
  dryRun: boolean;
  claude: boolean;
  print: boolean;
}

function parseArgs(argv: string[]): ParsedArgs {
  const positionals: string[] = [];
  let registry = process.env.GOV_REGISTRY_URL || DEFAULT_REGISTRY_URL;
  let cwd = process.cwd();
  let overwrite = false;
  let dryRun = false;
  let claude = false;
  let print = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if ((arg === "--registry" || arg === "-r") && argv[i + 1]) {
      registry = argv[++i];
    } else if (arg === "--cwd" && argv[i + 1]) {
      cwd = path.resolve(argv[++i]);
    } else if (arg === "--overwrite") {
      overwrite = true;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--claude") {
      claude = true;
    } else if (arg === "--print") {
      print = true;
    } else if (!arg.startsWith("-")) {
      positionals.push(arg);
    }
  }

  const [command = "help", ...rest] = positionals;
  return {
    command,
    positionals: rest,
    registry: registry.replace(/\/+$/, ""),
    cwd,
    overwrite,
    dryRun,
    claude,
    print,
  };
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return (await res.json()) as T;
}

async function loadItem(name: string, args: ParsedArgs): Promise<RegistryItemPayload> {
  const localDir = findLocalRegistryDir(args.cwd);
  if (localDir) {
    const candidate = path.join(localDir, `${name}.json`);
    if (fs.existsSync(candidate)) {
      return JSON.parse(fs.readFileSync(candidate, "utf8")) as RegistryItemPayload;
    }
  }
  return fetchJson<RegistryItemPayload>(`${args.registry}/${name}.json`);
}

async function cmdInit(args: ParsedArgs): Promise<void> {
  const configPath = path.join(args.cwd, "components.json");
  const config = {
    $schema: "https://ui.shadcn.com/schema.json",
    style: "gov-portal",
    tsx: true,
    tailwind: {
      css: "src/index.css",
      cssVariables: true,
    },
    aliases: {
      components: "@/components",
      utils: "@/lib/cn",
    },
    registries: {
      "@gov-ui": `${args.registry}/{name}.json`,
    },
  };

  if (!args.dryRun) {
    fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
  }
  console.log(`[gov-ui] Initialized ${configPath} with @gov-ui registry.`);
}

async function cmdList(args: ParsedArgs): Promise<void> {
  const localDir = findLocalRegistryDir(args.cwd);
  let items: Array<{ name: string; type: string; title?: string }> = [];

  if (localDir) {
    const raw = JSON.parse(
      fs.readFileSync(path.join(localDir, "registry.json"), "utf8"),
    ) as { items: Array<{ name: string; type: string; title?: string }> };
    items = raw.items;
  } else {
    const raw = await fetchJson<{ items: Array<{ name: string; type: string; title?: string }> }>(
      `${args.registry}/registry.json`,
    );
    items = raw.items;
  }

  console.log(`\nGov UI Registry (${items.length} items)\n`);
  for (const item of items) {
    console.log(`  ${item.name.padEnd(32)} ${item.type.padEnd(16)} ${item.title ?? ""}`);
  }
  console.log("");
}

function normalizeRegistryDep(dep: string): string {
  const cleaned = dep.trim();
  const match = cleaned.match(/\/r\/([a-z0-9-]+)\.json$/i);
  if (match) return match[1];
  return cleaned.replace(/\.json$/i, "");
}

async function cmdAdd(args: ParsedArgs): Promise<void> {
  if (args.positionals.length === 0) {
    console.error("Usage: gov-ui add <component-name> [more...]");
    process.exitCode = 1;
    return;
  }

  const visited = new Set<string>();
  const queue = args.positionals.map(normalizeRegistryDep);
  const npmDeps = new Set<string>();

  while (queue.length > 0) {
    const name = queue.shift()!;
    if (visited.has(name)) continue;
    visited.add(name);

    const item = await loadItem(name, args);
    for (const dep of item.dependencies ?? []) npmDeps.add(dep);
    for (const rawRegDep of item.registryDependencies ?? []) {
      const regDep = normalizeRegistryDep(rawRegDep);
      if (!visited.has(regDep)) queue.push(regDep);
    }

    for (const file of item.files ?? []) {
      const relOut = file.target || path.join("src", file.path);
      const outPath = path.join(args.cwd, relOut);
      if (args.dryRun) {
        console.log(`  [dry-run] write ${relOut}`);
        continue;
      }
      if (!args.overwrite && fs.existsSync(outPath)) {
        console.log(`  = exists ${relOut}`);
        continue;
      }
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, file.content, "utf8");
      console.log(`  + wrote ${relOut}`);
    }
  }

  if (npmDeps.size > 0) {
    console.log(`\nInstall dependencies:\n  npm install ${Array.from(npmDeps).join(" ")}\n`);
  }
}

function printHelp(): void {
  console.log(`
GOV UI CLI (@trungtien-org/gov-ui-cli v2.3.0)
Authoritative WCAG 2.2 AA/AAA UI System for Universities & Public Institutions

Commands:
  gov-ui init                     Initialize components.json with @gov-ui registry
  gov-ui list                     List all 120 registry components & institutional blocks
  gov-ui add <name...>            Install registry items + dependencies into your project
  gov-ui skill [list|add|show]    Inspect or install modular AI skills (.agents/skills or --claude)
  gov-ui mcp                      Start built-in stdio MCP server (8 tools) for AI coding agents
`);
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));
  switch (args.command) {
    case "init":
      await cmdInit(args);
      break;
    case "list":
      await cmdList(args);
      break;
    case "add":
      await cmdAdd(args);
      break;
    case "skill":
      await handleSkillCommand({
        cwd: args.cwd,
        action: args.positionals[0],
        skillArgs: args.positionals.slice(1),
        claude: args.claude,
        overwrite: args.overwrite,
        print: args.print,
      });
      break;
    case "mcp":
      await runMcpServer(args.cwd);
      break;
    default:
      printHelp();
      break;
  }
}

void main();
