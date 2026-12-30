/**
 * @registry name="combobox" type="ui" title="Combobox" description="Searchable institutional autocomplete selector for provinces, wards, academic majors, and procedure codes." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ComboboxOption {
  value: string;
  label: string;
  meta?: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  emptyText?: string;
  className?: string;
}

export function Combobox({
  options,
  value,
  onValueChange,
  placeholder = "Tìm đơn vị / ngành đào tạo...",
  emptyText = "Không tìm thấy kết quả phù hợp",
  className,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [internal, setInternal] = React.useState(value ?? "");

  const selectedValue = value ?? internal;
  const selectedOption = options.find((o) => o.value === selectedValue);

  const filtered = options.filter((o) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      o.label.toLowerCase().includes(q) ||
      o.value.toLowerCase().includes(q) ||
      (o.meta?.toLowerCase().includes(q) ?? false)
    );
  });

  return (
    <div className={cn("relative w-full", className)}>
      <input
        type="text"
        role="combobox"
        aria-expanded={open}
        value={open ? query : selectedOption?.label ?? query}
        placeholder={placeholder}
        onFocus={() => {
          setOpen(true);
          setQuery("");
        }}
        onBlur={() => window.setTimeout(() => setOpen(false), 160)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        className="gov-input-surface flex h-8 w-full px-3 py-1 text-[0.8125rem]"
      />
      {open && (
        <ul
          role="listbox"
          className="absolute z-40 mt-1 max-h-56 w-full overflow-auto rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] shadow-[var(--gov-shadow-lg)] py-1"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-2 text-xs text-[var(--gov-muted)]">{emptyText}</li>
          ) : (
            filtered.map((opt) => (
              <li key={opt.value}>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setInternal(opt.value);
                    onValueChange?.(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full px-3 py-2 text-left text-sm flex items-center justify-between gap-2 hover:bg-[var(--gov-surface-alt)] cursor-pointer",
                    opt.value === selectedValue &&
                      "bg-[var(--gov-primary-soft)] font-semibold text-[var(--gov-primary-soft-fg)]",
                  )}
                >
                  <span>{opt.label}</span>
                  {opt.meta && (
                    <span className="text-xs font-mono text-[var(--gov-muted)]">{opt.meta}</span>
                  )}
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
