/**
 * @registry name="resizable" type="ui" title="Resizable" description="Adjustable split-pane container for side-by-side Decree 30 document viewing and QLVB routing metadata." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ResizableProps {
  left: React.ReactNode;
  right: React.ReactNode;
  defaultSplit?: number;
  className?: string;
}

export function Resizable({
  left,
  right,
  defaultSplit = 48,
  className,
}: ResizableProps) {
  const [split, setSplit] = React.useState(defaultSplit);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const onDragStart = (e: React.MouseEvent) => {
    e.preventDefault();
    const onMove = (ev: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const pct = ((ev.clientX - rect.left) / rect.width) * 100;
      setSplit(Math.min(75, Math.max(25, pct)));
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex flex-col sm:flex-row rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)] overflow-hidden",
        className,
      )}
    >
      <div style={{ flexBasis: `${split}%` }} className="p-3.5 min-w-0">
        {left}
      </div>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-valuenow={Math.round(split)}
        tabIndex={0}
        onMouseDown={onDragStart}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setSplit((s) => Math.max(25, s - 5));
          if (e.key === "ArrowRight") setSplit((s) => Math.min(75, s + 5));
        }}
        className="hidden sm:flex w-2 cursor-col-resize items-center justify-center bg-[var(--gov-surface-alt)] border-x border-[var(--gov-border)] hover:bg-[var(--gov-primary-soft)]"
      >
        <span className="h-6 w-0.5 bg-[var(--gov-border-strong)]" />
      </div>
      <div style={{ flexBasis: `${100 - split}%` }} className="p-3.5 min-w-0">
        {right}
      </div>
    </div>
  );
}
