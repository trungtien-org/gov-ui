/**
 * @registry name="checkbox" type="ui" title="Checkbox" description="Accessible large-target checkbox built on @base-ui/react for declaration agreements and dossier checklists." dependencies="@base-ui/react"
 */
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { cn } from "../lib/cn";

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function Checkbox({
  checked,
  defaultChecked,
  onCheckedChange,
  label,
  description,
  disabled,
  id,
  className,
}: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "inline-flex items-start gap-3 cursor-pointer select-none",
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      <BaseCheckbox.Root
        id={id}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        onCheckedChange={(val) => onCheckedChange?.(Boolean(val))}
        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--gov-radius-sm)] border-2 border-[var(--gov-border-strong)] bg-[var(--gov-surface)] data-[checked]:bg-[var(--gov-primary)] data-[checked]:border-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
      >
        <BaseCheckbox.Indicator className="text-xs font-semibold leading-none">
          ✓
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      {(label || description) && (
        <span className="flex flex-col">
          {label && <span className="text-sm font-medium text-[var(--gov-text)]">{label}</span>}
          {description && (
            <span className="text-xs text-[var(--gov-muted)] mt-0.5">{description}</span>
          )}
        </span>
      )}
    </label>
  );
}
