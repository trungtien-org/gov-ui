/**
 * @registry name="input-group" type="ui" title="Input Group" description="Compound input container with prefix/suffix addons such as currency (VNĐ), example domain (.example.vn), or lookup buttons." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InputGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  prefixText?: string;
  suffixText?: string;
}

export function InputGroup({
  prefixText,
  suffixText,
  className,
  children,
  ...props
}: InputGroupProps) {
  return (
    <div
      className={cn(
        "flex items-stretch overflow-hidden rounded-[var(--gov-radius-sm)] border-[length:var(--gov-border-width)] border-[var(--gov-border-strong)] bg-[var(--gov-surface)]",
        className,
      )}
      {...props}
    >
      {prefixText && (
        <span className="inline-flex items-center px-3 text-xs font-mono font-semibold bg-[var(--gov-surface-alt)] text-[var(--gov-muted)] border-r border-[var(--gov-border)]">
          {prefixText}
        </span>
      )}
      <div className="flex-1 [&>input]:border-0 [&>input]:rounded-none">{children}</div>
      {suffixText && (
        <span className="inline-flex items-center px-3 text-xs font-mono font-semibold bg-[var(--gov-surface-alt)] text-[var(--gov-muted)] border-l border-[var(--gov-border)]">
          {suffixText}
        </span>
      )}
    </div>
  );
}
