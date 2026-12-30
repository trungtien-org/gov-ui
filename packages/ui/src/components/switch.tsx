/**
 * @registry name="switch" type="ui" title="Switch" description="Accessible binary toggle built on @base-ui/react with glide transform thumb physics and semantic tokens." dependencies="@base-ui/react"
 */
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "../lib/cn";

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function Switch({
  checked,
  defaultChecked,
  onCheckedChange,
  label,
  description,
  disabled,
  className,
}: SwitchProps) {
  return (
    <label
      className={cn(
        "inline-flex items-center gap-3 cursor-pointer select-none",
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      <BaseSwitch.Root
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        onCheckedChange={(val) => onCheckedChange?.(Boolean(val))}
        className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-[var(--gov-border-strong)] bg-[var(--gov-surface-alt)] p-0.5 transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] data-[checked]:bg-[var(--gov-primary)] data-[checked]:border-[var(--gov-primary)] before:content-[''] before:absolute before:-inset-1.5"
      >
        <BaseSwitch.Thumb className="block h-3.5 w-3.5 rounded-full bg-[var(--gov-surface)] shadow-xs transition-transform duration-[var(--gov-dur-glide)] ease-[var(--gov-ease-glide)] translate-x-0 data-[checked]:translate-x-4 data-[checked]:bg-[var(--gov-primary-fg)]" />
      </BaseSwitch.Root>
      {(label || description) && (
        <span className="flex flex-col">
          {label && <span className="text-[0.8125rem] font-medium text-[var(--gov-text)]">{label}</span>}
          {description && <span className="text-xs text-[var(--gov-muted)]">{description}</span>}
        </span>
      )}
    </label>
  );
}
