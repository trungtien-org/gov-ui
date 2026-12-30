/**
 * @registry name="hold-button" type="ui" title="Hold Button" description="Press-and-hold confirmation button for high-impact government actions such as revoking a certificate or issuing a decree." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface HoldButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  durationMs?: number;
  onConfirm: () => void;
  confirmLabel?: string;
}

export function HoldButton({
  durationMs = 1200,
  onConfirm,
  confirmLabel = "Đã xác nhận",
  className,
  children,
  ...props
}: HoldButtonProps) {
  const [progress, setProgress] = React.useState(0);
  const [confirmed, setConfirmed] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);
  const startRef = React.useRef<number>(0);

  const stop = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setProgress(0);
  }, []);

  const start = React.useCallback(() => {
    setConfirmed(false);
    startRef.current = Date.now();
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);
      if (pct >= 100) {
        stop();
        setConfirmed(true);
        onConfirm();
      }
    }, 30);
  }, [durationMs, onConfirm, stop]);

  React.useEffect(() => stop, [stop]);

  return (
    <button
      type="button"
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) start();
      }}
      onKeyUp={stop}
      className={cn(
        "relative overflow-hidden inline-flex items-center justify-center h-8 px-3 text-[0.8125rem] font-medium cursor-pointer select-none border-[length:var(--gov-border-width)] border-[var(--gov-danger)] text-[var(--gov-danger)] bg-[var(--gov-surface)] rounded-[var(--gov-radius-control)] active:scale-[0.97] transition-transform duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 bg-[var(--gov-danger)]/20 transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
      <span className="relative z-10">{confirmed ? `✓ ${confirmLabel}` : children}</span>
    </button>
  );
}
