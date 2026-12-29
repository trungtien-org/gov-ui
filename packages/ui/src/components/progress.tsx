/**
 * @registry name="progress" type="ui" title="Progress" description="Accessible institutional progress bar built on @base-ui/react for credit completion and dossier SLA tracking." dependencies="@base-ui/react"
 */
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { cn } from "../lib/cn";

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
}

export function Progress({
  value,
  max = 100,
  label,
  showValue = true,
  className,
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <BaseProgress.Root value={pct} className={cn("w-full space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-[var(--gov-text)]">{label ?? "Tiến độ"}</span>
          {showValue && (
            <span className="font-mono text-[var(--gov-muted)] gov-tabular">{pct}%</span>
          )}
        </div>
      )}
      <BaseProgress.Track className="h-2.5 w-full overflow-hidden rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]">
        <BaseProgress.Indicator
          className="h-full bg-[var(--gov-primary)] transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
