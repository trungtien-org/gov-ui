/**
 * @registry name="rating" type="ui" title="ServiceRating" description="WCAG 2.2 AAA accessible 1-5 citizen service satisfaction rating control with full keyboard navigation, explicit text levels, and tabular score readout." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ServiceRatingProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  labels?: string[];
  label?: string;
  outOfLabel?: string;
  helperText?: string;
  readOnly?: boolean;
  className?: string;
}

const DEFAULT_LABELS = [
  "Rất không hài lòng",
  "Không hài lòng",
  "Bình thường",
  "Hài lòng",
  "Rất hài lòng",
];

export function ServiceRating({
  value,
  defaultValue = 4,
  onValueChange,
  max = 5,
  labels = DEFAULT_LABELS,
  label = "Mức độ hài lòng về dịch vụ công mẫu",
  outOfLabel = "trên",
  helperText,
  readOnly = false,
  className,
}: ServiceRatingProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const [hovered, setHovered] = React.useState<number | null>(null);
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const current = value !== undefined ? value : internal;
  const displayValue = hovered ?? current;
  const levels = Array.from({ length: max }, (_, idx) => idx + 1);

  const select = (next: number) => {
    if (readOnly) return;
    const clamped = Math.min(max, Math.max(1, next));
    if (value === undefined) setInternal(clamped);
    onValueChange?.(clamped);
  };

  const handleKeyDown = (e: React.KeyboardEvent, level: number) => {
    if (readOnly) return;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      next = Math.min(max, level + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      next = Math.max(1, level - 1);
    } else if (e.key === "Home") {
      next = 1;
    } else if (e.key === "End") {
      next = max;
    } else if (/^[1-9]$/.test(e.key)) {
      const parsed = Number(e.key);
      if (parsed >= 1 && parsed <= max) next = parsed;
    }

    if (next !== null) {
      e.preventDefault();
      select(next);
      btnRefs.current[next - 1]?.focus();
    }
  };

  const currentText = labels[displayValue - 1] ?? `Mức ${displayValue}/${max}`;

  return (
    <div className={cn("w-full space-y-2 min-w-0", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-[0.8125rem] font-semibold text-[var(--gov-text)]">{label}</span>
        <span className="text-xs font-medium text-[var(--gov-muted)] gov-tabular">
          <strong className="font-semibold text-[var(--gov-text)]">
            {displayValue}/{max}
          </strong>{" "}
          — {currentText}
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label={label}
        aria-readonly={readOnly || undefined}
        onMouseLeave={() => setHovered(null)}
        className="flex flex-wrap items-center gap-1.5"
      >
        {levels.map((level) => {
          const filled = level <= displayValue;
          const selected = level === current;
          const levelLabel = labels[level - 1] ?? `Mức ${level}`;

          return (
            <button
              key={level}
              ref={(el) => {
                btnRefs.current[level - 1] = el;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${level} ${outOfLabel} ${max} — ${levelLabel}`}
              tabIndex={selected || (current === 0 && level === 1) ? 0 : -1}
              disabled={readOnly}
              onMouseEnter={() => !readOnly && setHovered(level)}
              onClick={() => select(level)}
              onKeyDown={(e) => handleKeyDown(e, level)}
              className={cn(
                "gov-touch-target gov-rating-btn inline-flex h-9 items-center gap-1.5 px-2.5 rounded-[var(--gov-radius-control)] border-[length:var(--gov-border-width)] text-xs font-medium cursor-pointer transition-[background-color,border-color,color,transform] duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] active:scale-[0.94] disabled:cursor-default motion-reduce:transition-none",
                selected
                  ? "gov-rating-selected border-[var(--gov-primary)] bg-[var(--gov-primary-soft)] ring-1 ring-[var(--gov-primary)] text-[var(--gov-text)] font-semibold"
                  : filled
                    ? "border-[var(--gov-border-strong)] bg-[var(--gov-surface)] text-[var(--gov-text)]"
                    : "border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-muted)] hover:border-[var(--gov-border-strong)]",
              )}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                aria-hidden="true"
                className={cn(
                  "shrink-0 transition-colors duration-[var(--gov-dur-fast)]",
                  filled ? "text-[var(--gov-primary)] fill-current" : "text-[var(--gov-muted)] fill-none",
                )}
              >
                <path
                  d="M12 3.5l2.6 5.3 5.9.8-4.2 4.1 1 5.8L12 16.7 6.7 19.5l1-5.8-4.2-4.1 5.9-.8L12 3.5z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-mono gov-tabular">{level}</span>
            </button>
          );
        })}
      </div>

      {helperText && (
        <p className="text-xs text-[var(--gov-muted)] leading-relaxed">{helperText}</p>
      )}
    </div>
  );
}
