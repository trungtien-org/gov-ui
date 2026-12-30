/**
 * @registry name="filter-chip-bar" type="ui" title="FilterChipBar" description="Accessible single- or multi-select filter chip bar with aria-pressed states, tabular item counts, tactile press response, optional mobile horizontal scroll fade, and quick reset." dependencies=""
 */
import { cn } from "../lib/cn";

export interface FilterChipOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterChipBarProps {
  options: FilterChipOption[];
  value: string | string[];
  onValueChange: (next: string | string[]) => void;
  multiple?: boolean;
  onReset?: () => void;
  resetLabel?: string;
  ariaLabel?: string;
  scrollable?: boolean;
  liveSummary?: string;
  className?: string;
}

export function FilterChipBar({
  options,
  value,
  onValueChange,
  multiple = false,
  onReset,
  resetLabel = "Đặt lại",
  ariaLabel = "Bộ lọc nhanh",
  scrollable = false,
  liveSummary,
  className,
}: FilterChipBarProps) {
  const isSelected = (val: string) =>
    multiple && Array.isArray(value) ? value.includes(val) : value === val;

  const toggle = (val: string) => {
    if (multiple) {
      const current = Array.isArray(value) ? value : value ? [value] : [];
      const next = current.includes(val)
        ? current.filter((item) => item !== val)
        : [...current, val];
      onValueChange(next);
    } else {
      onValueChange(val);
    }
  };

  const hasResettableSelection =
    multiple && Array.isArray(value)
      ? value.length > 0
      : options.length > 0 && value !== options[0].value;

  return (
    <div className={cn("min-w-0", className)}>
      <div
        role="group"
        aria-label={ariaLabel}
        className={cn(
          "flex items-center gap-1.5 py-0.5",
          scrollable
            ? "overflow-x-auto flex-nowrap sm:flex-wrap gov-nav-fade-right sm:[mask-image:none]"
            : "flex-wrap",
        )}
      >
        {options.map((opt) => {
          const active = isSelected(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(opt.value)}
              className={cn(
                "gov-touch-target inline-flex h-[var(--gov-ctrl-h-sm)] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[var(--gov-radius-control)] border-[length:var(--gov-border-width)] px-2.5 text-xs font-medium cursor-pointer transition-[background-color,border-color,color,transform] duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] active:scale-[0.94] motion-reduce:transition-none",
                active
                  ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
                  : "bg-[var(--gov-surface)] text-[var(--gov-muted)] border-[var(--gov-border)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] hover:border-[var(--gov-border-strong)]",
              )}
            >
              <span>{opt.label}</span>
              {opt.count !== undefined && (
                <span
                  className={cn(
                    "font-mono text-[0.6875rem] gov-tabular",
                    active ? "opacity-90" : "text-[var(--gov-muted)]",
                  )}
                >
                  {opt.count}
                </span>
              )}
            </button>
          );
        })}

        {onReset && hasResettableSelection && (
          <button
            type="button"
            onClick={onReset}
            className="gov-touch-target inline-flex h-[var(--gov-ctrl-h-sm)] shrink-0 items-center px-2 text-xs font-medium whitespace-nowrap text-[var(--gov-link)] hover:underline underline-offset-4 cursor-pointer"
          >
            {resetLabel}
          </button>
        )}
      </div>

      {liveSummary && (
        <span role="status" aria-live="polite" className="sr-only">
          {liveSummary}
        </span>
      )}
    </div>
  );
}
