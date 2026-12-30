/**
 * @registry name="error-summary" type="ui" title="Error Summary (GOV.UK)" description="GOV.UK WCAG 2.2 AAA form error summary box linking directly to each invalid field with accessible alert semantics." dependencies=""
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
  focusOnError?: boolean;
  onSelectError?: (fieldId: string) => void;
}

export function ErrorSummary({
  title = "Có lỗi cần kiểm tra lại trước khi nộp hồ sơ",
  errors,
  focusOnError = false,
  onSelectError,
  className,
  ...props
}: ErrorSummaryProps) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const titleId = React.useId();

  React.useEffect(() => {
    if (focusOnError && errors.length > 0) {
      boxRef.current?.focus();
    }
  }, [focusOnError, errors]);

  if (errors.length === 0) return null;

  const focusFieldById = (fieldId: string) => {
    const target = document.getElementById(fieldId);
    if (!target) return false;
    const focusable =
      target.matches("input, select, textarea, button, a[href], [tabindex]")
        ? target
        : target.querySelector<HTMLElement>(
            "input, select, textarea, button, a[href], [tabindex]",
          );
    (focusable ?? target).focus();
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    return true;
  };

  return (
    <div
      ref={boxRef}
      tabIndex={-1}
      role="alert"
      aria-labelledby={titleId}
      className={cn(
        "gov-error-summary border border-[var(--gov-danger)]/50 border-l-[3px] border-l-[var(--gov-danger)] bg-[var(--gov-danger-soft)] p-4 rounded-[var(--gov-radius-control)]",
        className,
      )}
      {...props}
    >
      <h2
        id={titleId}
        className="text-sm font-semibold text-[var(--gov-danger-fg)] mb-2"
      >
        {title}
      </h2>
      <ul className="list-disc pl-5 space-y-1.5 text-[0.8125rem]">
        {errors.map((err) => (
          <li key={err.id}>
            <a
              href={`#${err.id}`}
              onClick={(e) => {
                if (onSelectError) {
                  e.preventDefault();
                  onSelectError(err.id);
                } else if (focusFieldById(err.id)) {
                  e.preventDefault();
                }
              }}
              className="font-semibold text-[var(--gov-danger-fg)] underline underline-offset-4 hover:opacity-80"
            >
              {err.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
