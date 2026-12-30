/**
 * @registry name="prompt-library" type="block" title="Administrative Prompt & Dispatch Template Library" description="Reusable template catalog for drafting Decree 30 official dispatches, academic petitions, and citizen guidance queries." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

const TEMPLATES = [
  {
    id: "p1",
    category: "Nghị định 30",
    title: "Dự thảo Công văn đề nghị phối hợp công tác",
    snippet: "Kính gửi [Tên cơ quan], căn cứ kế hoạch công tác năm 2026, đề nghị Quý đơn vị phối hợp...",
  },
  {
    id: "p2",
    category: "Đào tạo Đại học",
    title: "Đơn xin bảo lưu kết quả học tập",
    snippet: "Kính gửi Ban Giám hiệu và Phòng Đào tạo, tôi là sinh viên khóa K68 mã số...",
  },
  {
    id: "p3",
    category: "Dịch vụ công",
    title: "Hướng dẫn thành phần hồ sơ CT07",
    snippet: "Liệt kê đầy đủ giấy tờ, mức lệ phí và thời hạn giải quyết xác nhận cư trú trực tuyến...",
  },
];

export interface PromptLibraryProps {
  className?: string;
}

export function PromptLibrary({ className }: PromptLibraryProps) {
  const [feedback, setFeedback] = React.useState<{ id: string; status: "copied" | "error" } | null>(null);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (id: string, snippet: string) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(snippet);
      setFeedback({ id, status: "copied" });
      timerRef.current = window.setTimeout(() => setFeedback(null), 1800);
    } catch {
      setFeedback({ id, status: "error" });
    }
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Kho Mẫu Công văn & Câu hỏi Tra cứu Chuẩn</CardTitle>
      </CardHeader>
      <CardContent className="grid sm:grid-cols-3 gap-3">
        {TEMPLATES.map((tpl) => {
          const isCopied = feedback?.id === tpl.id && feedback.status === "copied";
          const isError = feedback?.id === tpl.id && feedback.status === "error";
          return (
            <div
              key={tpl.id}
              className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/40 p-3.5 flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1.5">
                <Badge size="sm" variant="info">
                  {tpl.category}
                </Badge>
                <div className="text-sm font-semibold text-[var(--gov-text)] leading-snug">
                  {tpl.title}
                </div>
                <p className="text-xs text-[var(--gov-muted)] leading-relaxed select-all">{tpl.snippet}</p>
              </div>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleCopy(tpl.id, tpl.snippet)}
                  className="text-left text-xs font-semibold text-[var(--gov-link)] underline underline-offset-4 cursor-pointer"
                >
                  {isCopied
                    ? "✓ Đã sao chép mẫu"
                    : isError
                      ? "Thử sao chép lại"
                      : "Sao chép mẫu này"}
                </button>
                {isError && (
                  <p role="status" className="text-[0.6875rem] text-[var(--gov-danger-fg)] leading-snug">
                    Không thể sao chép tự động — hãy chọn đoạn mẫu phía trên để chép tay.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
