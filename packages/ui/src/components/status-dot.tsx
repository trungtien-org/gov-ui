/**
 * @registry name="status-dot" type="ui" title="StatusDot" description="Compact semantic status indicator dot with accessible Vietnamese/English label for public-service dossier lifecycle stages." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export type DossierDotStatus =
  | "received"
  | "processing"
  | "supplement"
  | "completed"
  | "rejected"
  | "neutral";

export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: DossierDotStatus;
  label?: string;
  pulse?: boolean;
  size?: "sm" | "md";
}

const STATUS_CONFIG: Record<
  DossierDotStatus,
  { dotClass: string; haloClass: string; textClass: string; defaultLabel: string }
> = {
  received: {
    dotClass: "border-2 border-[var(--gov-info)] bg-transparent",
    haloClass: "bg-[var(--gov-info)]",
    textClass: "text-[var(--gov-info-fg)]",
    defaultLabel: "Tiếp nhận",
  },
  processing: {
    dotClass: "bg-[var(--gov-info)]",
    haloClass: "bg-[var(--gov-info)]",
    textClass: "text-[var(--gov-info-fg)]",
    defaultLabel: "Đang xử lý",
  },
  supplement: {
    dotClass: "bg-[var(--gov-warning)]",
    haloClass: "bg-[var(--gov-warning)]",
    textClass: "text-[var(--gov-warning-fg)]",
    defaultLabel: "Chờ bổ sung",
  },
  completed: {
    dotClass: "bg-[var(--gov-success)]",
    haloClass: "bg-[var(--gov-success)]",
    textClass: "text-[var(--gov-success-fg)]",
    defaultLabel: "Hoàn tất",
  },
  rejected: {
    dotClass: "bg-[var(--gov-danger)]",
    haloClass: "bg-[var(--gov-danger)]",
    textClass: "text-[var(--gov-danger-fg)]",
    defaultLabel: "Từ chối",
  },
  neutral: {
    dotClass: "bg-[var(--gov-muted)]",
    haloClass: "bg-[var(--gov-muted)]",
    textClass: "text-[var(--gov-muted)]",
    defaultLabel: "Lưu nháp",
  },
};

export function StatusDot({
  status,
  label,
  pulse = false,
  size = "md",
  className,
  ...props
}: StatusDotProps) {
  const cfg = STATUS_CONFIG[status];
  const displayLabel = label ?? cfg.defaultLabel;
  const shouldPulse = pulse && status === "processing";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-medium leading-none",
        size === "sm" ? "text-xs" : "text-[0.8125rem]",
        cfg.textClass,
        className,
      )}
      {...props}
    >
      <span className="relative inline-flex shrink-0 items-center justify-center">
        {shouldPulse && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute inline-flex rounded-full opacity-30 gov-pulse-once-3 motion-reduce:animate-none",
              size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3",
              cfg.haloClass,
            )}
          />
        )}
        <span
          aria-hidden="true"
          className={cn(
            "relative inline-flex rounded-full",
            size === "sm" ? "h-2 w-2" : "h-2.5 w-2.5",
            cfg.dotClass,
          )}
        />
      </span>
      <span>{displayLabel}</span>
    </span>
  );
}
