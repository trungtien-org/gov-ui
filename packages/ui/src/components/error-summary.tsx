/**
 * @registry name="error-summary" type="ui" title="Error Summary (GOV.UK)" description="GOV.UK WCAG 2.2 AAA form error summary box that auto-focuses on validation errors and links directly to each invalid field." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ErrorSummaryItem {
  id: string;
  message: string;
}

export interface ErrorSummaryProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  errors: ErrorSummaryItem[];
  autoFocus?: boolean;
  onSelectError?: (fieldId: string) => void;
}

export function ErrorSummary({
  title = "Có lỗi cần kiểm tra lại trước khi nộp hồ sơ",
  errors,
  autoFocus = false,
  onSelectError,
  className,
  ...props
}: ErrorSummaryProps) {
  const boxRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (autoFocus && errors.length > 0) {
      boxRef.current?.focus();
    }
  }, [autoFocus, errors]);

  if (errors.length === 0) return null;

  return (
    <div
      ref={boxRef}
      tabIndex={-1}
      role="alert"
      aria-labelledby="gov-error-summary-title"
      className={cn(
        "border-4 border-[var(--gov-danger)] bg-[var(--gov-surface)] p-4 sm:p-5 rounded-[var(--gov-radius-sm)]",
        className,
      )}
      {...props}
    >
      <h2
        id="gov-error-summary-title"
        className="text-base font-bold text-[var(--gov-danger)] mb-2.5"
      >
        {title}
      </h2>
      <ul className="list-disc pl-5 space-y-1.5 text-sm">
        {errors.map((err) => (
          <li key={err.id}>
            <a
              href={`#${err.id}`}
              onClick={(e) => {
                if (onSelectError) {
                  e.preventDefault();
                  onSelectError(err.id);
                } else {
                  const target = document.getElementById(err.id);
                  if (target) {
                    e.preventDefault();
                    target.focus();
                    target.scrollIntoView({ behavior: "smooth", block: "center" });
                  }
                }
              }}
              className="font-semibold text-[var(--gov-danger)] underline underline-offset-4 hover:opacity-80"
            >
              {err.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
