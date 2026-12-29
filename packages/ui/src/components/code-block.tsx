/**
 * @registry name="code-block" type="ui" title="Code Block" description="Monospace code and CLI command block with one-click copy button and accessible label." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
}

export function CodeBlock({
  code,
  language = "tsx",
  title,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]",
        className,
      )}
    >
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[var(--gov-border)] bg-[var(--gov-header-bg)] text-xs">
        <span className="font-mono font-semibold text-[var(--gov-muted)]">
          {title ?? language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="px-2 py-0.5 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] text-[var(--gov-text)] font-semibold hover:bg-[var(--gov-surface-alt)] cursor-pointer"
        >
          {copied ? "✓ Đã sao chép" : "Sao chép"}
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-xs leading-relaxed font-mono text-[var(--gov-text)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
