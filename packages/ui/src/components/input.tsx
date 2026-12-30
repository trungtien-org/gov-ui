/**
 * @registry name="input" type="ui" title="Input" description="Accessible form text input matching 32px control height with hairline borders, Vietnamese IME compatibility, and invalid ring indicator." dependencies=""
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
        "gov-input-surface flex h-[var(--gov-ctrl-h-md)] w-full px-3 py-1 text-base sm:text-[0.8125rem] placeholder:text-[var(--gov-muted)] disabled:opacity-50 disabled:cursor-not-allowed",
        invalid && "border-[var(--gov-danger)] ring-1 ring-[var(--gov-danger)]",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
