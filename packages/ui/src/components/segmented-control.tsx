/**
 * @registry name="segmented-control" type="ui" title="SegmentedControl" description="Tactile segmented control for switching dossier views or academic terms with a transform-sliding indicator and roving arrow-key navigation." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SegmentedControlOption {
  value: string;
  label: string;
  count?: number | string;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  ariaLabel?: string;
  size?: "sm" | "md";
  fullWidth?: boolean;
  className?: string;
}

export function SegmentedControl({
  options,
  value,
  defaultValue,
  onValueChange,
  ariaLabel = "Chuyển chế độ hiển thị",
  size = "md",
  fullWidth = false,
  className,
}: SegmentedControlProps) {
  const firstEnabled = options.find((o) => !o.disabled)?.value ?? options[0]?.value ?? "";
  const [internal, setInternal] = React.useState(defaultValue ?? firstEnabled);
  const current = value ?? internal;

  const trackRef = React.useRef<HTMLDivElement>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const hasPaintedRef = React.useRef(false);

  const [indicator, setIndicator] = React.useState<{
    x: number;
    width: number;
    ready: boolean;
    animate: boolean;
  }>({ x: 0, width: 0, ready: false, animate: false });

  const syncIndicator = React.useCallback(
    (shouldAnimate: boolean) => {
      const idx = options.findIndex((o) => o.value === current);
      const btn = idx >= 0 ? itemRefs.current[idx] : null;
      if (!btn) return;
      const x = Math.round(btn.offsetLeft);
      const width = Math.round(btn.offsetWidth);
      setIndicator({ x, width, ready: width > 0, animate: shouldAnimate });
    },
    [current, options],
  );

  React.useLayoutEffect(() => {
    syncIndicator(hasPaintedRef.current);
    hasPaintedRef.current = true;
  }, [syncIndicator]);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => syncIndicator(false));
    ro.observe(track);
    return () => ro.disconnect();
  }, [syncIndicator]);

  const selectValue = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const enabledIndices = options
      .map((opt, i) => (opt.disabled ? -1 : i))
      .filter((i) => i >= 0);
    if (enabledIndices.length === 0) return;

    const pos = enabledIndices.indexOf(idx);
    let targetIdx: number | null = null;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      targetIdx = enabledIndices[(pos + 1) % enabledIndices.length];
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      targetIdx = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (e.key === "Home") {
      targetIdx = enabledIndices[0];
    } else if (e.key === "End") {
      targetIdx = enabledIndices[enabledIndices.length - 1];
    }

    if (targetIdx !== null) {
      e.preventDefault();
      const targetOpt = options[targetIdx];
      if (targetOpt) {
        selectValue(targetOpt.value);
        itemRefs.current[targetIdx]?.focus();
      }
    }
  };

  return (
    <div
      ref={trackRef}
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "relative inline-flex items-center p-1 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] select-none max-w-full flex-wrap sm:flex-nowrap",
        fullWidth && "flex w-full",
        className,
      )}
    >
      {indicator.ready && (
        <span
          aria-hidden="true"
          className={cn(
            "gov-segmented-indicator pointer-events-none absolute top-1 bottom-1 left-0 gov-concentric-control bg-[var(--gov-surface)] shadow-xs motion-reduce:transition-none",
            indicator.animate &&
              "transition-[transform,width] duration-[var(--gov-dur-glide)] ease-[var(--gov-ease-glide)]",
          )}
          style={{
            width: `${indicator.width}px`,
            transform: `translateX(${indicator.x}px)`,
          }}
        />
      )}

      {options.map((opt, idx) => {
        const active = opt.value === current;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            disabled={opt.disabled}
            onClick={() => !opt.disabled && selectValue(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              "gov-touch-target relative z-10 inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-medium gov-concentric-control cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] disabled:opacity-45 disabled:cursor-not-allowed motion-reduce:transition-none",
              size === "sm" ? "h-6 px-2.5 text-xs" : "h-7 px-3 text-[0.8125rem]",
              fullWidth && "flex-1 min-w-0",
              active
                ? "text-[var(--gov-text)] font-semibold"
                : "text-[var(--gov-muted)] hover:text-[var(--gov-text)]",
            )}
          >
            <span className="truncate">{opt.label}</span>
            {opt.count !== undefined && (
              <span
                className={cn(
                  "text-[0.6875rem] font-mono gov-tabular px-1 rounded-[var(--gov-radius-sm)]",
                  active
                    ? "bg-[var(--gov-primary-soft)] text-[var(--gov-primary-soft-fg)]"
                    : "text-[var(--gov-muted)]",
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
