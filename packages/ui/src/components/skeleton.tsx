/**
 * @registry name="skeleton" type="ui" title="Skeleton" description="Accessible loading placeholder respecting reduced-motion settings." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse motion-reduce:animate-none rounded-[var(--gov-radius-sm)] bg-[var(--gov-surface-alt)]",
        className,
      )}
      {...props}
    />
  );
}
