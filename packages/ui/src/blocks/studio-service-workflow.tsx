/**
 * @registry name="studio-service-workflow" type="block" title="One-Stop Public Service Workflow Studio" description="Interactive builder for configuring public-service procedure steps, mandatory dossier checklists, SLA deadlines, and exporting live JSON/JSX specs." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { CodeBlock } from "../components/code-block";
import { FormField } from "../components/form-field";
import { Input } from "../components/input";
import { Slider } from "../components/slider";

export interface ServiceWorkflowStudioProps {
  className?: string;
}

export function ServiceWorkflowStudio({ className }: ServiceWorkflowStudioProps) {
  const [name, setName] = React.useState("Cấp bản sao văn bằng, chứng chỉ từ sổ gốc");
  const [code, setCode] = React.useState("1.004922.H29");
  const [slaDays, setSlaDays] = React.useState(2);
  const [fee, setFee] = React.useState("20.000 ₫/bản");
  const [steps, setSteps] = React.useState([
    "Tiếp nhận hồ sơ trực tuyến qua Định danh điện tử (SSO Mẫu)",
    "Phòng Đào tạo đối chiếu sổ gốc",
    "Lãnh đạo phê duyệt & ký số CA",
    "Văn thư trả kết quả điện tử",
  ]);
  const [newStep, setNewStep] = React.useState("");

  const spec = {
    procedureCode: code,
    name,
    serviceLevel: 4,
    slaWorkingDays: slaDays,
    fee,
    steps,
  };

  return (
    <div className={cn("grid lg:grid-cols-2 gap-5 items-start", className)}>
      <Card>
        <CardHeader shaded>
          <CardTitle>Trình Dựng Quy trình Một cửa & Hồ sơ DVC</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <FormField htmlFor="wf-code" label="Mã TTHC Mẫu">
              <Input
                id="wf-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="font-mono text-xs"
              />
            </FormField>
            <FormField htmlFor="wf-fee" label="Lệ phí quy định">
              <Input id="wf-fee" value={fee} onChange={(e) => setFee(e.target.value)} />
            </FormField>
          </div>
          <FormField htmlFor="wf-name" label="Tên thủ tục hành chính">
            <Input id="wf-name" value={name} onChange={(e) => setName(e.target.value)} />
          </FormField>
          <Slider
            label="Thời hạn giải quyết (SLA)"
            min={1}
            max={15}
            value={slaDays}
            unit=" ngày làm việc"
            onValueChange={setSlaDays}
          />
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[var(--gov-text)]">
              Các bước luân chuyển ({steps.length} bước)
            </div>
            <ol className="space-y-1.5">
              {steps.map((s, idx) => (
                <li
                  key={`${s}-${idx}`}
                  className="flex items-center justify-between gap-2 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 px-3 py-1.5 text-xs"
                >
                  <span>
                    <strong className="font-mono text-[var(--gov-primary-soft-fg)]">B{idx + 1}.</strong> {s}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSteps((prev) => prev.filter((_, i) => i !== idx))}
                    className="text-[var(--gov-danger)] font-semibold cursor-pointer"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ol>
            <div className="flex gap-2">
              <Input
                aria-label="Thêm bước mới"
                value={newStep}
                onChange={(e) => setNewStep(e.target.value)}
                placeholder="Thêm bước thẩm định mới..."
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const clean = newStep.trim();
                  if (!clean) return;
                  setSteps((prev) => [...prev, clean]);
                  setNewStep("");
                }}
              >
                + Thêm
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader shaded>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Xem trước Thẻ Quy trình Công khai</CardTitle>
              <Badge variant="success" size="sm">
                Mức độ 4 · {slaDays} ngày
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="font-mono text-xs text-[var(--gov-primary-soft-fg)] font-semibold">{code}</div>
            <div className="text-base font-semibold text-[var(--gov-text)]">{name}</div>
            <div className="text-xs text-[var(--gov-muted)]">Lệ phí: {fee}</div>
            <div className="grid sm:grid-cols-2 gap-2 pt-1">
              {steps.map((s, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/40 text-xs"
                >
                  <span className="font-mono font-semibold text-[var(--gov-primary-soft-fg)] mr-1.5">
                    0{idx + 1}
                  </span>
                  {s}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <CodeBlock title="procedure-workflow.json" language="json" code={JSON.stringify(spec, null, 2)} />
      </div>
    </div>
  );
}
