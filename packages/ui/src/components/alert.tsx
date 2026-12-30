/**
 * @registry name="alert" type="ui" title="Alert" description="Accessible government and university callout banner with left accent stripe and semantic ARIA roles." dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const alertVariants = cva(
  "relative w-full px-4 py-3 border rounded-[var(--gov-radius-control)] text-[0.8125rem]",
  {
    variants: {
      variant: {
        info: "bg-[var(--gov-info-soft)] text-[var(--gov-info-fg)] border-[var(--gov-info)]/40 border-l-[var(--gov-info)]",
        success:
          "bg-[var(--gov-success-soft)] text-[var(--gov-success-fg)] border-[var(--gov-success)]/40 border-l-[var(--gov-success)]",
        warning:
          "bg-[var(--gov-warning-soft)] text-[var(--gov-warning-fg)] border-[var(--gov-warning)]/40 border-l-[var(--gov-warning)]",
        danger:
          "bg-[var(--gov-danger-soft)] text-[var(--gov-danger-fg)] border-[var(--gov-danger)]/40 border-l-[var(--gov-danger)]",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  },
);

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
}

export function Alert({ className, variant, title, children, ...props }: AlertProps) {
  return (
    <div
      role={variant === "danger" || variant === "warning" ? "alert" : "status"}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      {title && <div className="font-semibold mb-1">{title}</div>}
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}
