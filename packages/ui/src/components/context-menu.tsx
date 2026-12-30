/**
 * @registry name="context-menu" type="ui" title="Context Menu" description="Right-click / keyboard action menu for administrative document lists and dossier tables." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ContextMenuAction {
  id: string;
  label: string;
  danger?: boolean;
  onSelect?: () => void;
}

export interface ContextMenuProps {
  actions: ContextMenuAction[];
  children: React.ReactNode;
  className?: string;
}

export function ContextMenu({ actions, children, className }: ContextMenuProps) {
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  React.useEffect(() => {
    const close = () => setPos(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPos(null);
    };
    window.addEventListener("click", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      onContextMenu={(e) => {
        e.preventDefault();
        setPos({ x: e.clientX, y: e.clientY });
      }}
      className={cn("relative", className)}
    >
      {children}
      {lastAction && (
        <div className="mt-1.5 text-xs text-[var(--gov-muted)]">
          Thao tác gần nhất: <strong className="text-[var(--gov-text)]">{lastAction}</strong>
        </div>
      )}
      {pos && (
        <div
          role="menu"
          style={{ left: pos.x, top: pos.y }}
          className="fixed z-50 min-w-[200px] rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] p-1 shadow-[var(--gov-shadow-lg)]"
        >
          {actions.map((act) => (
            <button
              key={act.id}
              type="button"
              role="menuitem"
              onClick={() => {
                setLastAction(act.label);
                act.onSelect?.();
                setPos(null);
              }}
              className={cn(
                "w-full text-left px-3 py-1.5 text-sm rounded-[var(--gov-radius-sm)] hover:bg-[var(--gov-surface-alt)] cursor-pointer",
                act.danger ? "text-[var(--gov-danger)] font-semibold" : "text-[var(--gov-text)]",
              )}
            >
              {act.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
