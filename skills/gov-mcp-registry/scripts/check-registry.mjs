#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const regPath = path.resolve(process.cwd(), "apps/web/public/r/registry.json");
if (!fs.existsSync(regPath)) {
  console.error("FAIL: apps/web/public/r/registry.json not found. Run npm run build:registry.");
  process.exit(1);
}
const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));
if (!Array.isArray(reg.items) || reg.items.length < 100) {
  console.error(`FAIL: Expected >= 100 registry items, got ${reg.items?.length ?? 0}`);
  process.exit(1);
}
console.log(`PASS: Gov UI registry verified (${reg.items.length} items).`);
