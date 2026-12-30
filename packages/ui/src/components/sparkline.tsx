/**
 * @registry name="sparkline" type="ui" title="Sparkline" description="Zero-dependency SVG mini trend chart for weekly or monthly dossier resolution throughput with tabular numerals and accessible trend summary." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SparklinePoint {
  label: string;
  value: number;
}

export interface SparklineProps {
  data: SparklinePoint[];
  title?: string;
  unit?: string;
  tone?: "primary" | "success" | "info" | "warning";
  height?: number;
  showDelta?: boolean;
  className?: string;
}

const TONE_CLASSES = {
  primary: "text-[var(--gov-primary)]",
  success: "text-[var(--gov-success)]",
  info: "text-[var(--gov-info)]",
  warning: "text-[var(--gov-warning)]",
};

export function Sparkline({
  data,
  title = "Tiến độ giải quyết hồ sơ",
  unit = "hồ sơ",
  tone = "primary",
  height = 48,
  showDelta = true,
  className,
}: SparklineProps) {
  const gradId = React.useId();
  const [focusIdx, setFocusIdx] = React.useState<number | null>(null);

  if (data.length === 0) {
    return (
      <div role="status" className="text-[12px] text-[var(--gov-muted)]">
        Chưa có dữ liệu chuỗi thời gian.
      </div>
    );
  }

  const width = 240;
  const padX = 6;
  const padY = 6;
  const values = data.map((d) => d.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = maxVal - minVal || 1;

  const coords = data.map((point, idx) => {
    const x =
      data.length === 1
        ? width / 2
        : padX + (idx / (data.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (point.value - minVal) / span) * (height - padY * 2);
    return { x: Math.round(x), y: Math.round(y), ...point };
  });

  const polylinePoints = coords.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = [
    `M ${coords[0].x} ${height - padY}`,
    ...coords.map((p) => `L ${p.x} ${p.y}`),
    `L ${coords[coords.length - 1].x} ${height - padY}`,
    "Z",
  ].join(" ");

  const first = data[0].value;
  const latest = data[data.length - 1].value;
  const deltaPct = first > 0 ? Math.round(((latest - first) / first) * 100) : 0;
  const activePoint = focusIdx !== null ? coords[focusIdx] : coords[coords.length - 1];

  const ariaSummary = `${title}: mới nhất ${latest} ${unit} (${data[data.length - 1].label}), thấp nhất ${minVal}, cao nhất ${maxVal}`;

  return (
    <div className={cn("w-full space-y-2 min-w-0", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[12px] font-medium text-[var(--gov-muted)] truncate">
            {title}
          </div>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-[18px] font-semibold tracking-tight text-[var(--gov-text)] gov-tabular leading-none">
              {activePoint.value.toLocaleString("vi-VN")}
            </span>
            <span className="text-[11px] text-[var(--gov-muted)]">
              {unit} · {activePoint.label}
            </span>
          </div>
        </div>

        {showDelta && (
          <span
            className={cn(
              "inline-flex items-center px-2 py-0.5 rounded-[var(--gov-radius-sm)] text-[11px] font-medium gov-tabular",
              deltaPct >= 0
                ? "bg-[var(--gov-success-soft)] text-[var(--gov-success-fg)]"
                : "bg-[var(--gov-danger-soft)] text-[var(--gov-danger-fg)]",
            )}
          >
            {deltaPct >= 0 ? `+${deltaPct}%` : `${deltaPct}%`}
          </span>
        )}
      </div>

      <div className="w-full">
        <svg
          role="img"
          aria-label={ariaSummary}
          viewBox={`0 0 ${width} ${height}`}
          className={cn("w-full overflow-visible", TONE_CLASSES[tone])}
          style={{ height: `${height}px` }}
          onMouseLeave={() => setFocusIdx(null)}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill={`url(#${gradId})`} />
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />
          {coords.map((pt, idx) => {
            const isHighlighted =
              focusIdx === idx || (focusIdx === null && idx === coords.length - 1);
            return (
              <g key={`${pt.label}-${idx}`}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHighlighted ? 4 : 2}
                  fill={isHighlighted ? "currentColor" : "var(--gov-surface)"}
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={10}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setFocusIdx(idx)}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[var(--gov-muted)] gov-tabular">
        <span>{data[0].label}</span>
        <span>{data[data.length - 1].label}</span>
      </div>
    </div>
  );
}
