#!/usr/bin/env node
/**
 * Verify 100% Live Showcase Coverage for Gov UI
 *
 * Ensures every registry:style, registry:ui, and registry:block item in
 * apps/web/public/r/registry.json has a registered live interactive demo entry
 * in apps/web/src/data/ (showcase-ui.tsx / showcase-blocks.tsx / showcase-catalog.tsx).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const REGISTRY_PATH = path.join(ROOT, "apps", "web", "public", "r", "registry.json");
const DATA_DIR = path.join(ROOT, "apps", "web", "src", "data");

function collectSlugsFromDataFiles() {
  const slugs = new Set();
  if (!fs.existsSync(DATA_DIR)) return slugs;

  const files = fs
    .readdirSync(DATA_DIR)
    .filter((f) => f.endsWith(".ts") || f.endsWith(".tsx"));

  const slugRe = /\bslug\s*:\s*["']([a-z0-9-]+)["']/g;
  for (const file of files) {
    const src = fs.readFileSync(path.join(DATA_DIR, file), "utf8");
    let m;
    while ((m = slugRe.exec(src)) !== null) {
      slugs.add(m[1]);
    }
  }
  return slugs;
}

function main() {
  if (!fs.existsSync(REGISTRY_PATH)) {
    console.error(`[verify-showcase-coverage] Missing ${REGISTRY_PATH}. Run npm run build:registry first.`);
    process.exit(1);
  }

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  const required = registry.items.filter(
    (item) =>
      item.type === "registry:ui" ||
      item.type === "registry:block" ||
      item.type === "registry:style",
  );

  const covered = collectSlugsFromDataFiles();
  const missing = required
    .filter((item) => !covered.has(item.name))
    .map((item) => `${item.name} (${item.type})`);

  const registryNames = new Set(registry.items.map((i) => i.name));
  const extra = Array.from(covered).filter((s) => !registryNames.has(s));

  if (missing.length > 0) {
    console.error(
      `[verify-showcase-coverage] FAIL: ${missing.length} registry item(s) missing live demo in apps/web/src/data/:`,
    );
    for (const item of missing) {
      console.error(`  - ${item}`);
    }
    process.exit(1);
  }

  if (extra.length > 0) {
    console.warn(
      `[verify-showcase-coverage] WARN: ${extra.length} extra showcase slug(s) not in registry.json: ${extra.join(", ")}`,
    );
  }

  const uiCount = registry.items.filter((i) => i.type === "registry:ui").length;
  const blockCount = registry.items.filter((i) => i.type === "registry:block").length;
  const styleCount = registry.items.filter((i) => i.type === "registry:style").length;

  console.log(
    `[verify-showcase-coverage] PASS: ${required.length}/${required.length} registry items live in apps/web (${styleCount} style, ${uiCount} ui, ${blockCount} blocks — 0 missing).`,
  );
}

main();
