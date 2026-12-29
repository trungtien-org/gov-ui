/**
 * @registry name="button" type="ui" title="Button" description="Authoritative public-sector button with WCAG AA/AAA focus rings, GOV.UK 3D ledge in civic-aaa, and institutional variants." dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap select-none cursor-pointer transition-colors disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "gov-btn-primary",
        secondary:
          "bg-[var(--gov-surface-alt)] text-[var(--gov-text)] border-[length:var(--gov-border-width)] border-[var(--gov-border-strong)] rounded-[var(--gov-radius-sm)] hover:bg-[var(--gov-border)]/40",
        outline:
          "bg-[var(--gov-surface)] text-[var(--gov-text)] border-[length:var(--gov-border-width)] border-[var(--gov-border-strong)] rounded-[var(--gov-radius-sm)] hover:bg-[var(--gov-surface-alt)]",
        ghost:
          "bg-transparent text-[var(--gov-text)] border border-transparent rounded-[var(--gov-radius-sm)] hover:bg-[var(--gov-surface-alt)]",
        danger:
          "bg-[var(--gov-danger)] text-white border-[length:var(--gov-border-width)] border-[var(--gov-danger)] rounded-[var(--gov-radius-sm)] hover:opacity-90",
        link: "bg-transparent text-[var(--gov-link)] underline underline-offset-4 hover:opacity-80 p-0 h-auto",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-5 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, disabled, children, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  ),
);
Button.displayName = "Button";
