/**
 * @registry name="uptime-heatmap" type="block" title="Portal SLA Uptime Heatmap" description="90-day public portal availability and SLA monitoring strip for e-Government and University LMS services." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

export interface UptimeHeatmapProps {
  serviceName?: string;
  uptimePercent?: string;
  className?: string;
}

export function UptimeHeatmap({
  serviceName = "Cổng Dịch vụ công Minh họa & Trục Liên thông Văn bản Mẫu",
  uptimePercent = "99.96%",
  className,
}: UptimeHeatmapProps) {
  const days = React.useMemo(
    () =>
      Array.from({ length: 60 }, (_, idx) => {
        const status = idx === 19 ? "degraded" : idx === 44 ? "maintenance" : "ok";
        return { day: 60 - idx, status };
      }),
    [],
  );

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>{serviceName}</CardTitle>
          <Badge variant="success">Vận hành ổn định · {uptimePercent}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div
          role="img"
          aria-label={`Biểu đồ trạng thái vận hành 60 ngày đạt ${uptimePercent}`}
          className="grid grid-cols-15 sm:grid-cols-30 gap-1"
        >
          {days.map((d) => (
            <span
              key={d.day}
              title={`Cách đây ${d.day} ngày: ${
                d.status === "ok"
                  ? "Hoạt động bình thường"
                  : d.status === "maintenance"
                    ? "Bảo trì định kỳ"
                    : "Chậm cục bộ (12 phút)"
              }`}
              className={cn(
                "h-6 rounded-[2px]",
                d.status === "ok"
                  ? "bg-[var(--gov-success)]"
                  : d.status === "maintenance"
                    ? "bg-[var(--gov-info)]"
                    : "bg-[var(--gov-warning)]",
              )}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--gov-muted)]">
          <span>60 ngày trước</span>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[var(--gov-success)]" /> Ổn định
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[var(--gov-info)]" /> Bảo trì
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[var(--gov-warning)]" /> Cảnh báo
            </span>
          </div>
          <span>Hôm nay</span>
        </div>
      </CardContent>
    </Card>
  );
}
