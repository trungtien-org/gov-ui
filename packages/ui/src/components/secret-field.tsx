/**
 * @registry name="secret-field" type="ui" title="Secret Field" description="Masked citizen ID (CCCD), CA signing PIN, or API key field with accessible show/hide and copy buttons." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SecretFieldProps {
  value: string;
  label?: string;
  className?: string;
}

export function SecretField({ value, label = "Số định danh / Mã bảo mật", className }: SecretFieldProps) {
  const [revealed, setRevealed] = React.useState(false);
  const [copyState, setCopyState] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const masked =
    value.length > 4
      ? `${"•".repeat(Math.max(4, value.length - 4))}${value.slice(-4)}`
      : "••••";

  const handleCopy = async () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      setCopyState("copied");
      timerRef.current = window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      setCopyState("error");
    }
  };

  return (
    <div className={cn("space-y-1.5", className)}>
      {label && <div className="text-xs font-semibold text-[var(--gov-muted)]">{label}</div>}
      <div className="flex items-center gap-2 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] px-3 py-2">
        <code className={cn("flex-1 font-mono text-sm gov-tabular text-[var(--gov-text)] truncate", revealed && "select-all")}>
          {revealed ? value : masked}
        </code>
        <button
          type="button"
          onClick={() => setRevealed((r) => !r)}
          className="text-xs font-semibold text-[var(--gov-link)] underline underline-offset-2 cursor-pointer"
        >
          {revealed ? "Ẩn" : "Hiện"}
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="text-xs font-semibold px-2 py-0.5 rounded border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] text-[var(--gov-text)] cursor-pointer"
        >
          {copyState === "copied" ? "✓" : copyState === "error" ? "Lỗi" : "Chép"}
        </button>
      </div>
      {copyState === "error" && (
        <p role="status" className="text-[0.6875rem] text-[var(--gov-danger-fg)]">
          Không thể sao chép tự động — nhấn Hiện để chọn và sao chép tay.
        </p>
      )}
    </div>
  );
}
