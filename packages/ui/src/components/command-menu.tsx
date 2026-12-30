/**
 * @registry name="command-menu" type="ui" title="Command Menu" description="Keyboard-first quick search palette (Ctrl+K) for finding public services, decrees, and academic records." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface CommandMenuItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  onSelect?: () => void;
}

export interface CommandMenuProps {
  items: CommandMenuItem[];
  placeholder?: string;
  className?: string;
}

export function CommandMenu({
  items,
  placeholder = "Tra cứu nhanh thủ tục, văn bản, học phần...",
  className,
}: CommandMenuProps) {
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const filtered = items.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  });

  const groups = Array.from(new Set(filtered.map((i) => i.group)));

  return (
    <div className={cn("gov-card overflow-hidden", className)}>
      <div className="border-b border-[var(--gov-border)] px-3.5 py-2.5 flex items-center gap-2 bg-[var(--gov-surface)]">
        <span aria-hidden="true" className="text-[var(--gov-muted)] text-sm">
          ⌕
        </span>
        <input
          type="search"
          aria-label={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-[0.8125rem] text-[var(--gov-text)] placeholder:text-[var(--gov-muted)] focus-visible:outline-2 focus-visible:outline-[var(--gov-primary)] focus-visible:outline-offset-2 rounded-[var(--gov-radius-sm)]"
        />
        <kbd className="text-[0.6875rem] font-mono px-1.5 py-0.5 rounded border border-[var(--gov-border)] text-[var(--gov-muted)]">
          Ctrl+K
        </kbd>
      </div>
      <div className="max-h-64 overflow-y-auto p-2 space-y-2">
        {groups.length === 0 ? (
          <div className="py-6 text-center text-xs text-[var(--gov-muted)]">
            Không có mục phù hợp với “{query}”
          </div>
        ) : (
          groups.map((group) => (
            <div key={group}>
              <div className="px-2 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider text-[var(--gov-muted)]">
                {group}
              </div>
              <div className="space-y-0.5">
                {filtered
                  .filter((i) => i.group === group)
                  .map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        item.onSelect?.();
                      }}
                      className={cn(
                        "w-full flex items-center justify-between px-2.5 py-2 rounded-[var(--gov-radius-sm)] text-sm text-left cursor-pointer hover:bg-[var(--gov-surface-alt)]",
                        selectedId === item.id &&
                          "bg-[var(--gov-primary-soft)] text-[var(--gov-primary-soft-fg)] font-semibold",
                      )}
                    >
                      <span>{item.label}</span>
                      {item.shortcut && (
                        <span className="text-[0.6875rem] font-mono text-[var(--gov-muted)]">
                          {item.shortcut}
                        </span>
                      )}
                    </button>
                  ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
