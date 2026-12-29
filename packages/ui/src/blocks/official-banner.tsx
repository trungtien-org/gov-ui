/**
 * @registry name="official-banner" type="block" title="Official Government & University Banner" description="USWDS/SGDS-inspired official agency masthead banner with .gov.vn/.edu.vn HTTPS verification panel, A-/A/A+ citizen font scale controls, and VI/EN toggle." dependencies=""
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
  domainHint = ".gov.vn / .edu.vn",
  locale = "vi",
  onLocaleChange,
  showAccessibilityControls = true,
  className,
}: OfficialBannerProps) {
  const { scale, setScale } = useGov();
  const [expanded, setExpanded] = React.useState(false);

  const defaultAgency =
    locale === "vi"
      ? "Trang thông tin chính thức của Cơ quan Nhà nước & Đại học Công lập Việt Nam"
      : "An official portal for Vietnamese Public Institutions & Universities";

  const scales: Array<{ id: GovScale; label: string; aria: string }> = [
    { id: "sm", label: "A-", aria: "Cỡ chữ nhỏ" },
    { id: "md", label: "A", aria: "Cỡ chữ mặc định" },
    { id: "lg", label: "A+", aria: "Cỡ chữ lớn cho người cao tuổi" },
  ];

  return (
    <div
      className={cn(
        "w-full border-b border-[var(--gov-border)] bg-[var(--gov-surface-alt)] text-[var(--gov-text)] text-xs",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <GovEmblemIcon size={15} className="text-[var(--gov-primary)] shrink-0" />
          <span className="font-medium">{agencyLabel ?? defaultAgency}</span>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((e) => !e)}
            className="font-semibold text-[var(--gov-link)] underline underline-offset-2 cursor-pointer"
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

        <div className="flex items-center gap-2.5">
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
                    "px-2 py-0.5 font-bold cursor-pointer transition-colors",
                    scale === s.id
                      ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
                      : "text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]",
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
                    "px-2 py-0.5 font-bold uppercase cursor-pointer",
                    locale === lang
                      ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
                      : "text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]",
                  )}
                >
                  {lang}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {expanded && (
        <div className="border-t border-[var(--gov-border)] bg-[var(--gov-surface)]">
          <div className="mx-auto max-w-7xl px-4 py-3 grid sm:grid-cols-2 gap-4 text-xs">
            <div className="flex items-start gap-2.5">
              <ShieldCheckIcon size={18} className="text-[var(--gov-primary)] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-[var(--gov-text)]">
                  {locale === "vi"
                    ? `Tên miền chính thức kết thúc bằng ${domainHint}`
                    : `Official domains end in ${domainHint}`}
                </div>
                <p className="text-[var(--gov-muted)] mt-0.5 leading-relaxed">
                  {locale === "vi"
                    ? "Các cơ quan nhà nước và trường đại học công lập tại Việt Nam chỉ sử dụng tên miền xác thực .gov.vn hoặc .edu.vn."
                    : "Public agencies and accredited public universities operate exclusively on verified .gov.vn and .edu.vn domains."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <LockSecureIcon size={18} className="text-[var(--gov-success)] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-[var(--gov-text)]">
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
      )}
    </div>
  );
}
