/**
 * @registry name="toast" type="ui" title="Toast" description="Accessible live-region notification toast for dossier submission receipts and digital signature confirmation." dependencies=""
 */
import { cn } from "../lib/cn";

export interface ToastProps {
  title: string;
  description?: string;
  variant?: "info" | "success" | "warning" | "danger";
  onDismiss?: () => void;
  className?: string;
}

export function Toast({
  title,
  description,
  variant = "success",
  onDismiss,
  className,
}: ToastProps) {
  const accent =
    variant === "success"
      ? "border-l-[var(--gov-success)]"
      : variant === "warning"
        ? "border-l-[var(--gov-warning)]"
        : variant === "danger"
          ? "border-l-[var(--gov-danger)]"
          : "border-l-[var(--gov-info)]";

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "gov-card border-l-2 px-4 py-3 flex items-start justify-between gap-3 max-w-md shadow-[var(--gov-shadow-lg)]",
        accent,
        className,
      )}
    >
      <div>
        <div className="text-sm font-semibold text-[var(--gov-text)]">{title}</div>
        {description && (
          <div className="text-xs text-[var(--gov-muted)] mt-0.5 leading-relaxed">
            {description}
          </div>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="Đóng thông báo"
          onClick={onDismiss}
          className="text-xs font-semibold text-[var(--gov-muted)] hover:text-[var(--gov-text)] cursor-pointer"
        >
          ✕
        </button>
      )}
    </div>
  );
}
