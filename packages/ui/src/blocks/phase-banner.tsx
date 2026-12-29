/**
 * @registry name="phase-banner" type="block" title="Phase Banner (GOV.UK)" description="Compact public-service lifecycle strip (Alpha / Beta / Pilot / Live) placed below agency headers with accessible tag, concise guidance, and feedback link." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";

export type ServicePhase = "alpha" | "beta" | "pilot" | "live";

const PHASE_LABELS: Record<ServicePhase, { labelVi: string; labelEn: string; variant: "info" | "primary" | "warning" | "success" }> = {
  alpha: { labelVi: "Alpha", labelEn: "Alpha", variant: "info" },
  beta: { labelVi: "Beta", labelEn: "Beta", variant: "primary" },
  pilot: { labelVi: "Thí điểm", labelEn: "Pilot", variant: "warning" },
  live: { labelVi: "Chính thức", labelEn: "Live", variant: "success" },
};

export interface PhaseBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  phase?: ServicePhase;
  locale?: "vi" | "en";
  message?: string;
  feedbackLabel?: string;
  feedbackHref?: string;
  onFeedbackClick?: () => void;
}

export function PhaseBanner({
  phase = "beta",
  locale = "vi",
  message,
  feedbackLabel,
  feedbackHref = "#feedback",
  onFeedbackClick,
  className,
  ...props
}: PhaseBannerProps) {
  const [feedbackSent, setFeedbackSent] = React.useState(false);
  const meta = PHASE_LABELS[phase];
  const tagText = locale === "vi" ? meta.labelVi : meta.labelEn;

  const resolvedMessage =
    message ??
    (locale === "vi"
      ? "Đây là dịch vụ công trực tuyến mới đang vận hành thử nghiệm — ý kiến của bạn giúp hệ thống hoàn thiện hơn."
      : "This is a new public service in active rollout — your feedback helps improve accessibility and clarity.");

  const resolvedFeedbackLabel =
    feedbackLabel ?? (locale === "vi" ? "Gửi góp ý" : "Give feedback");

  const handleFeedback = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onFeedbackClick) {
      e.preventDefault();
      onFeedbackClick();
      setFeedbackSent(true);
    } else if (feedbackHref === "#feedback") {
      e.preventDefault();
      setFeedbackSent(true);
    }
  };

  return (
    <div
      role="region"
      aria-label={locale === "vi" ? "Trạng thái triển khai dịch vụ" : "Service phase banner"}
      className={cn(
        "gov-phase-banner w-full border-b border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/55 px-4 py-2.5 text-[12px] text-[var(--gov-text)]",
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <Badge
          variant={meta.variant}
          size="sm"
          className="uppercase tracking-wider font-semibold shrink-0"
        >
          {tagText}
        </Badge>
        <p className="text-[var(--gov-text)] leading-relaxed flex-1 min-w-0">
          <span>{resolvedMessage}</span>{" "}
          {feedbackSent ? (
            <span className="font-medium text-[var(--gov-success-fg)]">
              {locale === "vi" ? "✓ Đã ghi nhận phản hồi mẫu." : "✓ Sample feedback recorded."}
            </span>
          ) : (
            <a
              href={feedbackHref}
              onClick={handleFeedback}
              className="font-medium text-[var(--gov-link)] underline underline-offset-4 hover:opacity-80 whitespace-nowrap"
            >
              {resolvedFeedbackLabel}
            </a>
          )}
        </p>
      </div>
    </div>
  );
}
