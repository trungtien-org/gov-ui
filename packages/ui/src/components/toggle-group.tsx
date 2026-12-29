/**
 * @registry name="toggle-group" type="ui" title="Toggle Group" description="Accessible segmented toggle group for font scale (A-/A/A+), semester selection, and dispatch priority filters." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ToggleGroupOption {
  value: string;
  label: string;
}

export interface ToggleGroupProps {
  options: ToggleGroupOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  ariaLabel?: string;
  className?: string;
}

export function ToggleGroup({
  options,
  value,
  defaultValue,
  onValueChange,
  ariaLabel = "Nhóm tùy chọn",
  className,
}: ToggleGroupProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value ?? "");
  const active = value ?? internal;

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface-alt)] p-0.5",
        className,
      )}
    >
      {options.map((opt) => {
        const selected = opt.value === active;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={selected}
            onClick={() => {
              setInternal(opt.value);
              onValueChange?.(opt.value);
            }}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-[var(--gov-radius-sm)] cursor-pointer transition-colors",
              selected
                ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
                : "text-[var(--gov-text)] hover:bg-[var(--gov-surface)]",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
