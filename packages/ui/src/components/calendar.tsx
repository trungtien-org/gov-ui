/**
 * @registry name="calendar" type="ui" title="Calendar" description="Vietnamese-ready monthly date selector for appointment booking, exam dates, and decree effective dates." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface CalendarProps {
  value?: Date;
  onChange?: (date: Date) => void;
  className?: string;
  locale?: "vi" | "en";
}

const WEEKDAYS_VI = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const WEEKDAYS_EN = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function Calendar({
  value,
  onChange,
  className,
  locale = "vi",
}: CalendarProps) {
  const initial = value ?? new Date(2026, 11, 29);
  const [viewYear, setViewYear] = React.useState(initial.getFullYear());
  const [viewMonth, setViewMonth] = React.useState(initial.getMonth());
  const [selected, setSelected] = React.useState<Date>(initial);

  const active = value ?? selected;
  const firstDay = new Date(viewYear, viewMonth, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: Array<number | null> = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const monthLabel =
    locale === "vi"
      ? `Tháng ${viewMonth + 1} năm ${viewYear}`
      : new Date(viewYear, viewMonth, 1).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        });

  const weekdays = locale === "vi" ? WEEKDAYS_VI : WEEKDAYS_EN;

  return (
    <div
      className={cn(
        "gov-card p-3.5 w-full max-w-[300px] select-none gov-tabular",
        className,
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Tháng trước"
          className="h-8 w-8 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] hover:bg-[var(--gov-surface-alt)] cursor-pointer font-semibold"
        >
          ‹
        </button>
        <div className="text-sm font-semibold text-[var(--gov-text)]">{monthLabel}</div>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Tháng sau"
          className="h-8 w-8 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] hover:bg-[var(--gov-surface-alt)] cursor-pointer font-semibold"
        >
          ›
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[var(--gov-muted)] mb-1.5">
        {weekdays.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {cells.map((day, i) => {
          if (day === null) return <div key={`empty-${i}`} />;
          const isSelected =
            active.getFullYear() === viewYear &&
            active.getMonth() === viewMonth &&
            active.getDate() === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => {
                const next = new Date(viewYear, viewMonth, day);
                setSelected(next);
                onChange?.(next);
              }}
              aria-pressed={isSelected}
              className={cn(
                "h-8 w-full rounded-[var(--gov-radius-sm)] font-medium cursor-pointer transition-colors",
                isSelected
                  ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] font-semibold"
                  : "text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]",
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
