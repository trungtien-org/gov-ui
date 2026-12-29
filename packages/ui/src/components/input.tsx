/**
 * @registry name="input" type="ui" title="Input" description="Accessible form text input with clear borders, Vietnamese IME compatibility, and invalid state indicator." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      aria-invalid={invalid || undefined}
      className={cn(
        "gov-input-surface flex h-10 w-full px-3 py-2 text-sm placeholder:text-[var(--gov-muted)]/70 disabled:opacity-50 disabled:cursor-not-allowed",
        invalid && "border-[var(--gov-danger)] border-2",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
