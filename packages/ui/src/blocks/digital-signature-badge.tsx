/**
 * @registry name="digital-signature-badge" type="block" title="Digital Signature Badge (CA)" description="Official CA digital signature verification stamp showing authority (Demo-CA), signer, timestamp, and validity status using semantic tokens." dependencies=""
 */
import { cn } from "../lib/cn";
import { OfficialSealIcon, ShieldCheckIcon } from "../icons/GovIcon";

export interface DigitalSignatureBadgeProps {
  signer?: string;
  organization?: string;
  caProvider?: string;
  signedAt?: string;
  certificateId?: string;
  valid?: boolean;
  compact?: boolean;
  className?: string;
}

export function DigitalSignatureBadge({
  signer = "GS.TS. Nguyễn Văn Mẫu",
  organization = "TRƯỜNG ĐẠI HỌC MINH HỌA (MHU)",
  caProvider = "Tổ chức Chứng thực Số Mẫu (Demo-CA)",
  signedAt = "29/12/2026 09:42:15 +07:00",
  certificateId = "DEMO-CA-2026-0001",
  valid = true,
  compact = false,
  className,
}: DigitalSignatureBadgeProps) {
  return (
    <div
      role="status"
      aria-label={`Chữ ký số ${valid ? "hợp lệ" : "không hợp lệ"} bởi ${organization}`}
      className={cn(
        "border border-[var(--gov-danger)]/60 bg-[var(--gov-danger-soft)] text-[var(--gov-danger-fg)] rounded-[var(--gov-radius-sm)] text-left font-sans",
        compact ? "p-2.5 text-[0.6875rem]" : "p-3.5 text-xs",
        className,
      )}
    >
      <div className="flex items-start gap-2.5">
        <OfficialSealIcon size={compact ? 20 : 24} className="text-[var(--gov-danger)] shrink-0 mt-0.5" />
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-1.5 font-semibold uppercase tracking-tight text-[var(--gov-danger)]">
            <ShieldCheckIcon size={13} className="shrink-0" />
            <span>{valid ? "Ký số hợp lệ (Chữ ký số CA)" : "Chữ ký số cần xác minh"}</span>
          </div>
          <div className="font-semibold text-[var(--gov-danger-fg)] truncate">Ký bởi: {organization}</div>
          <div>Người ký: {signer}</div>
          <div className="font-mono gov-tabular text-[0.6875rem]">Ngày ký: {signedAt}</div>
          {!compact && (
            <div className="text-[0.6875rem] text-[var(--gov-danger-fg)] pt-1 border-t border-[var(--gov-danger)]/20 mt-1">
              Tổ chức chứng thực: <span className="font-semibold">{caProvider}</span> · Serial:{" "}
              <span className="font-mono">{certificateId}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
