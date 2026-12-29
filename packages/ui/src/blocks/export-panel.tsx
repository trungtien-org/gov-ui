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

export function ExportPanel({
  payload = {
    agency: "MHU-DEMO",
    period: "Q4-2026",
    onTimeRate: "99.4%",
    signedDecrees: 428,
  },
  className,
}: ExportPanelProps) {
  const [status, setStatus] = React.useState<string | null>(null);

  const trigger = (format: string) => {
    setStatus(`Đã chuẩn bị tệp báo cáo định dạng ${format} (hợp lệ UTF-8 tiếng Việt).`);
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Xuất Báo cáo & Hồ sơ Chuẩn</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={() => trigger("PDF A4 (NĐ30)")}>
            Xuất PDF A4
          </Button>
          <Button variant="outline" size="sm" onClick={() => trigger("CSV (Excel)")}>
            Xuất CSV
          </Button>
          <Button variant="outline" size="sm" onClick={() => trigger("JSON")}>
            Xuất JSON
          </Button>
          <Button variant="outline" size="sm" onClick={() => trigger("JSX")}>
            Sao chép JSX
          </Button>
        </div>
        <pre className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] p-3 text-xs font-mono overflow-x-auto">
          {JSON.stringify(payload, null, 2)}
        </pre>
        {status && (
          <div role="status" className="text-xs font-semibold text-[var(--gov-success)]">
            ✓ {status}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
