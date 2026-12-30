/**
 * @registry name="empty-state" type="ui" title="EmptyState" description="Authoritative institutional empty state with role='status' for zero-dossier queues, missing course matches, or empty document inboxes." dependencies=""
 */
import * as React from "react";
import { DossierIcon } from "../icons";
import { cn } from "../lib/cn";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  compact?: boolean;
  live?: boolean;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  secondaryAction,
  compact = false,
  live = false,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      role="status"
      aria-live={live ? "polite" : "off"}
      className={cn(
        "w-full rounded-[var(--gov-radius)] border-[length:var(--gov-border-width)] border-dashed border-[var(--gov-border-strong)]/60 bg-[var(--gov-surface-alt)]/35 flex flex-col items-center justify-center text-center",
        compact ? "px-4 py-6 gap-2.5" : "px-6 py-10 gap-3",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--gov-surface)] text-[var(--gov-muted)] shadow-xs"
      >
        {icon ?? <DossierIcon size={20} />}
      </div>

      <div className="space-y-1 max-w-[44ch]">
        <h3 className="text-sm font-semibold tracking-tight text-[var(--gov-text)]">
          {title}
        </h3>
        {description && (
          <p className="text-[0.8125rem] text-[var(--gov-muted)] leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {(action || secondaryAction) && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
