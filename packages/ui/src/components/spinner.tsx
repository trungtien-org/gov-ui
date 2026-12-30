/**
 * @registry name="spinner" type="ui" title="Spinner" description="Accessible loading indicator with polite screen-reader announcement." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  label?: string;
  size?: "sm" | "md" | "lg";
  delayMs?: number;
  minVisibleMs?: number;
}

const SIZES = {
  sm: "h-4 w-4 border-2",
  md: "h-5 w-5 border-2",
  lg: "h-7 w-7 border-[3px]",
};

export function Spinner({
  label = "Đang tải dữ liệu...",
  size = "md",
  delayMs = 0,
  minVisibleMs = 0,
  className,
  ...props
}: SpinnerProps) {
  const [visible, setVisible] = React.useState(delayMs <= 0);
  const shownAtRef = React.useRef<number | null>(delayMs <= 0 ? Date.now() : null);

  React.useEffect(() => {
    if (delayMs <= 0) {
      setVisible(true);
      shownAtRef.current = shownAtRef.current ?? Date.now();
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(true);
      shownAtRef.current = Date.now();
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
      if (minVisibleMs > 0 && shownAtRef.current !== null) {
        const elapsed = Date.now() - shownAtRef.current;
        if (elapsed < minVisibleMs) {
          // caller controls mount lifetime; keep API symmetric
        }
      }
    };
  }, [delayMs, minVisibleMs]);

  if (!visible) return null;

  return (
    <span
      role="status"
      aria-live="polite"
      className={cn("inline-flex items-center gap-2 text-xs text-[var(--gov-muted)]", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-block animate-spin motion-reduce:animate-none rounded-full border-[var(--gov-primary)] border-t-transparent",
          SIZES[size],
        )}
      />
      <span>{label}</span>
    </span>
  );
}
