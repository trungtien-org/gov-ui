/**
 * @registry name="hover-card" type="ui" title="Hover Card" description="Accessible glossary and department contact preview card triggered by hover or keyboard focus." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface HoverCardProps {
  trigger: React.ReactNode;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function HoverCard({ trigger, title, children, className }: HoverCardProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <span
      className={cn("relative inline-block", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span className="underline decoration-dotted underline-offset-4 cursor-help font-semibold text-[var(--gov-link)]">
        {trigger}
      </span>
      {open && (
        <div
          role="tooltip"
          className="gov-card absolute left-0 top-full z-40 mt-2 w-72 p-3.5 text-left shadow-[var(--gov-shadow-lg)]"
        >
          <div className="text-xs font-semibold text-[var(--gov-text)] mb-1">{title}</div>
          <div className="text-xs text-[var(--gov-muted)] leading-relaxed">{children}</div>
        </div>
      )}
    </span>
  );
}
