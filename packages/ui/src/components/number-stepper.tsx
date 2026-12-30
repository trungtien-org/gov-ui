/**
 * @registry name="number-stepper" type="ui" title="NumberStepper" description="Tactile numeric stepper for dossier copy counts or academic credit quantities with tabular numerals, min/max bounds, and keyboard spinbutton support." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface NumberStepperProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
  label?: string;
  unit?: string;
  ariaLabel?: string;
  decrementLabel?: string;
  incrementLabel?: string;
  disabled?: boolean;
  className?: string;
}

export function NumberStepper({
  value,
  defaultValue = 1,
  min = 0,
  max = 99,
  step = 1,
  onValueChange,
  label,
  unit,
  ariaLabel,
  decrementLabel = "Giảm",
  incrementLabel = "Tăng",
  disabled = false,
  className,
}: NumberStepperProps) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const [internal, setInternal] = React.useState(() => clamp(defaultValue));
  const current = value !== undefined ? clamp(value) : internal;

  const commit = (nextRaw: number) => {
    const next = clamp(nextRaw);
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const atMin = disabled || current <= min;
  const atMax = disabled || current >= max;
  const accessibleName = ariaLabel ?? label ?? "Số lượng";

  const onSpinKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      commit(current + step);
    } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      commit(current - step);
    } else if (e.key === "Home") {
      e.preventDefault();
      commit(min);
    } else if (e.key === "End") {
      e.preventDefault();
      commit(max);
    }
  };

  return (
    <div className={cn("inline-flex flex-col items-start gap-1.5", className)}>
      {label && (
        <span className="text-xs font-medium text-[var(--gov-text)]">{label}</span>
      )}
      <div
        className={cn(
          "self-start inline-flex items-center divide-x divide-[var(--gov-border)] rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] overflow-hidden select-none",
          disabled && "opacity-55",
        )}
      >
        <button
          type="button"
          disabled={atMin}
          aria-label={`${decrementLabel} ${accessibleName}`}
          onClick={() => commit(current - step)}
          className="gov-touch-target inline-flex h-[var(--gov-ctrl-h-md)] w-8 items-center justify-center bg-[var(--gov-surface-alt)]/50 text-sm font-semibold text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] active:scale-[0.94] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-[background-color,transform] duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] motion-reduce:transition-none"
        >
          −
        </button>

        <div
          role="spinbutton"
          tabIndex={disabled ? -1 : 0}
          aria-label={accessibleName}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          aria-valuetext={unit ? `${current} ${unit}` : String(current)}
          onKeyDown={onSpinKeyDown}
          className="min-w-14 px-3 h-[var(--gov-ctrl-h-md)] inline-flex items-center justify-center text-[0.8125rem] font-semibold text-[var(--gov-text)] gov-tabular leading-none"
        >
          <span>{current}</span>
          {unit && (
            <span className="ml-1 text-[0.6875rem] font-normal text-[var(--gov-muted)]">
              {unit}
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={atMax}
          aria-label={`${incrementLabel} ${accessibleName}`}
          onClick={() => commit(current + step)}
          className="gov-touch-target inline-flex h-[var(--gov-ctrl-h-md)] w-8 items-center justify-center bg-[var(--gov-surface-alt)]/50 text-sm font-semibold text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] active:scale-[0.94] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-[background-color,transform] duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] motion-reduce:transition-none"
        >
          +
        </button>
      </div>
    </div>
  );
}
