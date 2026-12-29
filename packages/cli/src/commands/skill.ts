import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export interface SkillMeta {
  name: string;
  title: string;
  description: string;
  tags: string[];
  scripts?: string[];
}

export function findLocalRegistryDir(cwd: string): string | null {
  const selfDir = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.join(cwd, "apps", "web", "public", "r"),
    path.resolve(selfDir, "assets", "r"),
    path.resolve(selfDir, "..", "assets", "r"),
    path.resolve(selfDir, "..", "..", "..", "apps", "web", "public", "r"),
    path.resolve(selfDir, "..", "..", "..", "..", "apps", "web", "public", "r"),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, "registry.json"))) return dir;
  }
  return null;
}

export function findSkillsDir(cwd: string): string | null {
  const selfDir = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.join(cwd, "skills"),
    path.resolve(selfDir, "assets", "skills"),
    path.resolve(selfDir, "..", "assets", "skills"),
    path.resolve(selfDir, "..", "..", "..", "skills"),
    path.resolve(selfDir, "..", "..", "..", "..", "skills"),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, "catalog.json"))) return dir;
  }
  return null;
}

export function loadSkillCatalog(cwd: string): { dir: string; skills: SkillMeta[] } {
  const dir = findSkillsDir(cwd);
  if (!dir) return { dir: "", skills: [] };
  const raw = JSON.parse(fs.readFileSync(path.join(dir, "catalog.json"), "utf8")) as {
    skills: SkillMeta[];
  };
  return { dir, skills: raw.skills ?? [] };
}

export function readSkillContent(cwd: string, name: string): string | null {
  const dir = findSkillsDir(cwd);
  if (!dir) return null;
  const skillPath = path.join(dir, name, "SKILL.md");
  if (!fs.existsSync(skillPath)) return null;
  return fs.readFileSync(skillPath, "utf8");
}

function copyDirRecursive(src: string, dest: string, overwrite: boolean): void {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath, overwrite);
    } else if (overwrite || !fs.existsSync(destPath)) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

export async function handleSkillCommand(opts: {
  cwd: string;
  action?: string;
  skillArgs: string[];
  claude: boolean;
  overwrite: boolean;
  print: boolean;
}): Promise<void> {
  const { dir, skills } = loadSkillCatalog(opts.cwd);
  const action = opts.action || "list";

  if (action === "list") {
    console.log(`\nGov UI Modular AI Skills (${skills.length})\n`);
    for (const s of skills) {
      console.log(`  ${s.name.padEnd(28)} ${s.title}`);
    }
    console.log("");
    return;
  }

  if (action === "show") {
    const name = opts.skillArgs[0];
    if (!name) {
      console.error("Usage: gov-ui skill show <skill-name>");
      process.exitCode = 1;
      return;
    }
    const content = readSkillContent(opts.cwd, name);
    if (!content) {
      console.error(`Skill not found: ${name}`);
      process.exitCode = 1;
      return;
    }
    console.log(content);
    return;
  }

  if (action === "add") {
    if (!dir) {
      console.error("Could not locate Gov UI skills directory.");
      process.exitCode = 1;
      return;
    }
    const targets =
      opts.skillArgs.length === 0 || opts.skillArgs.includes("all")
        ? skills.map((s) => s.name)
        : opts.skillArgs;
    const baseDest = path.join(opts.cwd, opts.claude ? ".claude" : ".agents", "skills");

    for (const name of targets) {
      const src = path.join(dir, name);
      if (!fs.existsSync(src)) {
        console.error(`Unknown skill: ${name}`);
        process.exitCode = 1;
        continue;
      }
      if (opts.print) {
        console.log(fs.readFileSync(path.join(src, "SKILL.md"), "utf8"));
        continue;
      }
      const dest = path.join(baseDest, name);
      copyDirRecursive(src, dest, opts.overwrite);
      console.log(`  + installed skill ${name} -> ${path.relative(opts.cwd, dest)}`);
    }
    return;
  }

  console.error(`Unknown skill action: ${action}. Use list, show, or add.`);
  process.exitCode = 1;
}
