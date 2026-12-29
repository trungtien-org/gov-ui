/**
 * @registry name="gov-chart" type="block" title="Gov Statistics Chart" description="Accessible zero-dependency SVG bar and line chart for administrative dossier volume and university admissions statistics." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { ToggleGroup } from "../components/toggle-group";

export interface GovChartPoint {
  label: string;
  value: number;
}

const DEFAULT_DATA: GovChartPoint[] = [
  { label: "T7", value: 1840 },
  { label: "T8", value: 2420 },
  { label: "T9", value: 3150 },
  { label: "T10", value: 2890 },
  { label: "T11", value: 3410 },
  { label: "T12", value: 3980 },
];

export interface GovChartProps {
  title?: string;
  unit?: string;
  data?: GovChartPoint[];
  className?: string;
}

export function GovChart({
  title = "Thống kê Hồ sơ Trực tuyến theo Tháng (2026)",
  unit = "hồ sơ",
  data = DEFAULT_DATA,
  className,
}: GovChartProps) {
  const [chartType, setChartType] = React.useState("bar");
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>{title}</CardTitle>
          <ToggleGroup
            value={chartType}
            onValueChange={setChartType}
            ariaLabel="Loại biểu đồ"
            options={[
              { value: "bar", label: "Biểu đồ cột" },
              { value: "line", label: "Biểu đồ đường" },
            ]}
          />
        </div>
      </CardHeader>
      <CardContent>
        <svg
          viewBox="0 0 540 210"
          role="img"
          aria-label={title}
          className="w-full h-52 overflow-visible"
        >
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = 175 - t * 145;
            return (
              <g key={t}>
                <line
                  x1="36"
                  y1={y}
                  x2="520"
                  y2={y}
                  stroke="var(--gov-border)"
                  strokeDasharray="3 3"
                />
                <text
                  x="30"
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--gov-muted)"
                  fontFamily="var(--gov-font-mono)"
                >
                  {Math.round(maxVal * t)}
                </text>
              </g>
            );
          })}

          {chartType === "bar" ? (
            data.map((pt, idx) => {
              const barW = 46;
              const gap = (470 - data.length * barW) / (data.length + 1);
              const x = 44 + gap + idx * (barW + gap);
              const h = (pt.value / maxVal) * 145;
              const y = 175 - h;
              return (
                <g key={pt.label}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    rx="2"
                    fill="var(--gov-primary)"
                  />
                  <text
                    x={x + barW / 2}
                    y={y - 6}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="var(--gov-text)"
                    fontFamily="var(--gov-font-mono)"
                  >
                    {pt.value}
                  </text>
                  <text
                    x={x + barW / 2}
                    y="196"
                    textAnchor="middle"
                    fontSize="11"
                    fill="var(--gov-muted)"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })
          ) : (
            <>
              <polyline
                fill="none"
                stroke="var(--gov-primary)"
                strokeWidth="3"
                points={data
                  .map((pt, idx) => {
                    const x = 68 + idx * ((440) / Math.max(1, data.length - 1));
                    const y = 175 - (pt.value / maxVal) * 145;
                    return `${x},${y}`;
                  })
                  .join(" ")}
              />
              {data.map((pt, idx) => {
                const x = 68 + idx * (440 / Math.max(1, data.length - 1));
                const y = 175 - (pt.value / maxVal) * 145;
                return (
                  <g key={pt.label}>
                    <circle
                      cx={x}
                      cy={y}
                      r="5"
                      fill="var(--gov-surface)"
                      stroke="var(--gov-primary)"
                      strokeWidth="3"
                    />
                    <text
                      x={x}
                      y={y - 10}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="var(--gov-text)"
                      fontFamily="var(--gov-font-mono)"
                    >
                      {pt.value}
                    </text>
                    <text
                      x={x}
                      y="196"
                      textAnchor="middle"
                      fontSize="11"
                      fill="var(--gov-muted)"
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </>
          )}
        </svg>
        <div className="text-xs text-[var(--gov-muted)] mt-1">
          Đơn vị tính: {unit} · Nguồn: Báo cáo tổng hợp Cổng DVC & Đào tạo số
        </div>
      </CardContent>
    </Card>
  );
}
