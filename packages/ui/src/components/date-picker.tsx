/**
 * @registry name="date-picker" type="ui" title="Date Picker" description="Accessible Vietnamese date picker combining formatted dd/mm/yyyy display with interactive calendar popup." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Calendar } from "./calendar";

export interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  label?: string;
  className?: string;
}

function formatViDate(date: Date) {
  const d = String(date.getDate()).padStart(2, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${d}/${m}/${date.getFullYear()}`;
}

export function DatePicker({ value, onChange, label, className }: DatePickerProps) {
  const [internal, setInternal] = React.useState<Date>(value ?? new Date(2026, 11, 29));
  const [open, setOpen] = React.useState(false);
  const current = value ?? internal;

  return (
    <div className={cn("relative inline-block w-full max-w-[280px]", className)}>
      {label && (
        <div className="text-xs font-semibold text-[var(--gov-muted)] mb-1">{label}</div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="gov-input-surface flex h-8 w-full items-center justify-between px-3 text-[0.8125rem] gov-tabular cursor-pointer"
      >
        <span>{formatViDate(current)}</span>
        <span aria-hidden="true" className="text-[var(--gov-muted)] text-xs">
          ▾
        </span>
      </button>
      {open && (
        <div className="absolute z-40 mt-1.5">
          <Calendar
            value={current}
            onChange={(d) => {
              setInternal(d);
              onChange?.(d);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
