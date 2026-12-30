/**
 * @registry name="badge" type="ui" title="Badge" description="Quiet 10-12% semantic status badge for dossier states, urgent dispatches, and academic classifications." dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-medium leading-none whitespace-nowrap border rounded-[var(--gov-radius-sm)] gov-tabular",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--gov-surface-alt)] text-[var(--gov-text)] border-transparent",
        primary:
          "bg-[var(--gov-primary-soft)] text-[var(--gov-primary-soft-fg)] border-transparent",
        accent:
          "bg-[var(--gov-accent-soft)] text-[var(--gov-accent-fg)] border-transparent",
        success:
          "bg-[var(--gov-success-soft)] text-[var(--gov-success-fg)] border-transparent",
        warning:
          "bg-[var(--gov-warning-soft)] text-[var(--gov-warning-fg)] border-transparent",
        danger:
          "bg-[var(--gov-danger-soft)] text-[var(--gov-danger-fg)] border-transparent",
        info:
          "bg-[var(--gov-info-soft)] text-[var(--gov-info-fg)] border-transparent",
        outline:
          "bg-transparent text-[var(--gov-muted)] border-[var(--gov-border)]",
      },
      size: {
        sm: "px-2 py-1 text-[0.6875rem]",
        md: "px-2.5 py-1 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}
