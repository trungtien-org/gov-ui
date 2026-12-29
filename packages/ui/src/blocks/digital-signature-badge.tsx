/**
 * @registry name="digital-signature-badge" type="block" title="Digital Signature Badge (CA)" description="Official red-bordered CA digital signature verification stamp showing authority (Ban Cơ yếu / VNPT-CA), signer, timestamp, and validity status." dependencies=""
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
  signer = "GS.TS. Nguyễn Hoàng Long",
  organization = "ĐẠI HỌC QUỐC GIA HÀ NỘI",
  caProvider = "Ban Cơ yếu Chính phủ (VGCA)",
  signedAt = "29/12/2026 09:42:15 +07:00",
  certificateId = "5401-CA-2026-8891A",
  valid = true,
  compact = false,
  className,
}: DigitalSignatureBadgeProps) {
  return (
    <div
      role="status"
      aria-label={`Chữ ký số ${valid ? "hợp lệ" : "không hợp lệ"} bởi ${organization}`}
      className={cn(
        "border-2 border-[#B91C1C] bg-[#FEF2F2]/90 text-[#991B1B] rounded-[2px] text-left font-sans",
        compact ? "p-2.5 text-[11px]" : "p-3.5 text-xs",
        className,
      )}
    >
      <div className="flex items-start gap-2.5">
        <OfficialSealIcon size={compact ? 22 : 28} className="text-[#B91C1C] shrink-0 mt-0.5" />
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-tight text-[#B91C1C]">
            <ShieldCheckIcon size={14} className="shrink-0" />
            <span>{valid ? "Ký số hợp lệ (Chữ ký số CA)" : "Chữ ký số cần xác minh"}</span>
          </div>
          <div className="font-bold text-[#7F1D1D] truncate">Ký bởi: {organization}</div>
          <div>Người ký: {signer}</div>
          <div className="font-mono gov-tabular text-[11px]">Ngày ký: {signedAt}</div>
          {!compact && (
            <div className="text-[11px] text-[#7F1D1D]/90 pt-0.5 border-t border-[#B91C1C]/20 mt-1">
              Tổ chức chứng thực: <strong>{caProvider}</strong> · Serial:{" "}
              <span className="font-mono">{certificateId}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
