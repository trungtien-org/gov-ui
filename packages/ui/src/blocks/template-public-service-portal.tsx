/**
 * @registry name="template-public-service-portal" type="block" title="Public Service Portal Template" description="Complete interactive e-Government Public Service Portal combining Official Banner, Transparency Metrics, Online 4-Step Wizard, Dossier Tracker, Citizen Feedback, and Agency Identifier." dependencies=""
 */
import { cn } from "../lib/cn";
import { Tabs } from "../components/tabs";
import { CitizenFeedbackCard } from "./citizen-feedback-card";
import { DossierStatusTracker } from "./dossier-status-tracker";
import { GovIdentifier } from "./gov-identifier";
import { GovMetricGrid } from "./gov-metric-grid";
import { OfficialBanner } from "./official-banner";
import { OfficialNoticeBoard } from "./official-notice-board";
import { PublicServiceWizard } from "./public-service-wizard";

export interface PublicServicePortalTemplateProps {
  className?: string;
}

export function PublicServicePortalTemplate({ className }: PublicServicePortalTemplateProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--gov-radius)] border border-[var(--gov-border-strong)] bg-[var(--gov-bg)] overflow-hidden space-y-5 pb-5",
        className,
      )}
    >
      <OfficialBanner agencyLabel="Cổng Dịch vụ công Minh họa — Bộ phận Một cửa Điện tử (Demo)" />
      <div className="px-4 sm:px-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--gov-border)] pb-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--gov-primary-soft-fg)]">
              Cổng Dịch vụ công · Mức độ 4 Toàn trình
            </div>
            <h2 className="text-xl font-semibold text-[var(--gov-text)] mt-0.5">
              Giải quyết Thủ tục Hành chính Công khai & Minh bạch
            </h2>
          </div>
        </div>

        <GovMetricGrid />

        <Tabs
          items={[
            { value: "submit", label: "Nộp hồ sơ trực tuyến", content: <PublicServiceWizard /> },
            { value: "track", label: "Tra cứu mã hồ sơ", content: <DossierStatusTracker /> },
            { value: "notices", label: "Thông báo & Văn bản", content: <OfficialNoticeBoard /> },
            { value: "feedback", label: "Phản ánh kiến nghị", content: <CitizenFeedbackCard /> },
          ]}
        />

        <GovIdentifier />
      </div>
    </div>
  );
}
