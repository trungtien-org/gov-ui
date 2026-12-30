/**
 * @registry name="code-block" type="ui" title="Code Block" description="Monospace code and CLI command block with one-click copy button and accessible label." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  wrap?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  className?: string;
}

export function CodeBlock({
  code,
  language = "tsx",
  title,
  wrap = false,
  copyLabel = "Sao chép",
  copiedLabel = "✓ Đã chép",
  className,
}: CodeBlockProps) {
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
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
      timerRef.current = window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      setCopyState("error");
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-[var(--gov-border)] bg-[var(--gov-header-bg)] text-xs">
        <span className="font-mono font-semibold text-[var(--gov-muted)] truncate">
          {title ?? language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-w-[5.5rem] items-center justify-center px-2.5 py-1 rounded-[var(--gov-radius-sm)] bg-[var(--gov-surface)] text-[var(--gov-text)] font-medium shadow-xs hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
        >
          {copied ? copiedLabel : copyState === "error" ? "Lỗi chép" : copyLabel}
        </button>
      </div>
      <div className="relative flex-1 min-w-0">
        <pre
          className={cn(
            "h-full p-3.5 text-xs leading-relaxed font-mono text-[var(--gov-text)]",
            wrap
              ? "whitespace-pre-wrap break-words"
              : "overflow-x-auto whitespace-pre",
          )}
        >
          <code>{code}</code>
        </pre>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? copiedLabel : copyState === "error" ? "Không thể sao chép vào bộ nhớ tạm" : ""}
      </span>
    </div>
  );
}
