/**
 * @registry name="template-university-portal" type="block" title="University Student & Academic Portal Template" description="Complete Vietnamese University Student Portal integrating Academic Timetable, Live 4.0/10.0 GPA Transcript, Credit Tuition Schedule, and AI Academic Advisor." dependencies=""
 */
import { cn } from "../lib/cn";
import { Avatar } from "../components/avatar";
import { Badge } from "../components/badge";
import { Tabs } from "../components/tabs";
import { AcademicScheduleGrid } from "./academic-schedule-grid";
import { AiAgentCard } from "./ai-agent-card";
import { DepartmentDirectory } from "./department-directory";
import { FeeScheduleTable } from "./fee-schedule-table";
import { OfficialBanner } from "./official-banner";
import { StudentTranscriptTable } from "./student-transcript-table";

export interface UniversityPortalTemplateProps {
  className?: string;
}

export function UniversityPortalTemplate({ className }: UniversityPortalTemplateProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--gov-radius)] border border-[var(--gov-border-strong)] bg-[var(--gov-bg)] overflow-hidden space-y-5 pb-5",
        className,
      )}
    >
      <OfficialBanner
        agencyLabel="Cổng Thông tin Sinh viên & Đào tạo Tín chỉ — Trường ĐH Minh họa (daihoc-mau.example.vn)"
        domainHint="daihoc-mau.example.vn"
      />
      <div className="px-4 sm:px-6 space-y-5">
        <div className="gov-card p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar name="Lê Hoàng Minh Anh" size="lg" />
            <div>
              <div className="text-base font-semibold text-[var(--gov-text)]">Lê Hoàng Minh Anh</div>
              <div className="text-xs text-[var(--gov-muted)] gov-tabular">
                Mã SV: <strong className="font-mono">23020418</strong> · Khoa Công nghệ Thông tin · K68-CACLC
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="success">GPA: 3.63 / 4.00 (Xuất sắc)</Badge>
            <Badge variant="info">Học kỳ I · 2026–2027</Badge>
          </div>
        </div>

        <Tabs
          items={[
            { value: "schedule", label: "Thời khóa biểu & Lịch thi", content: <AcademicScheduleGrid /> },
            { value: "transcript", label: "Bảng điểm & Tính GPA", content: <StudentTranscriptTable /> },
            { value: "tuition", label: "Học phí tín chỉ", content: <FeeScheduleTable /> },
            { value: "advisor", label: "Cố vấn AI & Danh bạ", content: <div className="space-y-4"><AiAgentCard /><DepartmentDirectory /></div> },
          ]}
        />
      </div>
    </div>
  );
}
