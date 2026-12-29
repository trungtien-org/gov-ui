/**
 * @registry name="check-answers" type="block" title="Check Answers Summary List (GOV.UK)" description="GOV.UK Check Answers review pattern displaying declared citizen/student data with inline Change actions before final official submission." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

export interface CheckAnswerRow {
  key: string;
  label: string;
  value: string;
}

const DEFAULT_ROWS: CheckAnswerRow[] = [
  { key: "name", label: "Họ và tên người nộp", value: "Nguyễn Minh Quang" },
  { key: "cccd", label: "Số định danh cá nhân mẫu (CCCD)", value: "000000000001" },
  { key: "procedure", label: "Thủ tục hành chính", value: "Cấp bản sao bằng tốt nghiệp đại học" },
  { key: "delivery", label: "Hình thức nhận kết quả", value: "Bản điện tử ký số CA qua Cổng DVC" },
];

export interface CheckAnswersProps {
  title?: string;
  rows?: CheckAnswerRow[];
  inlineEdit?: boolean;
  actionLabel?: string;
  saveLabel?: string;
  onChangeRow?: (key: string) => void;
  className?: string;
}

export function CheckAnswers({
  title = "Kiểm tra lại thông tin kê khai trước khi gửi",
  rows = DEFAULT_ROWS,
  inlineEdit = true,
  actionLabel = "Thay đổi",
  saveLabel = "Lưu",
  onChangeRow,
  className,
}: CheckAnswersProps) {
  const [editingKey, setEditingKey] = React.useState<string | null>(null);
  const [items, setItems] = React.useState(rows);

  React.useEffect(() => {
    setItems(rows);
  }, [rows]);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <dl className="divide-y divide-[var(--gov-border)] text-sm">
          {items.map((row) => (
            <div
              key={row.key}
              className="px-5 py-3.5 grid sm:grid-cols-[220px_1fr_auto] items-center gap-2"
            >
              <dt className="font-semibold text-[var(--gov-text)]">{row.label}</dt>
              <dd className="text-[var(--gov-text)] min-w-0">
                {inlineEdit && editingKey === row.key ? (
                  <input
                    type="text"
                    aria-label={row.label}
                    value={row.value}
                    onChange={(e) =>
                      setItems((prev) =>
                        prev.map((r) => (r.key === row.key ? { ...r, value: e.target.value } : r)),
                      )
                    }
                    className="gov-input-surface h-8 px-2.5 text-sm w-full"
                  />
                ) : (
                  row.value
                )}
              </dd>
              <div>
                <button
                  type="button"
                  onClick={() => {
                    onChangeRow?.(row.key);
                    if (inlineEdit) {
                      setEditingKey((cur) => (cur === row.key ? null : row.key));
                    }
                  }}
                  className="text-xs font-semibold text-[var(--gov-link)] underline underline-offset-4 cursor-pointer"
                >
                  {inlineEdit && editingKey === row.key ? saveLabel : actionLabel}
                  <span className="sr-only"> {row.label}</span>
                </button>
              </div>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
