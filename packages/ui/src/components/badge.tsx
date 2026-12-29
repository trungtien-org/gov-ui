/**
 * @registry name="badge" type="ui" title="Badge" description="High-contrast institutional status badge for urgent dispatches (HỎA TỐC, KHẨN), dossier statuses, and academic classifications." dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-semibold leading-none whitespace-nowrap border rounded-[var(--gov-radius-sm)] gov-tabular",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--gov-surface-alt)] text-[var(--gov-text)] border-[var(--gov-border)]",
        primary:
          "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]",
        accent:
          "bg-[var(--gov-accent-soft)] text-[var(--gov-accent-fg)] border-[var(--gov-accent)]",
        success:
          "bg-[var(--gov-success-soft)] text-[var(--gov-success-fg)] border-[var(--gov-success)]/40",
        warning:
          "bg-[var(--gov-warning-soft)] text-[var(--gov-warning-fg)] border-[var(--gov-warning)]/40",
        danger:
          "bg-[var(--gov-danger-soft)] text-[var(--gov-danger-fg)] border-[var(--gov-danger)]/50",
        info:
          "bg-[var(--gov-info-soft)] text-[var(--gov-info-fg)] border-[var(--gov-info)]/40",
        outline:
          "bg-transparent text-[var(--gov-text)] border-[var(--gov-border-strong)]",
      },
      size: {
        sm: "px-2 py-1 text-[11px]",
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
