/**
 * @registry name="countdown" type="ui" title="Countdown" description="Tabular SLA and admission deadline countdown timer for dossier processing and exam windows." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface CountdownProps {
  seconds: number;
  label?: string;
  running?: boolean;
  className?: string;
}

export function Countdown({
  seconds,
  label = "Thời hạn còn lại",
  running = true,
  className,
}: CountdownProps) {
  const [remaining, setRemaining] = React.useState(Math.max(0, seconds));

  React.useEffect(() => {
    setRemaining(Math.max(0, seconds));
  }, [seconds]);

  React.useEffect(() => {
    if (!running || remaining <= 0) return;
    const id = window.setInterval(() => {
      setRemaining((r) => (r > 0 ? r - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, remaining]);

  const hrs = Math.floor(remaining / 3600);
  const mins = Math.floor((remaining % 3600) / 60);
  const secs = remaining % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className={cn(
        "inline-flex flex-col gap-1.5 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)] px-4 py-3 gov-tabular",
        className,
      )}
    >
      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--gov-muted)]">
        {label}
      </span>
      <div className="flex items-center gap-1.5 font-mono text-xl font-semibold text-[var(--gov-primary-soft-fg)]">
        <span>{pad(hrs)}</span>
        <span className="opacity-50">:</span>
        <span>{pad(mins)}</span>
        <span className="opacity-50">:</span>
        <span>{pad(secs)}</span>
      </div>
    </div>
  );
}
