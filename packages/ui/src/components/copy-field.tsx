/**
 * @registry name="copy-field" type="ui" title="CopyField" description="One-click copyable identifier field for sample dossier codes (HS-2026-000123), student IDs (MHU-2026-001), or decree numbers with accessible live confirmation." dependencies=""
 */
import * as React from "react";
import { CheckCircleIcon, CopyCodeIcon } from "../icons";
import { cn } from "../lib/cn";

export interface CopyFieldProps {
  value: string;
  label?: string;
  hint?: string;
  copyLabel?: string;
  copiedLabel?: string;
  onCopied?: (value: string) => void;
  className?: string;
}

export function CopyField({
  value,
  label,
  hint,
  copyLabel = "Sao chép",
  copiedLabel = "Đã chép",
  onCopied,
  className,
}: CopyFieldProps) {
  const [copyState, setCopyState] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<number | null>(null);
  const copied = copyState === "copied";

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      setCopyState("copied");
      onCopied?.(value);
      timerRef.current = window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      setCopyState("error");
    }
  };

  return (
    <div className={cn("w-full space-y-1.5 min-w-0", className)}>
      {label && (
        <div className="text-xs font-medium text-[var(--gov-text)]">{label}</div>
      )}
      <div className="flex items-center justify-between gap-2 min-w-0 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/55 pl-3 pr-1 py-1">
        <code className="min-w-0 flex-1 truncate font-mono text-[0.8125rem] font-medium text-[var(--gov-text)] gov-tabular select-all">
          {value}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`${copyLabel} ${label ?? value}`}
          className={cn(
            "gov-touch-target inline-flex h-[var(--gov-ctrl-h-sm)] min-w-[5.5rem] shrink-0 items-center justify-center gap-1.5 px-2.5 gov-concentric-control text-xs font-medium shadow-xs cursor-pointer transition-[background-color,color,transform] duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] active:scale-[0.97] motion-reduce:transition-none",
            copied
              ? "bg-[var(--gov-success-soft)] text-[var(--gov-success-fg)]"
              : "bg-[var(--gov-surface)] text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]",
          )}
        >
          {copied ? (
            <CheckCircleIcon size={14} className="shrink-0" />
          ) : (
            <CopyCodeIcon size={14} className="shrink-0 text-[var(--gov-muted)]" />
          )}
          <span>{copied ? copiedLabel : copyState === "error" ? "Lỗi chép" : copyLabel}</span>
        </button>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${copiedLabel}: ${value}` : copyState === "error" ? "Không thể sao chép vào bộ nhớ tạm" : ""}
      </span>
      {copyState === "error" && (
        <p className="text-[0.6875rem] text-[var(--gov-danger-fg)]">
          Không thể sao chép tự động — hãy chọn mã phía trên để chép tay hoặc thử lại.
        </p>
      )}
      {hint && <p className="text-[0.6875rem] text-[var(--gov-muted)]">{hint}</p>}
    </div>
  );
}
