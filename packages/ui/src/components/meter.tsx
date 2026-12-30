/**
 * @registry name="meter" type="ui" title="ProgressMeter" description="Semantic three-threshold meter bar for academic credit accumulation and public-service SLA compliance with tabular values and ARIA meter role." dependencies=""
 */
import { cn } from "../lib/cn";

export interface ProgressMeterProps {
  value: number;
  min?: number;
  max?: number;
  lowThreshold?: number;
  highThreshold?: number;
  label: string;
  valueLabel?: string;
  unit?: string;
  thresholdLabel?: string;
  zoneLabels?: {
    low: string;
    medium: string;
    high: string;
  };
  className?: string;
}

const DEFAULT_ZONE_LABELS = {
  low: "Cần chú ý",
  medium: "Đang tiến triển",
  high: "Đạt chuẩn",
};

function formatWithUnit(n: number | string, unit: string): string {
  if (!unit) return String(n);
  return unit === "%" ? `${n}%` : `${n} ${unit}`;
}

export function ProgressMeter({
  value,
  min = 0,
  max = 100,
  lowThreshold = 45,
  highThreshold = 80,
  label,
  valueLabel,
  unit = "",
  thresholdLabel = "Ngưỡng",
  zoneLabels = DEFAULT_ZONE_LABELS,
  className,
}: ProgressMeterProps) {
  const safeMax = max > min ? max : min + 1;
  const clamped = Math.min(safeMax, Math.max(min, value));
  const pct = Math.round(((clamped - min) / (safeMax - min)) * 100);
  const lowPct = Math.round(((lowThreshold - min) / (safeMax - min)) * 100);
  const highPct = Math.round(((highThreshold - min) / (safeMax - min)) * 100);

  const zone =
    clamped < lowThreshold ? "low" : clamped < highThreshold ? "medium" : "high";

  const barTone =
    zone === "low"
      ? "bg-[var(--gov-danger)]"
      : zone === "medium"
        ? "bg-[var(--gov-warning)]"
        : "bg-[var(--gov-success)]";

  const badgeTone =
    zone === "low"
      ? "bg-[var(--gov-danger-soft)] text-[var(--gov-danger-fg)]"
      : zone === "medium"
        ? "bg-[var(--gov-warning-soft)] text-[var(--gov-warning-fg)]"
        : "bg-[var(--gov-success-soft)] text-[var(--gov-success-fg)]";

  const formattedVal =
    valueLabel ??
    `${clamped.toLocaleString("vi-VN")} / ${formatWithUnit(safeMax.toLocaleString("vi-VN"), unit)}`;

  return (
    <div className={cn("w-full space-y-2 min-w-0", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[0.8125rem] font-semibold text-[var(--gov-text)]">{label}</span>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-medium text-[var(--gov-text)] gov-tabular">
            {formattedVal} {unit === "%" ? "" : `(${pct}%)`}
          </span>
          <span
            className={cn(
              "inline-flex items-center px-2 py-0.5 rounded-[var(--gov-radius-sm)] text-[0.6875rem] font-medium",
              badgeTone,
            )}
          >
            {zoneLabels[zone]}
          </span>
        </div>
      </div>

      <div
        role="meter"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={safeMax}
        aria-valuenow={clamped}
        aria-valuetext={`${formattedVal} (${pct}% — ${zoneLabels[zone]})`}
        className="relative h-2.5 w-full overflow-hidden rounded-[var(--gov-radius-sm)] bg-[var(--gov-surface-alt)] border border-[var(--gov-border)]"
      >
        <div
          className={cn(
            "h-full transition-[width] duration-[var(--gov-dur)] ease-[var(--gov-ease-out)] motion-reduce:transition-none",
            barTone,
          )}
          style={{ width: `${pct}%` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[var(--gov-text)]/55 ring-1 ring-[var(--gov-surface)]"
          style={{ left: `${Math.min(98, Math.max(2, lowPct))}%` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[var(--gov-text)]/55 ring-1 ring-[var(--gov-surface)]"
          style={{ left: `${Math.min(98, Math.max(2, highPct))}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[0.6875rem] text-[var(--gov-muted)] gov-tabular">
        <span>{formatWithUnit(min, unit)}</span>
        <span>
          {thresholdLabel}: {lowThreshold} · {highThreshold}
        </span>
        <span>{formatWithUnit(safeMax, unit)}</span>
      </div>
    </div>
  );
}
