/**
 * @registry name="project-checklist" type="block" title="Mandatory Dossier Checklist" description="Interactive checklist verifying mandatory public-service documents or graduation requirements with completion progress." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { Checkbox } from "../components/checkbox";
import { Progress } from "../components/progress";

const INITIAL_CHECKS = [
  { id: "c1", label: "Tờ khai đề nghị cấp bản sao văn bằng (mẫu BM-01)", done: true },
  { id: "c2", label: "Bản sao CCCD gắn chip hoặc Định danh điện tử (SSO Mẫu)", done: true },
  { id: "c3", label: "Biên lai nộp lệ phí trực tuyến (20.000đ/bản)", done: false },
  { id: "c4", label: "Giấy ủy quyền có chứng thực (nếu nộp hộ)", done: false },
];

export interface ProjectChecklistProps {
  title?: string;
  className?: string;
}

export function ProjectChecklist({
  title = "Kiểm đếm Thành phần Hồ sơ Bắt buộc",
  className,
}: ProjectChecklistProps) {
  const [items, setItems] = React.useState(INITIAL_CHECKS);
  const doneCount = items.filter((i) => i.done).length;
  const pct = Math.round((doneCount / items.length) * 100);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3.5">
        <Progress value={pct} label={`Hoàn thiện ${doneCount}/${items.length} thành phần`} />
        <div className="space-y-2.5">
          {items.map((item) => (
            <Checkbox
              key={item.id}
              checked={item.done}
              onCheckedChange={(checked) =>
                setItems((prev) =>
                  prev.map((p) => (p.id === item.id ? { ...p, done: checked } : p)),
                )
              }
              label={item.label}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
