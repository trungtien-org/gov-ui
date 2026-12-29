#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const target = path.resolve(process.cwd(), "packages/ui/src/blocks/official-document-viewer.tsx");
const text = fs.readFileSync(target, "utf8");
const hasDiacritics = /[ăâđêôơưĂÂĐÊÔƠƯáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/.test(text);
const isNfc = text === text.normalize("NFC");
if (!hasDiacritics || !isNfc) {
  console.error("FAIL: Vietnamese text missing diacritics or not NFC normalized.");
  process.exit(1);
}
console.log("PASS: Vietnamese UTF-8 NFC diacritics verified.");
