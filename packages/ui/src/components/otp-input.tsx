/**
 * @registry name="otp-input" type="ui" title="OTP Input" description="6-digit SMS/VNeID one-time password input with paste support and auto-advance keyboard navigation." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface OtpInputProps {
  length?: number;
  value?: string;
  onChange?: (code: string) => void;
  className?: string;
}

export function OtpInput({ length = 6, value, onChange, className }: OtpInputProps) {
  const [internal, setInternal] = React.useState(value ?? "");
  const refs = React.useRef<Array<HTMLInputElement | null>>([]);
  const code = value ?? internal;
  const digits = Array.from({ length }, (_, i) => code[i] ?? "");

  const update = (next: string) => {
    const clean = next.replace(/\D/g, "").slice(0, length);
    setInternal(clean);
    onChange?.(clean);
  };

  return (
    <div
      role="group"
      aria-label="Mã xác thực OTP"
      className={cn("inline-flex items-center gap-2", className)}
    >
      {digits.map((digit, idx) => (
        <input
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          aria-label={`Chữ số OTP thứ ${idx + 1}`}
          value={digit}
          onPaste={(e) => {
            e.preventDefault();
            const pasted = e.clipboardData.getData("text");
            update(pasted);
          }}
          onChange={(e) => {
            const ch = e.target.value.replace(/\D/g, "").slice(-1);
            const arr = [...digits];
            arr[idx] = ch;
            update(arr.join(""));
            if (ch && idx < length - 1) refs.current[idx + 1]?.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !digit && idx > 0) {
              refs.current[idx - 1]?.focus();
            }
          }}
          className="gov-input-surface h-11 w-10 text-center font-mono text-base font-semibold gov-tabular"
        />
      ))}
    </div>
  );
}
