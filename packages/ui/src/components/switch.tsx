/**
 * @registry name="switch" type="ui" title="Switch" description="Accessible binary toggle built on @base-ui/react for high-contrast mode, SMS notifications, and e-dossier preferences." dependencies="@base-ui/react"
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
        className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-[var(--gov-border-strong)] bg-[var(--gov-surface-alt)] p-0.5 transition-colors data-[checked]:bg-[var(--gov-primary)] data-[checked]:border-[var(--gov-primary)]"
      >
        <BaseSwitch.Thumb className="block h-4 w-4 rounded-full bg-white shadow transition-transform translate-x-0 data-[checked]:translate-x-5" />
      </BaseSwitch.Root>
      {(label || description) && (
        <span className="flex flex-col">
          {label && <span className="text-sm font-semibold text-[var(--gov-text)]">{label}</span>}
          {description && <span className="text-xs text-[var(--gov-muted)]">{description}</span>}
        </span>
      )}
    </label>
  );
}
