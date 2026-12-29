/**
 * @registry name="form-field" type="ui" title="Form Field" description="GOV.UK-inspired form field wrapper with label, hint text, inline error message, and left error bar." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Label } from "./label";

export interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  htmlFor?: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
}

export function FormField({
  htmlFor,
  label,
  hint,
  error,
  required,
  className,
  children,
  ...props
}: FormFieldProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1.5",
        error && "border-l-4 border-[var(--gov-danger)] pl-3.5",
        className,
      )}
      {...props}
    >
      <Label htmlFor={htmlFor} required={required}>
        {label}
      </Label>
      {hint && <p className="text-xs text-[var(--gov-muted)]">{hint}</p>}
      {error && (
        <p role="alert" className="text-xs font-semibold text-[var(--gov-danger)]">
          Lỗi: {error}
        </p>
      )}
      {children}
    </div>
  );
}
