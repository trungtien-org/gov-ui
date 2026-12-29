/**
 * @registry name="select" type="ui" title="Select" description="Accessible native-clarity dropdown select built on @base-ui/react for administrative jurisdictions, semesters, and document types." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { cn } from "../lib/cn";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}

export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Chọn một mục...",
  ariaLabel = "Chọn giá trị",
  className,
}: SelectProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value ?? "");
  const current = value ?? internal;
  const activeOption = options.find((o) => o.value === current);

  return (
    <BaseSelect.Root
      value={current}
      onValueChange={(val) => {
        if (val != null) {
          setInternal(String(val));
          onValueChange?.(String(val));
        }
      }}
    >
      <BaseSelect.Trigger
        aria-label={ariaLabel}
        className={cn(
          "gov-input-surface flex h-8 w-full items-center justify-between gap-2 px-3 text-[13px] cursor-pointer",
          className,
        )}
      >
        <span className="truncate">{activeOption?.label ?? placeholder}</span>
        <BaseSelect.Icon className="text-xs text-[var(--gov-muted)]">▾</BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={6} className="z-50">
          <BaseSelect.Popup className="min-w-[220px] max-h-60 overflow-y-auto rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] p-1 shadow-[var(--gov-shadow-lg)]">
            {options.map((opt) => (
              <BaseSelect.Item
                key={opt.value}
                value={opt.value}
                className="flex items-center justify-between px-3 py-1.5 text-[13px] rounded-[var(--gov-radius-sm)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--gov-primary)] text-[var(--gov-text)] data-[highlighted]:bg-[var(--gov-surface-alt)] data-[selected]:font-semibold data-[selected]:text-[var(--gov-primary)]"
              >
                <BaseSelect.ItemText>{opt.label}</BaseSelect.ItemText>
                <BaseSelect.ItemIndicator>✓</BaseSelect.ItemIndicator>
              </BaseSelect.Item>
            ))}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
