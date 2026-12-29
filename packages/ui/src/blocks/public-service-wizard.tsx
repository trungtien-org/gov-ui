/**
 * @registry name="public-service-wizard" type="block" title="Public Service Wizard" description="4-step online administrative dossier submission flow (Select Procedure, Declaration, Attachments, Confirmation) with GOV.UK ErrorSummary and receipt code generation." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { ErrorSummary, type ErrorSummaryItem } from "../components/error-summary";
import { FileDropzone, type UploadedFileItem } from "../components/file-dropzone";
import { FormField } from "../components/form-field";
import { Input } from "../components/input";
import { RadioGroup } from "../components/radio-group";

const PROCEDURES = [
  {
    value: "cap-ban-sao-van-bang",
    label: "Cấp bản sao văn bằng, chứng chỉ từ sổ gốc (Mức độ 4)",
    hint: "Thời hạn giải quyết: 02 ngày làm việc · Lệ phí: 20.000đ/bản",
  },
  {
    value: "xac-nhan-cu-tru",
    label: "Xác nhận thông tin về cư trú CT07 trực tuyến",
    hint: "Thời hạn giải quyết: 01 ngày làm việc · Miễn lệ phí",
  },
  {
    value: "cap-giay-xac-nhan-sinh-vien",
    label: "Cấp giấy xác nhận sinh viên vay vốn / hoãn nghĩa vụ",
    hint: "Thời hạn giải quyết: 04 giờ làm việc · Miễn lệ phí",
  },
];

const STEPS = [
  "1. Chọn thủ tục",
  "2. Kê khai thông tin",
  "3. Đính kèm hồ sơ",
  "4. Xác nhận & Nộp",
];

export interface PublicServiceWizardProps {
  className?: string;
}

export function PublicServiceWizard({ className }: PublicServiceWizardProps) {
  const [step, setStep] = React.useState(0);
  const [procedure, setProcedure] = React.useState(PROCEDURES[0].value);
  const [fullName, setFullName] = React.useState("Nguyễn Minh Quang");
  const [cccd, setCccd] = React.useState("000000000001");
  const [phone, setPhone] = React.useState("0900 000 000");
  const [files, setFiles] = React.useState<UploadedFileItem[]>([
    { name: "To-khai-de-nghi-cap-ban-sao.pdf", sizeLabel: "342 KB" },
  ]);
  const [errors, setErrors] = React.useState<ErrorSummaryItem[]>([]);
  const [submittedCode, setSubmittedCode] = React.useState<string | null>(null);

  const selectedProc = PROCEDURES.find((p) => p.value === procedure) ?? PROCEDURES[0];

  const validateDeclaration = () => {
    const nextErrors: ErrorSummaryItem[] = [];
    if (!fullName.trim()) {
      nextErrors.push({ id: "wizard-fullname", message: "Vui lòng nhập họ và tên công dân" });
    }
    if (!/^\d{12}$/.test(cccd.trim())) {
      nextErrors.push({ id: "wizard-cccd", message: "Số CCCD/Định danh phải gồm đúng 12 chữ số" });
    }
    if (!/^0\d{9}$/.test(phone.replace(/\s+/g, ""))) {
      nextErrors.push({ id: "wizard-phone", message: "Số điện thoại liên hệ phải gồm 10 chữ số bắt đầu bằng 0" });
    }
    setErrors(nextErrors);
    return nextErrors.length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !validateDeclaration()) return;
    setErrors([]);
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setSubmittedCode(`H29.26-${String(4821 + Math.floor(Math.random() * 50)).padStart(6, "0")}`);
    }
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>Nộp hồ sơ Dịch vụ công Trực tuyến</CardTitle>
          <Badge variant="primary" size="sm">
            Bước {step + 1} / {STEPS.length}
          </Badge>
        </div>
        <ol className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {STEPS.map((label, idx) => (
            <li
              key={label}
              className={cn(
                "px-2.5 py-1.5 rounded-[var(--gov-radius-sm)] border font-semibold",
                idx === step
                  ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
                  : idx < step
                    ? "bg-[var(--gov-success-soft)] text-[var(--gov-success-fg)] border-[var(--gov-success)]/40"
                    : "bg-[var(--gov-surface)] text-[var(--gov-muted)] border-[var(--gov-border)]",
              )}
            >
              {idx < step ? "✓ " : ""}
              {label}
            </li>
          ))}
        </ol>
      </CardHeader>

      <CardContent className="space-y-4">
        {submittedCode ? (
          <div className="rounded-[var(--gov-radius-control)] border border-[var(--gov-success)]/40 bg-[var(--gov-success-soft)] p-5 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--gov-success-fg)]">
              Tiếp nhận hồ sơ thành công
            </div>
            <div className="text-2xl font-mono font-semibold text-[var(--gov-success-fg)] gov-tabular">
              Mã hồ sơ: {submittedCode}
            </div>
            <p className="text-sm text-[var(--gov-success-fg)]">
              Hồ sơ <strong>{selectedProc.label}</strong> của công dân <strong>{fullName}</strong> đã
              được chuyển tới Bộ phận Một cửa điện tử. Thông báo SMS sẽ gửi về số {phone}.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSubmittedCode(null);
                setStep(0);
              }}
            >
              Nộp hồ sơ mới
            </Button>
          </div>
        ) : (
          <>
            <ErrorSummary errors={errors} focusOnError />

            {step === 0 && (
              <RadioGroup
                legend="Chọn thủ tục hành chính cần thực hiện"
                options={PROCEDURES}
                value={procedure}
                onValueChange={setProcedure}
              />
            )}

            {step === 1 && (
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  htmlFor="wizard-fullname"
                  label="Họ và tên công dân / sinh viên"
                  required
                  error={errors.find((e) => e.id === "wizard-fullname")?.message}
                >
                  <Input
                    id="wizard-fullname"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    invalid={errors.some((e) => e.id === "wizard-fullname")}
                  />
                </FormField>
                <FormField
                  htmlFor="wizard-cccd"
                  label="Số CCCD / Định danh cá nhân (12 số)"
                  required
                  error={errors.find((e) => e.id === "wizard-cccd")?.message}
                >
                  <Input
                    id="wizard-cccd"
                    value={cccd}
                    onChange={(e) => setCccd(e.target.value)}
                    className="font-mono gov-tabular"
                    invalid={errors.some((e) => e.id === "wizard-cccd")}
                  />
                </FormField>
                <FormField
                  htmlFor="wizard-phone"
                  label="Số điện thoại nhận SMS kết quả"
                  required
                  error={errors.find((e) => e.id === "wizard-phone")?.message}
                >
                  <Input
                    id="wizard-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="font-mono gov-tabular"
                    invalid={errors.some((e) => e.id === "wizard-phone")}
                  />
                </FormField>
                <FormField label="Thủ tục đã chọn">
                  <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] px-3 py-2 text-xs font-medium text-[var(--gov-text)]">
                    {selectedProc.label}
                  </div>
                </FormField>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <p className="text-sm text-[var(--gov-muted)]">
                  Đính kèm thành phần hồ sơ số hóa (PDF/XML có chữ ký số hoặc bản scan rõ nét):
                </p>
                <FileDropzone initialFiles={files} onFilesChange={setFiles} />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3 text-sm">
                <div className="font-semibold text-[var(--gov-text)]">
                  Kiểm tra lại thông tin trước khi nộp (Check Answers)
                </div>
                <dl className="divide-y divide-[var(--gov-border)] border border-[var(--gov-border)] rounded-[var(--gov-radius-sm)]">
                  <div className="grid sm:grid-cols-3 gap-2 px-3.5 py-2.5">
                    <dt className="font-semibold text-[var(--gov-muted)]">Thủ tục</dt>
                    <dd className="sm:col-span-2 font-semibold">{selectedProc.label}</dd>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-2 px-3.5 py-2.5">
                    <dt className="font-semibold text-[var(--gov-muted)]">Người nộp</dt>
                    <dd className="sm:col-span-2">
                      {fullName} — CCCD: <span className="font-mono">{cccd}</span>
                    </dd>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-2 px-3.5 py-2.5">
                    <dt className="font-semibold text-[var(--gov-muted)]">Liên hệ</dt>
                    <dd className="sm:col-span-2 font-mono">{phone}</dd>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-2 px-3.5 py-2.5">
                    <dt className="font-semibold text-[var(--gov-muted)]">Tài liệu đính kèm</dt>
                    <dd className="sm:col-span-2">{files.length} tệp đã tải lên</dd>
                  </div>
                </dl>
              </div>
            )}

            <div className="pt-2 flex items-center justify-between gap-3 border-t border-[var(--gov-border)]">
              <Button
                variant="outline"
                disabled={step === 0}
                onClick={() => {
                  setErrors([]);
                  setStep((s) => Math.max(0, s - 1));
                }}
              >
                ← Quay lại
              </Button>
              <Button variant="primary" onClick={handleNext}>
                {step === STEPS.length - 1 ? "Nộp hồ sơ chính thức" : "Tiếp tục →"}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
