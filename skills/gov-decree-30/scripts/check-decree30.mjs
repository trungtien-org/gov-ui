#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const file = path.resolve(process.cwd(), "packages/ui/src/blocks/official-document-viewer.tsx");
const src = fs.readFileSync(file, "utf8");
const required = [
  "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM",
  "Độc lập - Tự do - Hạnh phúc",
  "Nơi nhận:",
  "DigitalSignatureBadge",
  "gov-a4-sheet",
];
const missing = required.filter((token) => !src.includes(token));
if (missing.length > 0) {
  console.error("FAIL: Missing Decree 30 elements:", missing.join(", "));
  process.exit(1);
}
console.log("PASS: OfficialDocumentViewer includes all mandatory Nghị định 30/2020/NĐ-CP elements.");
