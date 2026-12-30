/**
 * @registry name="official-banner" type="block" title="Official Government & University Banner" description="Quiet 28px USWDS/SGDS-inspired agency verification strip with expandable example domain & HTTPS disclosure panel." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useGov } from "../provider/GovProvider";
import { GovEmblemIcon, LockSecureIcon, ShieldCheckIcon } from "../icons/GovIcon";
import type { GovScale } from "../lib/types";

export interface OfficialBannerProps {
  agencyLabel?: string;
  domainHint?: string;
  locale?: "vi" | "en";
  onLocaleChange?: (locale: "vi" | "en") => void;
  showAccessibilityControls?: boolean;
  className?: string;
}

export function OfficialBanner({
  agencyLabel,
  domainHint = "coquan-mau.example.vn",
  locale = "vi",
  onLocaleChange,
  showAccessibilityControls = true,
  className,
}: OfficialBannerProps) {
  const { scale, setScale } = useGov();
  const [expanded, setExpanded] = React.useState(false);

  const defaultAgency =
    locale === "vi"
      ? "Cổng Thông tin Minh họa (gov-ui) — Giao diện mẫu cho Đại học & Cơ quan Công lập"
      : "Example Institutional Portal (gov-ui) — Open-source UI Demo for Universities & Public Agencies";

  const scales: Array<{ id: GovScale; label: string; aria: string }> = [
    { id: "sm", label: "A-", aria: "Cỡ chữ nhỏ" },
    { id: "md", label: "A", aria: "Cỡ chữ mặc định" },
    { id: "lg", label: "A+", aria: "Cỡ chữ lớn cho người cao tuổi" },
  ];

  return (
    <div
      className={cn(
        "gov-official-strip w-full border-b border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/70 text-[var(--gov-muted)] text-[0.6875rem]",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 min-h-7 py-1.5 sm:py-1 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-start sm:items-center gap-2 min-w-0">
          <GovEmblemIcon size={13} className="text-[var(--gov-primary)] shrink-0 mt-0.5 sm:mt-0" />
          <div className="min-w-0 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 leading-snug">
            <span className="font-medium text-[var(--gov-text)]/85">{agencyLabel ?? defaultAgency}</span>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((e) => !e)}
              className="font-medium text-[var(--gov-link)] hover:underline underline-offset-2 whitespace-nowrap cursor-pointer"
            >
              {locale === "vi"
                ? expanded
                  ? "Ẩn cách nhận biết ▲"
                  : "Cách nhận biết ▾"
                : expanded
                  ? "Hide how you know ▲"
                  : "Here’s how you know ▾"}
            </button>
          </div>
        </div>

        {(showAccessibilityControls || onLocaleChange) && (
          <div className="flex items-center gap-2">
            {showAccessibilityControls && (
              <div
                role="group"
                aria-label={locale === "vi" ? "Điều chỉnh cỡ chữ" : "Font size"}
                className="inline-flex items-center rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)] overflow-hidden"
              >
                {scales.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={s.aria}
                    aria-pressed={scale === s.id}
                    onClick={() => setScale(s.id)}
                    className={cn(
                      "px-1.5 py-0.5 text-[0.6875rem] font-medium cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]",
                      scale === s.id
                        ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
                        : "text-[var(--gov-muted)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]",
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            {onLocaleChange && (
              <div className="inline-flex items-center rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)] overflow-hidden">
                {(["vi", "en"] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    aria-pressed={locale === lang}
                    onClick={() => onLocaleChange(lang)}
                    className={cn(
                      "px-1.5 py-0.5 text-[0.6875rem] font-medium uppercase cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]",
                      locale === lang
                        ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
                        : "text-[var(--gov-muted)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]",
                    )}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="gov-fold" data-open={expanded ? "true" : "false"} aria-hidden={!expanded}>
        <div>
          <div className="border-t border-[var(--gov-border)] bg-[var(--gov-surface)]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 grid sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-start gap-2.5">
                <ShieldCheckIcon size={16} className="text-[var(--gov-primary)] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[var(--gov-text)]">
                    {locale === "vi"
                      ? `Mẫu xác nhận tên miền (${domainHint})`
                      : `Example domain verification (${domainHint})`}
                  </div>
                  <p className="text-[var(--gov-muted)] mt-0.5 leading-relaxed">
                    {locale === "vi"
                      ? "Khi triển khai thực tế, cơ quan và trường đại học thay bằng tên miền chính thức của đơn vị. Bản xem trước gov-ui chỉ dùng dữ liệu & tên miền ví dụ (*.example.vn), không đại diện cho cơ quan thực tế."
                      : "In production, replace this banner with your institution’s verified domain. This gov-ui preview uses example domains (*.example.vn) and does not represent any real agency or university."}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <LockSecureIcon size={16} className="text-[var(--gov-success)] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[var(--gov-text)]">
                    {locale === "vi"
                      ? "Kết nối mã hóa an toàn HTTPS"
                      : "Encrypted HTTPS connection"}
                  </div>
                  <p className="text-[var(--gov-muted)] mt-0.5 leading-relaxed">
                    {locale === "vi"
                      ? "Biểu tượng ổ khóa (https://) xác nhận dữ liệu công dân, CCCD và chữ ký số được truyền tải an toàn."
                      : "A lock icon and https:// confirm your citizen credentials, dossier attachments, and digital signatures are encrypted."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
