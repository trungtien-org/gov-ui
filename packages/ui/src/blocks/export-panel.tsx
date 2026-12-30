/**
 * @registry name="export-panel" type="block" title="Official Report Export Panel" description="Multi-format export panel for downloading administrative reports and academic data as PDF A4, CSV, JSON, or JSX." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

export interface ExportPanelProps {
  payload?: unknown;
  className?: string;
}

function downloadText(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ExportPanel({
  payload = {
    agency: "MHU-DEMO",
    period: "Q4-2026",
    onTimeRate: "99.4%",
    signedDecrees: 428,
  },
  className,
}: ExportPanelProps) {
  const [format, setFormat] = React.useState<"json" | "csv" | "jsx">("json");
  const [status, setStatus] = React.useState<{ text: string; isError?: boolean } | null>(null);

  const jsonOutput = React.useMemo(() => JSON.stringify(payload, null, 2), [payload]);
  const csvOutput = React.useMemo(() => {
    if (payload && typeof payload === "object" && !Array.isArray(payload)) {
      const entries = Object.entries(payload as Record<string, unknown>);
      const header = entries.map(([k]) => `"${k.replaceAll('"', '""')}"`).join(",");
      const row = entries.map(([, v]) => `"${String(v).replaceAll('"', '""')}"`).join(",");
      return `${header}\n${row}`;
    }
    return `"value"\n"${String(payload).replaceAll('"', '""')}"`;
  }, [payload]);
  const jsxOutput = `<ExportPanel payload={${jsonOutput}} />`;
  const activeOutput = format === "csv" ? csvOutput : format === "jsx" ? jsxOutput : jsonOutput;

  const handleDownload = (target: "csv" | "json") => {
    setFormat(target);
    try {
      if (target === "csv") {
        downloadText("bao-cao-mau.csv", "\uFEFF" + csvOutput, "text/csv;charset=utf-8;");
        setStatus({ text: "Đã tạo và tải xuống tệp bao-cao-mau.csv (UTF-8)." });
      } else {
        downloadText("bao-cao-mau.json", jsonOutput, "application/json;charset=utf-8;");
        setStatus({ text: "Đã tạo và tải xuống tệp bao-cao-mau.json." });
      }
    } catch {
      setStatus({ text: "Không thể tải tệp xuống trong môi trường trình duyệt này.", isError: true });
    }
  };

  const handleCopyJsx = async () => {
    setFormat("jsx");
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(jsxOutput);
      setStatus({ text: "Đã sao chép đoạn mã JSX thật vào bộ nhớ tạm." });
    } catch {
      setStatus({ text: "Trình duyệt chặn ghi bộ nhớ tạm — hãy sao chép trực tiếp từ khung mã bên dưới.", isError: true });
    }
  };

  const handlePrint = () => {
    try {
      window.print();
      setStatus({ text: "Đã mở hộp thoại in A4 của trình duyệt (lưu PDF từ hộp thoại in)." });
    } catch {
      setStatus({ text: "Trình duyệt không hỗ trợ gọi in trực tiếp.", isError: true });
    }
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Xuất Báo cáo & Hồ sơ Chuẩn</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={handlePrint}>
            In / Lưu PDF A4
          </Button>
          <Button variant={format === "csv" ? "secondary" : "outline"} size="sm" onClick={() => handleDownload("csv")}>
            Xuất CSV
          </Button>
          <Button variant={format === "json" ? "secondary" : "outline"} size="sm" onClick={() => handleDownload("json")}>
            Xuất JSON
          </Button>
          <Button variant={format === "jsx" ? "secondary" : "outline"} size="sm" onClick={handleCopyJsx}>
            Sao chép JSX
          </Button>
        </div>
        <pre className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] p-3 text-xs font-mono overflow-x-auto">
          {activeOutput}
        </pre>
        {status && (
          <div
            role="status"
            className={cn(
              "text-xs font-semibold",
              status.isError ? "text-[var(--gov-danger-fg)]" : "text-[var(--gov-success-fg)]",
            )}
          >
            {status.isError ? "!" : "✓"} {status.text}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
