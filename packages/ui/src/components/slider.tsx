/**
 * @registry name="slider" type="ui" title="Slider" description="Accessible numeric range slider built on @base-ui/react for tuition estimators, credit filters, and contrast audits." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { cn } from "../lib/cn";

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  unit?: string;
  onValueChange?: (value: number) => void;
  className?: string;
}

export function Slider({
  value,
  defaultValue = 15,
  min = 0,
  max = 30,
  step = 1,
  label,
  unit = "",
  onValueChange,
  className,
}: SliderProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value ?? internal;

  return (
    <div className={cn("w-full space-y-2", className)}>
      {label && (
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-[var(--gov-text)]">{label}</span>
          <span className="font-mono text-[var(--gov-primary-soft-fg)] gov-tabular">
            {current}
            {unit}
          </span>
        </div>
      )}
      <BaseSlider.Root
        value={current}
        min={min}
        max={max}
        step={step}
        onValueChange={(val) => {
          const num = Array.isArray(val) ? val[0] : val;
          setInternal(num);
          onValueChange?.(num);
        }}
        className="relative flex w-full items-center py-2"
      >
        <BaseSlider.Control className="relative flex w-full items-center cursor-pointer">
          <BaseSlider.Track className="h-2 w-full rounded-full bg-[var(--gov-surface-alt)] border border-[var(--gov-border)]">
            <BaseSlider.Indicator className="h-full rounded-full bg-[var(--gov-primary)]" />
            <BaseSlider.Thumb className="block h-5 w-5 rounded-full border-2 border-[var(--gov-primary)] bg-[var(--gov-surface)] shadow cursor-grab" />
          </BaseSlider.Track>
        </BaseSlider.Control>
      </BaseSlider.Root>
    </div>
  );
}
