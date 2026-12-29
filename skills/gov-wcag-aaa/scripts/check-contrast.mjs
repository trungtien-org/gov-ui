#!/usr/bin/env node
/**
 * Audit Gov UI institutional color pairs against WCAG 2.2 AA (4.5:1) & AAA (7.0:1).
 */
function hexToRgb(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function lum(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) {
  const l1 = lum(a);
  const l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const PAIRS = [
  ["gov-portal ink/bg", "#111827", "#F8F9FA", 7.0],
  ["gov-portal primary/fg", "#FFFFFF", "#B91C1C", 4.5],
  ["university ink/bg", "#0F172A", "#F4F7FC", 7.0],
  ["university primary/fg", "#FFFFFF", "#0F3D7A", 7.0],
  ["admin-ops ink/bg", "#0F172A", "#F1F5F9", 7.0],
  ["civic-aaa ink/bg", "#0B0C0C", "#FFFFFF", 7.0],
  ["civic-aaa focus/ink", "#0B0C0C", "#FFDD00", 7.0],
  ["civic-aaa primary/fg", "#FFFFFF", "#00703C", 4.5],
  ["decree-doc ink/paper", "#1E293B", "#FFFFFF", 7.0],
];

let failed = 0;
for (const [label, fg, bg, min] of PAIRS) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${label.padEnd(26)} ${r.toFixed(2)}:1 (min ${min}:1)`);
}
process.exit(failed > 0 ? 1 : 0);
