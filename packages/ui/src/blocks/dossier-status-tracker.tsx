/**
 * @registry name="dossier-status-tracker" type="block" title="Dossier Status Tracker" description="Public one-stop dossier code lookup with instant status progress, SLA due date, and handling department." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { Input } from "../components/input";
import { Progress } from "../components/progress";

export interface DossierRecord {
  code: string;
  procedure: string;
  applicant: string;
  department: string;
  submittedAt: string;
  dueDate: string;
  progress: number;
  status: "processing" | "ready" | "supplement";
  statusLabel: string;
}

const SAMPLE_RECORDS: Record<string, DossierRecord> = {
  "H29.26-004821": {
    code: "H29.26-004821",
    procedure: "Cấp bản sao bằng tốt nghiệp đại học từ sổ gốc",
    applicant: "Nguyễn Minh Quang",
    department: "Phòng Đào tạo — Bộ phận Một cửa",
    submittedAt: "27/12/2026 09:14",
    dueDate: "30/12/2026 17:00",
    progress: 75,
    status: "processing",
    statusLabel: "Đang trình ký số Lãnh đạo",
  },
  "H29.26-003910": {
    code: "H29.26-003910",
    procedure: "Xác nhận thông tin cư trú CT07 trực tuyến",
    applicant: "Trần Thị Lan Anh",
    department: "Công an Phường Bách Khoa",
    submittedAt: "25/12/2026 14:20",
    dueDate: "26/12/2026 17:00",
    progress: 100,
    status: "ready",
    statusLabel: "Đã có kết quả ký số",
  },
  "H29.26-004905": {
    code: "H29.26-004905",
    procedure: "Đăng ký đề tài nghiên cứu khoa học cấp Bộ",
    applicant: "TS. Phạm Đức Hùng",
    department: "Phòng Khoa học & Công nghệ",
    submittedAt: "28/12/2026 10:05",
    dueDate: "05/01/2027 17:00",
    progress: 40,
    status: "supplement",
    statusLabel: "Yêu cầu bổ sung thuyết minh",
  },
};

export interface DossierStatusTrackerProps {
  className?: string;
}

export function DossierStatusTracker({ className }: DossierStatusTrackerProps) {
  const [query, setQuery] = React.useState("H29.26-004821");
  const [result, setResult] = React.useState<DossierRecord | null>(
    SAMPLE_RECORDS["H29.26-004821"],
  );
  const [notFound, setNotFound] = React.useState(false);

  const search = (code: string) => {
    const key = code.trim().toUpperCase();
    const found = SAMPLE_RECORDS[key] ?? null;
    setResult(found);
    setNotFound(!found);
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Tra cứu Tiến độ Hồ sơ Một cửa</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            search(query);
          }}
          className="flex flex-col sm:flex-row gap-2"
        >
          <Input
            aria-label="Nhập mã hồ sơ"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nhập mã hồ sơ (VD: H29.26-004821)"
            className="font-mono gov-tabular"
          />
          <Button type="submit" variant="primary" className="shrink-0">
            Tra cứu hồ sơ
          </Button>
        </form>

        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--gov-muted)]">
          <span>Mã mẫu:</span>
          {Object.keys(SAMPLE_RECORDS).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                setQuery(code);
                search(code);
              }}
              className="font-mono px-2 py-0.5 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] text-[var(--gov-text)] hover:border-[var(--gov-primary)] cursor-pointer"
            >
              {code}
            </button>
          ))}
        </div>

        {notFound && (
          <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-danger)] bg-[var(--gov-danger-soft)] p-3 text-sm text-[var(--gov-danger-fg)]">
            Không tìm thấy mã hồ sơ <strong className="font-mono">{query}</strong>. Vui lòng kiểm tra lại giấy biên nhận.
          </div>
        )}

        {result && (
          <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="font-mono text-xs text-[var(--gov-muted)] gov-tabular">
                  {result.code}
                </div>
                <div className="text-sm font-semibold text-[var(--gov-text)] mt-0.5">
                  {result.procedure}
                </div>
              </div>
              <Badge
                variant={
                  result.status === "ready"
                    ? "success"
                    : result.status === "supplement"
                      ? "warning"
                      : "info"
                }
              >
                {result.statusLabel}
              </Badge>
            </div>

            <Progress value={result.progress} label="Tiến độ giải quyết theo SLA" />

            <dl className="grid sm:grid-cols-2 gap-2.5 text-xs pt-1">
              <div>
                <dt className="text-[var(--gov-muted)]">Người nộp hồ sơ</dt>
                <dd className="font-semibold text-[var(--gov-text)]">{result.applicant}</dd>
              </div>
              <div>
                <dt className="text-[var(--gov-muted)]">Đơn vị thụ lý</dt>
                <dd className="font-semibold text-[var(--gov-text)]">{result.department}</dd>
              </div>
              <div>
                <dt className="text-[var(--gov-muted)]">Ngày tiếp nhận</dt>
                <dd className="font-mono gov-tabular">{result.submittedAt}</dd>
              </div>
              <div>
                <dt className="text-[var(--gov-muted)]">Hẹn trả kết quả</dt>
                <dd className="font-mono font-semibold text-[var(--gov-primary-soft-fg)] gov-tabular">
                  {result.dueDate}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
