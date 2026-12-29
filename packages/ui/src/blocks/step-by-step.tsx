/**
 * @registry name="step-by-step" type="block" title="Step-by-Step Procedure Guide (GOV.UK / USWDS)" description="Numbered vertical public-service and academic procedure navigation with aria-current step indicators, SLA hints, and expandable requirements." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

export type ProcedureStepStatus = "done" | "current" | "upcoming";

export interface ProcedureStepItem {
  id: string;
  title: string;
  summary: string;
  duration?: string;
  status: ProcedureStepStatus;
  checklist?: string[];
}

const DEFAULT_STEPS: ProcedureStepItem[] = [
  {
    id: "prepare",
    title: "Chuẩn bị hồ sơ và xác thực định danh mẫu",
    summary: "Kiểm tra điều kiện thủ tục, chuẩn bị bản sao PDF/XML và đăng nhập bằng tài khoản SSO mẫu.",
    duration: "5 phút",
    status: "done",
    checklist: [
      "Tờ khai đề nghị cấp bản sao văn bằng (mẫu điện tử)",
      "Số định danh cá nhân 12 số (ví dụ: 000000000001)",
    ],
  },
  {
    id: "declare",
    title: "Kê khai thông tin trực tuyến & đính kèm tài liệu",
    summary: "Điền đầy đủ trường bắt buộc, đính kèm tệp và rà soát thông báo lỗi từ ErrorSummary nếu có.",
    duration: "10 phút",
    status: "current",
    checklist: [
      "Kiểm tra họ tên, mã sinh viên / CCCD và số điện thoại nhận SMS",
      "Tải lên tệp PDF/XML rõ nét (tối đa 10 MB/tệp)",
    ],
  },
  {
    id: "verify",
    title: "Đối soát Check Answers & nộp hồ sơ một cửa",
    summary: "Xem lại toàn bộ thông tin đã kê khai, nhấn Thay đổi nếu cần chỉnh sửa rồi xác nhận nộp.",
    duration: "2 phút",
    status: "upcoming",
    checklist: [
      "Xác nhận hình thức nhận kết quả (Bản điện tử ký số Demo-CA hoặc trực tiếp)",
      "Lưu mã biên nhận H29.26-XXXXXX để tra cứu tiến độ SLA",
    ],
  },
  {
    id: "receive",
    title: "Nhận kết quả ký số & kiểm tra hiệu lực CA",
    summary: "Tải bản kết quả có chữ ký số mẫu từ Cổng Dịch vụ công Minh họa trong vòng 02 ngày làm việc.",
    duration: "02 ngày làm việc",
    status: "upcoming",
  },
];

export interface StepByStepProps {
  title?: string;
  subtitle?: string;
  steps?: ProcedureStepItem[];
  onSelectStep?: (stepId: string) => void;
  className?: string;
}

export function StepByStep({
  title = "Quy trình thực hiện thủ tục theo từng bước",
  subtitle = "Hướng dẫn chuẩn GOV.UK Step-by-Step · Dữ liệu minh họa mã nguồn mở",
  steps = DEFAULT_STEPS,
  onSelectStep,
  className,
}: StepByStepProps) {
  const [openIds, setOpenIds] = React.useState<string[]>(() => {
    const current = steps.find((s) => s.status === "current");
    return current ? [current.id] : steps[0] ? [steps[0].id] : [];
  });

  const allOpen = openIds.length === steps.length;

  const toggleOne = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    onSelectStep?.(id);
  };

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : steps.map((s) => s.id));
  };

  const currentIdx = steps.findIndex((s) => s.status === "current");

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5 min-w-0">
            <CardTitle>{title}</CardTitle>
            <p className="text-[12px] text-[var(--gov-muted)]">{subtitle}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {currentIdx >= 0 && (
              <Badge variant="primary" size="sm" className="gov-tabular">
                Bước {currentIdx + 1} / {steps.length}
              </Badge>
            )}
            <button
              type="button"
              onClick={toggleAll}
              className="h-7 px-2.5 text-[12px] font-medium rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-link)] hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
            >
              {allOpen ? "Thu gọn tất cả" : "Mở tất cả bước"}
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <ol className="divide-y divide-[var(--gov-border)]">
          {steps.map((step, index) => {
            const expanded = openIds.includes(step.id);
            const isDone = step.status === "done";
            const isCurrent = step.status === "current";
            const panelId = `gov-step-panel-${step.id}`;

            return (
              <li
                key={step.id}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "px-5 py-4 transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]",
                  isCurrent && "bg-[var(--gov-surface-alt)]/40",
                )}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-7 w-7 rounded-full border text-[12px] font-mono font-semibold gov-tabular inline-flex items-center justify-center shrink-0 mt-0.5",
                      isDone
                        ? "bg-[var(--gov-success-soft)] border-[var(--gov-success)]/50 text-[var(--gov-success-fg)]"
                        : isCurrent
                          ? "bg-[var(--gov-primary)] border-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
                          : "bg-[var(--gov-surface)] border-[var(--gov-border-strong)] text-[var(--gov-muted)]",
                    )}
                  >
                    {isDone ? "✓" : index + 1}
                  </span>

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        onClick={() => toggleOne(step.id)}
                        className="text-left text-[14px] font-semibold text-[var(--gov-text)] hover:text-[var(--gov-link)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
                      >
                        <span>
                          Bước {index + 1}: {step.title}
                        </span>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        {step.duration && (
                          <span className="text-[11px] font-medium text-[var(--gov-muted)] gov-tabular">
                            {step.duration}
                          </span>
                        )}
                        <Badge
                          size="sm"
                          variant={isDone ? "success" : isCurrent ? "primary" : "default"}
                        >
                          {isDone ? "Hoàn tất" : isCurrent ? "Đang thực hiện" : "Tiếp theo"}
                        </Badge>
                      </div>
                    </div>

                    {expanded && (
                      <div id={panelId} className="space-y-2 pt-0.5 text-[13px] text-[var(--gov-muted)]">
                        <p className="leading-relaxed">{step.summary}</p>
                        {step.checklist && step.checklist.length > 0 && (
                          <ul className="list-disc pl-5 space-y-1 text-[12px] text-[var(--gov-text)]">
                            {step.checklist.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}
