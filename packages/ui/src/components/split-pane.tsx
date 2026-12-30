/**
 * @registry name="split-pane" type="ui" title="SplitPane" description="Accessible pointer-and-keyboard resizable dual-pane layout for comparing sample legal decrees or reviewing dossiers alongside routing memos, collapsing smoothly on mobile." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SplitPaneProps {
  left: React.ReactNode;
  right: React.ReactNode;
  leftTitle?: string;
  rightTitle?: string;
  defaultSplit?: number;
  minSplit?: number;
  maxSplit?: number;
  ariaLabel?: string;
  handleTooltip?: string;
  mobileViewAriaLabel?: string;
  mobileLabels?: {
    both?: string;
    left?: string;
    right?: string;
  };
  variant?: "card" | "flush";
  className?: string;
}

export function SplitPane({
  left,
  right,
  leftTitle = "Văn bản gốc",
  rightTitle = "Tờ trình & Đối chiếu",
  defaultSplit = 50,
  minSplit = 25,
  maxSplit = 75,
  ariaLabel = "Điều chỉnh tỷ lệ chia hai khung",
  handleTooltip = "Kéo hoặc dùng phím mũi tên trái/phải để điều chỉnh; nhấp đúp để đặt lại",
  mobileViewAriaLabel = "Chế độ xem khung trên di động",
  mobileLabels,
  variant = "card",
  className,
}: SplitPaneProps) {
  const clamp = React.useCallback(
    (v: number) => Math.min(maxSplit, Math.max(minSplit, Math.round(v))),
    [minSplit, maxSplit],
  );

  const [split, setSplit] = React.useState(() => clamp(defaultSplit));
  const [dragging, setDragging] = React.useState(false);
  const [mobilePane, setMobilePane] = React.useState<"left" | "right" | "both">("both");
  const containerRef = React.useRef<HTMLDivElement>(null);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const target = e.currentTarget;
    target.setPointerCapture?.(e.pointerId);
    setDragging(true);

    const onMove = (ev: PointerEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const pct = ((ev.clientX - rect.left) / rect.width) * 100;
      setSplit(clamp(pct));
    };

    const onUp = () => {
      setDragging(false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const onSeparatorKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSplit((s) => clamp(s - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSplit((s) => clamp(s + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSplit(minSplit);
    } else if (e.key === "End") {
      e.preventDefault();
      setSplit(maxSplit);
    }
  };

  return (
    <div
      className={cn(
        "w-full min-w-0 overflow-hidden",
        variant === "card"
          ? "rounded-[var(--gov-radius)] border border-[var(--gov-border)] bg-[var(--gov-surface)]"
          : "rounded-[var(--gov-radius-control)] bg-[var(--gov-surface)]",
        className,
      )}
    >
      {/* Mobile pane mode bar (hidden on md+) */}
      <div className="md:hidden px-3 py-2 border-b border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/55">
        <div
          role="group"
          aria-label={mobileViewAriaLabel}
          className="flex flex-wrap items-center gap-1 min-w-0"
        >
          {(
            [
              { id: "both", label: mobileLabels?.both ?? "Xếp dọc" },
              { id: "left", label: mobileLabels?.left ?? leftTitle },
              { id: "right", label: mobileLabels?.right ?? rightTitle },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              title={tab.label}
              aria-pressed={mobilePane === tab.id}
              onClick={() => setMobilePane(tab.id)}
              className={cn(
                "gov-touch-target h-7 px-2.5 text-xs font-medium whitespace-nowrap shrink-0 max-w-full truncate gov-concentric-control cursor-pointer transition-colors duration-[var(--gov-dur-fast)]",
                mobilePane === tab.id
                  ? "bg-[var(--gov-surface)] text-[var(--gov-text)] shadow-xs"
                  : "text-[var(--gov-muted)] hover:text-[var(--gov-text)]",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop split + Mobile collapsible stack */}
      <div
        ref={containerRef}
        className={cn(
          "flex flex-col md:flex-row min-w-0",
          dragging && "select-none",
        )}
      >
        <section
          aria-label={leftTitle}
          style={{ flexBasis: `${split}%` }}
          className={cn(
            "min-w-0 flex flex-col",
            mobilePane === "right" ? "hidden md:flex" : "flex",
          )}
        >
          <div className="px-4 py-2 border-b border-[var(--gov-border)] bg-[var(--gov-header-bg)] flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--gov-text)] truncate">
              {leftTitle}
            </span>
            <span className="hidden md:inline font-mono text-[0.6875rem] text-[var(--gov-muted)] gov-tabular">
              {split}%
            </span>
          </div>
          <div className="p-4 min-w-0 flex-1">{left}</div>
        </section>

        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label={ariaLabel}
          aria-valuemin={minSplit}
          aria-valuemax={maxSplit}
          aria-valuenow={split}
          onPointerDown={onPointerDown}
          onDoubleClick={() => setSplit(clamp(defaultSplit))}
          onKeyDown={onSeparatorKeyDown}
          title={handleTooltip}
          className={cn(
            "relative hidden md:flex w-2.5 shrink-0 cursor-col-resize items-center justify-center border-x border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/70 hover:bg-[var(--gov-primary-soft)] transition-colors duration-[var(--gov-dur-fast)] before:content-[''] before:absolute before:-inset-x-2 before:inset-y-0",
            dragging && "bg-[var(--gov-primary-soft)]",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-8 w-0.5 rounded-full bg-[var(--gov-border-strong)] transition-transform duration-[var(--gov-dur-fast)]",
              dragging && "scale-y-110 bg-[var(--gov-primary)]",
            )}
          />
        </div>

        <section
          aria-label={rightTitle}
          style={{ flexBasis: `${100 - split}%` }}
          className={cn(
            "min-w-0 flex flex-col border-t md:border-t-0 border-[var(--gov-border)]",
            mobilePane === "left" ? "hidden md:flex" : "flex",
          )}
        >
          <div className="px-4 py-2 border-b border-[var(--gov-border)] bg-[var(--gov-header-bg)] flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--gov-text)] truncate">
              {rightTitle}
            </span>
            <span className="hidden md:inline font-mono text-[0.6875rem] text-[var(--gov-muted)] gov-tabular">
              {100 - split}%
            </span>
          </div>
          <div className="p-4 min-w-0 flex-1">{right}</div>
        </section>
      </div>
    </div>
  );
}
