/**
 * @registry name="announcement-bar" type="ui" title="Announcement Bar" description="Dismissible institutional top alert bar for urgent public advisories, admission deadlines, or scheduled maintenance." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "./badge";

export interface AnnouncementBarProps extends React.HTMLAttributes<HTMLDivElement> {
  tag?: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  dismissible?: boolean;
  tone?: "primary" | "warning" | "info";
}

export function AnnouncementBar({
  tag = "THÔNG BÁO",
  message,
  actionLabel,
  onAction,
  dismissible = true,
  tone = "primary",
  className,
  ...props
}: AnnouncementBarProps) {
  const [visible, setVisible] = React.useState(true);
  if (!visible) return null;

  const toneClass =
    tone === "warning"
      ? "bg-[var(--gov-warning-soft)] text-[var(--gov-warning-fg)] border-b border-[var(--gov-warning)]/40"
      : tone === "info"
        ? "bg-[var(--gov-info-soft)] text-[var(--gov-info-fg)] border-b border-[var(--gov-info)]/40"
        : "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]";

  return (
    <div
      role="region"
      aria-label={tag}
      className={cn(
        "w-full px-4 py-2.5 text-sm flex flex-wrap items-center justify-between gap-3 rounded-[var(--gov-radius-sm)]",
        toneClass,
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <Badge
          variant={tone === "primary" ? "accent" : tone === "warning" ? "warning" : "info"}
          size="sm"
        >
          {tag}
        </Badge>
        <span className="font-medium leading-snug">{message}</span>
      </div>
      <div className="flex items-center gap-3">
        {actionLabel && (
          <button
            type="button"
            onClick={onAction}
            className="text-xs font-semibold underline underline-offset-4 cursor-pointer hover:opacity-80"
          >
            {actionLabel}
          </button>
        )}
        {dismissible && (
          <button
            type="button"
            aria-label="Đóng thông báo"
            onClick={() => setVisible(false)}
            className="text-xs font-semibold px-1.5 py-0.5 rounded hover:bg-black/10 cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
