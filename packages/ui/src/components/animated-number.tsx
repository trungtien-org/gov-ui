/**
 * @registry name="animated-number" type="ui" title="Animated Number" description="Tabular numeric KPI counter respecting reduced-motion preferences for transparency dashboards and academic stats." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useGov } from "../provider/GovProvider";

export interface AnimatedNumberProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  durationMs?: number;
}

export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  locale = "vi-VN",
  durationMs = 500,
  className,
  ...props
}: AnimatedNumberProps) {
  const { reducedMotion } = useGov();
  const [display, setDisplay] = React.useState(value);
  const prevRef = React.useRef(value);

  React.useEffect(() => {
    if (reducedMotion || durationMs <= 0) {
      setDisplay(value);
      prevRef.current = value;
      return;
    }
    const startVal = prevRef.current;
    const diff = value - startVal;
    if (diff === 0) return;

    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(startVal + diff * eased);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        prevRef.current = value;
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, durationMs, reducedMotion]);

  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(display);

  return (
    <span className={cn("gov-tabular font-semibold", className)} {...props}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
