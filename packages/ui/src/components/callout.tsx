/**
 * @registry name="callout" type="ui" title="Callout" description="Restrained legal notice or academic guidance callout with a semantic left accent rule and quiet neutral surface (no loud background fills)." dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const calloutVariants = cva(
  "gov-callout relative w-full rounded-r-[var(--gov-radius-control)] border-l-[3px] bg-[var(--gov-surface-alt)]/70 px-4 py-3 text-[0.8125rem] text-[var(--gov-text)]",
  {
    variants: {
      variant: {
        note: "border-l-[var(--gov-border-strong)]",
        legal: "border-l-[var(--gov-primary)]",
        academic: "border-l-[var(--gov-info)]",
        warning: "border-l-[var(--gov-warning)]",
        danger: "border-l-[var(--gov-danger)]",
      },
    },
    defaultVariants: {
      variant: "legal",
    },
  },
);

export interface CalloutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof calloutVariants> {
  title?: string;
  citation?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  live?: "off" | "polite" | "assertive";
}

export function Callout({
  className,
  variant = "legal",
  title,
  citation,
  icon,
  action,
  live = "off",
  children,
  ...props
}: CalloutProps) {
  const role =
    live === "assertive" ? "alert" : live === "polite" ? "status" : "note";

  return (
    <div
      role={role}
      aria-live={live === "off" ? undefined : live}
      className={cn(calloutVariants({ variant }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          {icon && (
            <span
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[var(--gov-muted)]"
            >
              {icon}
            </span>
          )}
          <div className="min-w-0 space-y-1">
            {title && (
              <div className="text-[0.8125rem] font-semibold leading-snug text-[var(--gov-text)]">
                {title}
              </div>
            )}
            <div className="text-[0.8125rem] leading-relaxed text-[var(--gov-muted)]">
              {children}
            </div>
            {citation && (
              <div className="pt-0.5 text-[0.6875rem] font-medium text-[var(--gov-muted)] gov-tabular">
                {citation}
              </div>
            )}
          </div>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
