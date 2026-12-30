/**
 * @registry name="studio-wcag-audit" type="block" title="WCAG 2.2 AAA & Citizen Accessibility Studio" description="Interactive WCAG 2.2 AA/AAA contrast ratio calculator, citizen font scale tester (A-/A/A+), and GOV.UK #FFDD00 keyboard focus simulator." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { GovProvider } from "../provider/GovProvider";
import type { GovScale } from "../lib/types";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function computeContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const PRESET_PAIRS = [
  { label: "Civic AAA Ink (#0B0C0C / #FFFFFF)", fg: "#0B0C0C", bg: "#FFFFFF" },
  { label: "GOV.UK Focus (#0B0C0C / #FFDD00)", fg: "#0B0C0C", bg: "#FFDD00" },
  { label: "GOV.UK Green (#FFFFFF / #00703C)", fg: "#FFFFFF", bg: "#00703C" },
  { label: "Gov Portal Crimson (#FFFFFF / #B91C1C)", fg: "#FFFFFF", bg: "#B91C1C" },
  { label: "University Navy (#FFFFFF / #0F3D7A)", fg: "#FFFFFF", bg: "#0F3D7A" },
];

export interface WcagAuditStudioProps {
  className?: string;
}

export function WcagAuditStudio({ className }: WcagAuditStudioProps) {
  const [fg, setFg] = React.useState("#0B0C0C");
  const [bg, setBg] = React.useState("#FFFFFF");
  const [previewScale, setPreviewScale] = React.useState<GovScale>("md");
  const [simulateFocus, setSimulateFocus] = React.useState(true);

  const ratio = computeContrastRatio(fg, bg);
  const passAA = ratio >= 4.5;
  const passAAA = ratio >= 7.0;

  return (
    <div className={cn("grid lg:grid-cols-2 gap-5 items-start", className)}>
      <Card>
        <CardHeader shaded>
          <CardTitle>Phòng Kiểm định Tương phản WCAG 2.2 AA / AAA</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1 text-xs font-semibold">
              <span>Màu chữ (Foreground)</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={fg}
                  onChange={(e) => setFg(e.target.value)}
                  className="h-9 w-11 cursor-pointer border border-[var(--gov-border)]"
                />
                <span className="font-mono text-xs uppercase">{fg}</span>
              </div>
            </label>
            <label className="space-y-1 text-xs font-semibold">
              <span>Màu nền (Background)</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bg}
                  onChange={(e) => setBg(e.target.value)}
                  className="h-9 w-11 cursor-pointer border border-[var(--gov-border)]"
                />
                <span className="font-mono text-xs uppercase">{bg}</span>
              </div>
            </label>
          </div>

          <div
            className="rounded-[var(--gov-radius-sm)] border-2 border-[var(--gov-border-strong)] p-5 space-y-2"
            style={{ backgroundColor: bg, color: fg }}
          >
            <div className="text-xs font-mono font-semibold uppercase">
              Tỷ lệ tương phản: {ratio.toFixed(2)}:1
            </div>
            <div className="text-lg font-semibold">
              Cổng Dịch vụ công Minh họa — Tiếng Việt có dấu rõ nét
            </div>
            <p className="text-sm">
              “Đảm bảo mọi công dân, người cao tuổi và người khiếm thị đều đọc rõ văn bản hành chính.”
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant={passAA ? "success" : "danger"}>
              WCAG AA (≥ 4.5:1): {passAA ? "ĐẠT" : "CHƯA ĐẠT"}
            </Badge>
            <Badge variant={passAAA ? "success" : "warning"}>
              WCAG AAA (≥ 7.0:1): {passAAA ? "ĐẠT" : "CHƯA ĐẠT"}
            </Badge>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-[var(--gov-muted)]">Cặp màu chuẩn Gov UI:</div>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_PAIRS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setFg(p.fg);
                    setBg(p.bg);
                  }}
                  className="px-2.5 py-1 text-[0.6875rem] font-semibold rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] hover:border-[var(--gov-primary)] cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <GovProvider
        target="self"
        theme="civic-aaa"
        mode="light"
        scale={previewScale}
        className="p-4 border border-[var(--gov-border)] rounded-[var(--gov-radius)]"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-semibold text-[0.875em]">Mô phỏng Cỡ chữ Công dân & Focus GOV.UK</div>
            <div className="flex gap-1">
              {(["sm", "md", "lg"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={previewScale === s}
                  onClick={() => setPreviewScale(s)}
                  className={cn(
                    "px-2.5 py-1 text-[0.75em] font-medium border border-[var(--gov-border)] cursor-pointer",
                    previewScale === s
                      ? "bg-[var(--gov-text)] text-[var(--gov-bg)]"
                      : "bg-[var(--gov-surface)] text-[var(--gov-text)]",
                  )}
                >
                  {s === "sm" ? "A-" : s === "md" ? "A" : "A+"}
                </button>
              ))}
            </div>
          </div>

          <p className="text-[0.8125em] leading-relaxed">
            Thử nhấn phím <kbd className="border border-[var(--gov-border)] px-1 font-mono text-[0.75em]">Tab</kbd> hoặc bật mô phỏng bên dưới để xem vòng lấy nét màu vàng <span className="font-semibold">#FFDD00</span> kèm gạch chân đen <span className="font-semibold">3px</span> chuẩn GOV.UK.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSimulateFocus((v) => !v)}
              style={
                simulateFocus
                  ? {
                      backgroundColor: "#FFDD00",
                      color: "#0B0C0C",
                      boxShadow: "0 -2px #FFDD00, 0 3px #0B0C0C",
                    }
                  : undefined
              }
              className="px-3.5 py-1.5 font-medium text-[0.8125em] border border-[var(--gov-border)] cursor-pointer"
            >
              {simulateFocus ? "Đang mô phỏng Focus #FFDD00" : "Bật mô phỏng Focus"}
            </button>
            <Button variant="primary">Nộp hồ sơ (GOV.UK Green)</Button>
          </div>
        </div>
      </GovProvider>
    </div>
  );
}
