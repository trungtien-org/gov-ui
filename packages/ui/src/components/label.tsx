/**
 * @registry name="label" type="ui" title="Label" description="Form field label with optional required indicator for government and academic forms." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, required, children, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("inline-flex items-center gap-1 text-sm font-semibold text-[var(--gov-text)]", className)}
      {...props}
    >
      {children}
      {required && (
        <span aria-hidden="true" className="text-[var(--gov-danger)] font-semibold">
          *
        </span>
      )}
    </label>
  ),
);
Label.displayName = "Label";
