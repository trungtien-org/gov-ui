/**
 * @registry name="data-flow" type="block" title="ISO / One-Stop Data Flow" description="Interactive ISO 9001 and One-Stop Public Service workflow diagram illustrating SLA steps, actors, and routing transitions." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

export interface FlowStage {
  id: string;
  step: string;
  role: string;
  sla: string;
  detail: string;
}

const DEFAULT_STAGES: FlowStage[] = [
  { id: "f1", step: "1. Tiếp nhận DVC4", role: "Cổng DVC / SSO Mẫu", sla: "Tự động · 24/7", detail: "Kiểm tra tự động thành phần hồ sơ số và cấp mã biên nhận." },
  { id: "f2", step: "2. Thẩm định hồ sơ", role: "Chuyên viên thụ lý", sla: "08 giờ làm việc", detail: "Đối chiếu dữ liệu mẫu & sổ gốc đào tạo." },
  { id: "f3", step: "3. Trình ký số CA", role: "Lãnh đạo đơn vị", sla: "04 giờ làm việc", detail: "Phê duyệt và ký số qua Tổ chức Chứng thực Số Mẫu (Demo-CA)." },
  { id: "f4", step: "4. Ban hành & Lưu VT", role: "Văn thư điện tử", sla: "02 giờ làm việc", detail: "Cấp số Nghị định 30, đóng dấu số và trả kết quả về kho công dân." },
];

export interface DataFlowProps {
  stages?: FlowStage[];
  className?: string;
}

export function DataFlow({ stages = DEFAULT_STAGES, className }: DataFlowProps) {
  const [activeId, setActiveId] = React.useState(stages[0]?.id);
  const active = stages.find((s) => s.id === activeId) ?? stages[0];

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Sơ đồ Quy trình ISO 9001 / Một cửa Điện tử</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {stages.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setActiveId(st.id)}
              className={cn(
                "text-left p-3.5 rounded-[var(--gov-radius-sm)] border cursor-pointer transition-colors relative",
                st.id === active.id
                  ? "border-[var(--gov-primary)] bg-[var(--gov-primary-soft)]"
                  : "border-[var(--gov-border)] bg-[var(--gov-surface)] hover:bg-[var(--gov-surface-alt)]",
              )}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <Badge size="sm" variant={st.id === active.id ? "primary" : "default"}>
                  B{idx + 1}
                </Badge>
                <span className="text-[0.6875rem] font-mono text-[var(--gov-muted)]">{st.sla}</span>
              </div>
              <div className="text-sm font-semibold text-[var(--gov-text)]">{st.step}</div>
              <div className="text-xs text-[var(--gov-muted)] mt-0.5">{st.role}</div>
            </button>
          ))}
        </div>
        <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-3.5 text-sm">
          <div className="font-semibold text-[var(--gov-primary-soft-fg)]">
            {active.step} — {active.role} ({active.sla})
          </div>
          <p className="text-xs text-[var(--gov-muted)] mt-1 leading-relaxed">{active.detail}</p>
        </div>
      </CardContent>
    </Card>
  );
}
