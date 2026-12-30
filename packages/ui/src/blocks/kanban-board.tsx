/**
 * @registry name="kanban-board" type="block" title="Dossier Kanban Board" description="Interactive multi-column dossier and dispatch processing board allowing officials to advance items across workflow stages." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

type StageKey = "inbox" | "review" | "signed";

interface KanbanItem {
  id: string;
  code: string;
  title: string;
  stage: StageKey;
  urgent?: boolean;
}

const INITIAL_ITEMS: KanbanItem[] = [
  { id: "k1", code: "H29-04821", title: "Cấp bản sao bằng tốt nghiệp K64", stage: "inbox", urgent: true },
  { id: "k2", code: "CV-1042", title: "Đề xuất trang bị phòng máy thực hành G2", stage: "inbox" },
  { id: "k3", code: "QD-428", title: "Quy chuẩn Giao diện Cổng thông tin", stage: "review", urgent: true },
  { id: "k4", code: "TB-108", title: "Thông báo mở cổng đăng ký học phần", stage: "signed" },
];

const COLUMNS: Array<{ key: StageKey; label: string }> = [
  { key: "inbox", label: "Tiếp nhận mới" },
  { key: "review", label: "Đang thẩm định / Trình ký" },
  { key: "signed", label: "Đã ký số & Ban hành" },
];

export interface KanbanBoardProps {
  className?: string;
}

export function KanbanBoard({ className }: KanbanBoardProps) {
  const [items, setItems] = React.useState<KanbanItem[]>(INITIAL_ITEMS);

  const advance = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next: StageKey =
          item.stage === "inbox" ? "review" : item.stage === "review" ? "signed" : "inbox";
        return { ...item, stage: next };
      }),
    );
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Bảng Tiến độ Xử lý Hồ sơ & Công văn (QLVB)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-3.5">
          {COLUMNS.map((col) => {
            const colItems = items.filter((i) => i.stage === col.key);
            return (
              <div
                key={col.key}
                className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-3 space-y-2.5"
              >
                <div className="flex items-center justify-between border-b border-[var(--gov-border)] pb-2">
                  <span className="text-xs font-semibold uppercase text-[var(--gov-text)]">
                    {col.label}
                  </span>
                  <Badge size="sm" variant="outline">
                    {colItems.length}
                  </Badge>
                </div>
                <div className="space-y-2">
                  {colItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)] p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--gov-primary-soft-fg)]">
                          {item.code}
                        </span>
                        {item.urgent && (
                          <Badge size="sm" variant="danger">
                            Khẩn
                          </Badge>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-[var(--gov-text)] leading-snug">
                        {item.title}
                      </div>
                      <button
                        type="button"
                        onClick={() => advance(item.id)}
                        className="text-[0.6875rem] font-semibold text-[var(--gov-link)] underline underline-offset-2 cursor-pointer"
                      >
                        {item.stage === "signed" ? "↺ Mở lại" : "Chuyển bước kế →"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
