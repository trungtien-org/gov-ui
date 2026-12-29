#!/usr/bin/env node
/**
 * Guard: Ensure 100% example-only data across gov-ui source, docs, and skills.
 *
 * Fails immediately if any real Vietnamese government/university domain, real
 * hotline, real ministry/university name, or real CA provider string appears.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const SCAN_TARGETS = [
  "packages/ui/src",
  "packages/cli/src",
  "apps/web/src",
  "docs",
  "skills",
  "README.md",
  "packages/ui/README.md",
  "packages/cli/README.md",
];

const FORBIDDEN_PATTERNS = [
  { label: "dichvucong.gov.vn", re: /dichvucong\.gov\.vn/i },
  { label: "daotao.edu.vn", re: /daotao\.edu\.vn/i },
  { label: "vnu.edu.vn", re: /vnu\.edu\.vn/i },
  { label: "portal.gov.vn", re: /portal\.gov\.vn/i },
  { label: "1800 1096", re: /1800\s*1096/i },
  { label: "1900 1009", re: /1900\s*1009/i },
  { label: "(024) 3754", re: /3754\s*(7865|7064|9102)/i },
  { label: "Văn phòng Chính phủ", re: /Văn phòng Chính phủ/i },
  { label: "Bộ Giáo dục", re: /Bộ Giáo dục/i },
  { label: "Bộ GD&ĐT", re: /Bộ GD&ĐT/i },
  { label: "Đại học Quốc gia", re: /Đại học Quốc gia/i },
  { label: "ĐẠI HỌC QUỐC GIA", re: /ĐẠI HỌC QUỐC GIA/ },
  { label: "ĐHQGHN / ĐHQG", re: /ĐHQG/i },
  { label: "VNPT-CA", re: /VNPT-CA/i },
  { label: "Viettel-CA", re: /Viettel-CA/i },
  { label: "Ban Cơ yếu", re: /Ban Cơ yếu/i },
  { label: "VGCA", re: /\bVGCA\b/ },
  { label: "Cổng Dịch vụ công Quốc gia", re: /Cổng Dịch vụ công Quốc gia/i },
  { label: "Cổng DVCQG", re: /Cổng DVCQG/i },
  { label: "UBND Thành phố Đà Nẵng", re: /UBND Thành phố Đà Nẵng/i },
  { label: "Sở Thông tin và Truyền thông TP.HCM", re: /Sở Thông tin và Truyền thông TP\.HCM/i },
];

function walkFiles(targetPath, out = []) {
  const full = path.join(ROOT, targetPath);
  if (!fs.existsSync(full)) return out;
  const stat = fs.statSync(full);
  if (stat.isFile()) {
    out.push(full);
    return out;
  }
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === ".git") {
      continue;
    }
    const nextRel = path.join(targetPath, entry.name);
    if (entry.isDirectory()) {
      walkFiles(nextRel, out);
    } else if (/\.(ts|tsx|js|jsx|mjs|cjs|css|md|json|html)$/i.test(entry.name)) {
      out.push(path.join(ROOT, nextRel));
    }
  }
  return out;
}

function main() {
  const files = [];
  for (const target of SCAN_TARGETS) {
    walkFiles(target, files);
  }

  const violations = [];
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    const lines = content.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      for (const rule of FORBIDDEN_PATTERNS) {
        if (rule.re.test(line)) {
          violations.push({
            file: path.relative(ROOT, file),
            line: i + 1,
            rule: rule.label,
            snippet: line.trim().slice(0, 120),
          });
        }
      }
    }
  }

  if (violations.length > 0) {
    console.error(
      `[check-no-real-entities] FAIL: Found ${violations.length} real agency/domain/hotline reference(s):`,
    );
    for (const v of violations) {
      console.error(`  - ${v.file}:${v.line} [${v.rule}] -> ${v.snippet}`);
    }
    process.exit(1);
  }

  console.log(
    `[check-no-real-entities] PASS: Scanned ${files.length} files — 0 real government/university domains, agencies, CA providers, or hotlines found.`,
  );
}

main();
