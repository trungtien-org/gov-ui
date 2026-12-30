/**
 * @registry name="avatar-group" type="ui" title="AvatarGroup" description="Overlapping institutional committee or faculty avatar stack with +N overflow counter and accessible member roster tooltip." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Avatar } from "./avatar";

export interface AvatarGroupMember {
  id: string;
  name: string;
  role?: string;
  src?: string;
}

export interface AvatarGroupProps {
  members: AvatarGroupMember[];
  max?: number;
  size?: "sm" | "md";
  ariaLabel?: string;
  collapseLabel?: string;
  moreLabel?: (count: number) => string;
  className?: string;
}

export function AvatarGroup({
  members,
  max = 4,
  size = "md",
  ariaLabel = "Danh sách thành viên hội đồng",
  collapseLabel = "Thu gọn",
  moreLabel = (count) => `Xem thêm ${count} thành viên khác`,
  className,
}: AvatarGroupProps) {
  const [expanded, setExpanded] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const tooltipId = React.useId();

  const visible = members.slice(0, max);
  const overflow = members.slice(max);
  const activeMember = members.find((m) => m.id === activeId);

  const overflowSize = size === "sm" ? "h-7 w-7 text-[0.6875rem]" : "h-9 w-9 text-xs";

  React.useEffect(() => {
    if (!expanded && !activeId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpanded(false);
        setActiveId(null);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [expanded, activeId]);

  return (
    <div ref={rootRef} className={cn("relative inline-flex flex-col min-w-0", className)}>
      <div
        role="group"
        aria-label={`${ariaLabel} (${members.length})`}
        className="relative inline-flex items-center"
      >
        <div className="flex items-center -space-x-2">
          {visible.map((member) => {
            const isActive = activeId === member.id && !expanded;
            return (
              <button
                key={member.id}
                type="button"
                onMouseEnter={() => setActiveId(member.id)}
                onMouseLeave={() => setActiveId((prev) => (prev === member.id ? null : prev))}
                onFocus={() => setActiveId(member.id)}
                onBlur={() => setActiveId((prev) => (prev === member.id ? null : prev))}
                onClick={() =>
                  setActiveId((prev) => (prev === member.id ? null : member.id))
                }
                aria-label={member.role ? `${member.name} — ${member.role}` : member.name}
                aria-describedby={isActive ? tooltipId : undefined}
                className="relative rounded-full ring-2 ring-[var(--gov-surface)] cursor-pointer focus-visible:z-20 hover:z-10 transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
              >
                <Avatar src={member.src} name={member.name} alt={member.name} size={size} />
              </button>
            );
          })}

          {overflow.length > 0 && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              aria-label={moreLabel(overflow.length)}
              className={cn(
                "relative inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--gov-border-strong)] bg-[var(--gov-surface-alt)] font-mono font-semibold text-[var(--gov-text)] ring-2 ring-[var(--gov-surface)] gov-tabular cursor-pointer hover:bg-[var(--gov-primary-soft)] hover:text-[var(--gov-primary-soft-fg)] transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]",
                overflowSize,
              )}
            >
              +{overflow.length}
            </button>
          )}
        </div>
      </div>

      {activeMember && !expanded && (
        <div
          id={tooltipId}
          role="tooltip"
          className="absolute top-full left-0 z-20 mt-1.5 pointer-events-none whitespace-nowrap inline-flex items-center gap-2 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] px-2.5 py-1 text-xs shadow-[var(--gov-shadow)]"
        >
          <span className="font-medium text-[var(--gov-text)]">{activeMember.name}</span>
          {activeMember.role && (
            <span className="text-[var(--gov-muted)]">· {activeMember.role}</span>
          )}
        </div>
      )}

      {expanded && overflow.length > 0 && (
        <div className="absolute top-full left-0 z-30 mt-1.5 w-64 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] p-2.5 space-y-1.5 text-xs shadow-[var(--gov-shadow-lg)]">
          <div className="flex items-center justify-between gap-2 pb-1 border-b border-[var(--gov-border)]">
            <span className="font-semibold text-[var(--gov-text)]">
              {ariaLabel} ({members.length})
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="text-[0.6875rem] font-medium text-[var(--gov-muted)] hover:text-[var(--gov-text)] cursor-pointer"
            >
              {collapseLabel}
            </button>
          </div>
          <ul className="space-y-1">
            {members.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-2 min-w-0">
                <span className="font-medium text-[var(--gov-text)] truncate">{m.name}</span>
                {m.role && (
                  <span className="text-[0.6875rem] text-[var(--gov-muted)] shrink-0">
                    {m.role}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
