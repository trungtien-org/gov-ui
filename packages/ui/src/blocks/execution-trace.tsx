/**
 * @registry name="execution-trace" type="block" title="AI & Rule Verification Trace" description="Transparent step-by-step execution trace showing legal rule lookup, database verification, and compliance checks for public AI assistants." dependencies=""
 */
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

export interface TraceStep {
  id: string;
  action: string;
  source: string;
  durationMs: number;
  status: "ok" | "verified";
}

const DEFAULT_STEPS: TraceStep[] = [
  { id: "t1", action: "Phân loại thủ tục hành chính", source: "CSDL Thủ tục Mẫu", durationMs: 42, status: "ok" },
  { id: "t2", action: "Đối chiếu quy định Nghị định 30/2020/NĐ-CP", source: "Kho Văn bản Pháp quy", durationMs: 85, status: "verified" },
  { id: "t3", action: "Kiểm tra điều kiện miễn lệ phí trực tuyến", source: "Thông tư 226/2016/TT-BTC", durationMs: 31, status: "ok" },
  { id: "t4", action: "Tổng hợp câu trả lời kèm trích dẫn điều khoản", source: "Gov AI Policy Guard", durationMs: 112, status: "verified" },
];

export interface ExecutionTraceProps {
  steps?: TraceStep[];
  className?: string;
}

export function ExecutionTrace({ steps = DEFAULT_STEPS, className }: ExecutionTraceProps) {
  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>Nhật ký Tra cứu Pháp lý & Minh bạch AI</CardTitle>
          <Badge variant="success" size="sm">
            4/4 xác thực
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {steps.map((step, i) => (
          <div
            key={step.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/40 px-3.5 py-2.5 text-xs"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono font-semibold text-[var(--gov-primary-soft-fg)]">0{i + 1}</span>
              <div>
                <div className="font-semibold text-[var(--gov-text)]">{step.action}</div>
                <div className="text-[var(--gov-muted)]">Nguồn: {step.source}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[var(--gov-muted)] gov-tabular">
                {step.durationMs}ms
              </span>
              <Badge size="sm" variant="success">
                {step.status === "verified" ? "Đã kiểm chứng" : "Hợp lệ"}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
