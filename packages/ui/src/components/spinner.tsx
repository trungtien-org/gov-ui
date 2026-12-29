/**
 * @registry name="spinner" type="ui" title="Spinner" description="Accessible loading indicator with polite screen-reader announcement." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  label?: string;
  size?: "sm" | "md" | "lg";
}

const SIZES = {
  sm: "h-4 w-4 border-2",
  md: "h-5 w-5 border-2",
  lg: "h-7 w-7 border-[3px]",
};

export function Spinner({
  label = "Đang tải dữ liệu...",
  size = "md",
  className,
  ...props
}: SpinnerProps) {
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
          "inline-block animate-spin rounded-full border-[var(--gov-primary)] border-t-transparent",
          SIZES[size],
        )}
      />
      <span>{label}</span>
    </span>
  );
}
