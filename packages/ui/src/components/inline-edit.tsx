/**
 * @registry name="inline-edit" type="ui" title="InlineEdit" description="In-place editable heading or dossier note field supporting Enter to save, Escape to cancel, and mobile-safe 16px input ergonomics." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InlineEditProps {
  value?: string;
  defaultValue?: string;
  onSave?: (nextValue: string) => void;
  label?: string;
  placeholder?: string;
  editLabel?: string;
  saveLabel?: string;
  cancelLabel?: string;
  disabled?: boolean;
  className?: string;
}

export function InlineEdit({
  value,
  defaultValue = "",
  onSave,
  label,
  placeholder = "Nhập tiêu đề hồ sơ hoặc ghi chú...",
  editLabel = "Sửa",
  saveLabel = "Lưu",
  cancelLabel = "Hủy",
  disabled = false,
  className,
}: InlineEditProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value !== undefined ? value : internal;

  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(current);
  const [statusMsg, setStatusMsg] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const shouldRestoreFocusRef = React.useRef(false);

  React.useEffect(() => {
    if (!editing) setDraft(current);
  }, [current, editing]);

  React.useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    } else if (shouldRestoreFocusRef.current) {
      shouldRestoreFocusRef.current = false;
      triggerRef.current?.focus();
    }
  }, [editing]);

  const startEdit = () => {
    if (disabled) return;
    setDraft(current);
    setStatusMsg("");
    setEditing(true);
  };

  const commitSave = () => {
    const cleaned = draft.trim();
    const next = cleaned.length > 0 ? cleaned : current;
    if (value === undefined) setInternal(next);
    onSave?.(next);
    setStatusMsg(`${saveLabel}: ${next}`);
    shouldRestoreFocusRef.current = true;
    setEditing(false);
  };

  const cancelEdit = () => {
    setDraft(current);
    setStatusMsg("");
    shouldRestoreFocusRef.current = true;
    setEditing(false);
  };

  return (
    <div className={cn("w-full space-y-1.5 min-w-0", className)}>
      {label && (
        <div className="text-xs font-medium text-[var(--gov-muted)]">{label}</div>
      )}

      {editing ? (
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 min-w-0">
          <input
            ref={inputRef}
            type="text"
            value={draft}
            aria-label={label ?? placeholder}
            placeholder={placeholder}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                commitSave();
              } else if (e.key === "Escape") {
                e.preventDefault();
                cancelEdit();
              }
            }}
            className="gov-input-surface h-[var(--gov-ctrl-h-md)] min-w-0 flex-1 px-2.5 text-base sm:text-[0.8125rem] text-[var(--gov-text)]"
          />
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={commitSave}
              className="gov-btn-primary gov-touch-target h-[var(--gov-ctrl-h-md)] px-3 text-xs font-medium cursor-pointer"
            >
              {saveLabel}
            </button>
            <button
              type="button"
              onClick={cancelEdit}
              className="gov-touch-target h-[var(--gov-ctrl-h-md)] px-2.5 text-xs font-medium rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-muted)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
            >
              {cancelLabel}
            </button>
          </div>
        </div>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          disabled={disabled}
          onClick={startEdit}
          aria-label={`${editLabel}: ${current || placeholder}`}
          className="group -mx-2.5 w-[calc(100%+1.25rem)] min-w-0 flex items-center justify-between gap-2 rounded-[var(--gov-radius-control)] border border-transparent hover:border-[var(--gov-border)] hover:bg-[var(--gov-surface-alt)]/55 px-2.5 py-1.5 text-left cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
        >
          <span
            className={cn(
              "min-w-0 truncate text-sm font-medium",
              current ? "text-[var(--gov-text)]" : "text-[var(--gov-muted)]",
            )}
          >
            {current || placeholder}
          </span>
          <span className="shrink-0 text-[0.6875rem] font-medium text-[var(--gov-muted)] group-hover:text-[var(--gov-primary-soft-fg)] transition-colors duration-[var(--gov-dur-fast)]">
            {editLabel}
          </span>
        </button>
      )}
      <span role="status" aria-live="polite" className="sr-only">
        {statusMsg}
      </span>
    </div>
  );
}
