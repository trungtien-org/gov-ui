/**
 * @registry name="radio-group" type="ui" title="Radio Group" description="Accessible radio choice list built on @base-ui/react for GOV.UK-style citizen declaration questions." dependencies="@base-ui/react"
 */
import { Radio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { cn } from "../lib/cn";

export interface RadioOption {
  value: string;
  label: string;
  hint?: string;
}

export interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  legend?: string;
  className?: string;
}

export function RadioGroup({
  options,
  value,
  defaultValue,
  onValueChange,
  legend,
  className,
}: RadioGroupProps) {
  return (
    <fieldset className={cn("space-y-2.5", className)}>
      {legend && (
        <legend className="text-sm font-semibold text-[var(--gov-text)] mb-2">{legend}</legend>
      )}
      <BaseRadioGroup
        value={value}
        defaultValue={defaultValue}
        onValueChange={(val) => onValueChange?.(String(val))}
        className="space-y-2"
      >
        {options.map((opt) => (
          <label
            key={opt.value}
            className="flex items-start gap-3 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)] p-3 cursor-pointer hover:bg-[var(--gov-surface-alt)]/60"
          >
            <Radio.Root
              value={opt.value}
              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[var(--gov-border-strong)] bg-[var(--gov-surface)] data-[checked]:border-[var(--gov-primary)]"
            >
              <Radio.Indicator className="h-2.5 w-2.5 rounded-full bg-[var(--gov-primary)]" />
            </Radio.Root>
            <span className="flex flex-col">
              <span className="text-sm font-semibold text-[var(--gov-text)]">{opt.label}</span>
              {opt.hint && (
                <span className="text-xs text-[var(--gov-muted)] mt-0.5">{opt.hint}</span>
              )}
            </span>
          </label>
        ))}
      </BaseRadioGroup>
    </fieldset>
  );
}
