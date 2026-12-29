/**
 * @registry name="separator" type="ui" title="Separator" description="Horizontal or vertical structural divider supporting administrative double-rule variant." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  double?: boolean;
}

export function Separator({
  orientation = "horizontal",
  double = false,
  className,
  ...props
}: SeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        orientation === "horizontal"
          ? double
            ? "w-full border-t-[3px] border-double border-[var(--gov-border-strong)]"
            : "w-full h-px bg-[var(--gov-border)]"
          : "h-full w-px bg-[var(--gov-border)]",
        className,
      )}
      {...props}
    />
  );
}
