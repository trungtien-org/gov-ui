/**
 * @registry name="kbd" type="ui" title="Kbd" description="Keyboard shortcut indicator badge for admin-ops workflows and WCAG keyboard guidance." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Kbd({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        "inline-flex items-center justify-center px-1.5 py-0.5 text-[0.6875rem] font-mono font-semibold rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface-alt)] text-[var(--gov-text)] shadow-[0_1px_0_var(--gov-border-strong)]",
        className,
      )}
      {...props}
    />
  );
}
