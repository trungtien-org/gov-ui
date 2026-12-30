/**
 * @registry name="textarea" type="ui" title="Textarea" description="Multi-line accessible text area for citizen petitions, official dispatches, and academic remarks." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, rows = 4, ...props }, ref) => (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={invalid || undefined}
      className={cn(
        "gov-input-surface flex w-full px-3 py-2 text-base sm:text-[0.8125rem] placeholder:text-[var(--gov-muted)]/70 disabled:opacity-50 resize-y",
        invalid && "border-[var(--gov-danger)] ring-1 ring-[var(--gov-danger)]",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";
