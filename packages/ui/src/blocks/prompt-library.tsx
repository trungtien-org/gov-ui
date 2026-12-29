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
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Kho Mẫu Công văn & Câu hỏi Tra cứu Chuẩn</CardTitle>
      </CardHeader>
      <CardContent className="grid sm:grid-cols-3 gap-3">
        {TEMPLATES.map((tpl) => (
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
              <p className="text-xs text-[var(--gov-muted)] leading-relaxed">{tpl.snippet}</p>
            </div>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(tpl.snippet);
                } catch {
                  // ignore clipboard restrictions in headless tests
                }
                setCopiedId(tpl.id);
                window.setTimeout(() => setCopiedId(null), 1500);
              }}
              className="text-left text-xs font-semibold text-[var(--gov-link)] underline underline-offset-4 cursor-pointer"
            >
              {copiedId === tpl.id ? "✓ Đã sao chép mẫu" : "Sao chép mẫu này"}
            </button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
