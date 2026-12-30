/**
 * @registry name="button" type="ui" title="Button" description="Authoritative public-sector button with WCAG AA/AAA focus rings, tactile Knowns press scale, GOV.UK ledge in civic-aaa, and institutional variants." dependencies="class-variance-authority"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap select-none cursor-pointer transition-[background-color,border-color,color,opacity,transform] duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] disabled:opacity-50 disabled:pointer-events-none motion-reduce:transition-none",
  {
    variants: {
      variant: {
        primary: "gov-btn-primary",
        secondary:
          "bg-[var(--gov-surface-alt)] text-[var(--gov-text)] border-[length:var(--gov-border-width)] border-[var(--gov-border)] rounded-[var(--gov-radius-control)] hover:border-[var(--gov-border-strong)] active:scale-[0.97]",
        outline:
          "bg-[var(--gov-surface)] text-[var(--gov-text)] border-[length:var(--gov-border-width)] border-[var(--gov-border)] rounded-[var(--gov-radius-control)] hover:bg-[var(--gov-surface-alt)] hover:border-[var(--gov-border-strong)] active:scale-[0.97]",
        ghost:
          "bg-transparent text-[var(--gov-text)] border border-transparent rounded-[var(--gov-radius-control)] hover:bg-[var(--gov-surface-alt)]",
        danger:
          "bg-[var(--gov-danger-fill)] text-[var(--gov-danger-fg-on-fill)] border-[length:var(--gov-border-width)] border-[var(--gov-danger-fill)] rounded-[var(--gov-radius-control)] hover:opacity-90 active:scale-[0.97]",
        link: "bg-transparent text-[var(--gov-link)] underline underline-offset-4 hover:opacity-80 p-0 h-auto",
      },
      size: {
        sm: "h-[var(--gov-ctrl-h-sm)] px-2.5 text-xs",
        md: "h-[var(--gov-ctrl-h-md)] px-3 text-[0.8125rem]",
        lg: "h-[var(--gov-ctrl-h-lg)] px-4 text-sm",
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
