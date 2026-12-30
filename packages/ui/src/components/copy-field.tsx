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
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback gracefully when clipboard permissions are restricted
    }
    setCopied(true);
    onCopied?.(value);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={cn("w-full space-y-1.5 min-w-0", className)}>
      {label && (
        <div className="text-[12px] font-medium text-[var(--gov-text)]">{label}</div>
      )}
      <div className="flex items-center justify-between gap-2 min-w-0 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/55 pl-3 pr-1 py-1">
        <code className="min-w-0 flex-1 truncate font-mono text-[13px] font-medium text-[var(--gov-text)] gov-tabular select-all">
          {value}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`${copyLabel} ${label ?? value}`}
          className={cn(
            "inline-flex h-7 shrink-0 items-center gap-1.5 px-2.5 gov-concentric-control border text-[12px] font-medium cursor-pointer transition-[background-color,border-color,color,transform] duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] active:scale-[0.97] motion-reduce:transition-none",
            copied
              ? "border-[var(--gov-success)]/45 bg-[var(--gov-success-soft)] text-[var(--gov-success-fg)]"
              : "border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] hover:border-[var(--gov-border-strong)]",
          )}
        >
          {copied ? (
            <CheckCircleIcon size={14} className="shrink-0" />
          ) : (
            <CopyCodeIcon size={14} className="shrink-0 text-[var(--gov-muted)]" />
          )}
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${copiedLabel}: ${value}` : ""}
      </span>
      {hint && <p className="text-[11px] text-[var(--gov-muted)]">{hint}</p>}
    </div>
  );
}
