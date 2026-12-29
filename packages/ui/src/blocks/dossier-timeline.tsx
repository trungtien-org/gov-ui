/**
 * @registry name="dossier-timeline" type="block" title="Dossier Timeline" description="Official vertical routing history for administrative dispatches and student dossiers (Receive, Process, Sign, Issue)." dependencies=""
 */
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

export interface DossierTimelineEvent {
  id: string;
  stage: string;
  actor: string;
  timestamp: string;
  note: string;
  status: "done" | "active" | "pending";
}

const DEFAULT_EVENTS: DossierTimelineEvent[] = [
  {
    id: "1",
    stage: "Tiếp nhận hồ sơ trực tuyến",
    actor: "Bộ phận Một cửa điện tử",
    timestamp: "27/12/2026 · 09:14",
    note: "Hồ sơ H29.26-004821 đầy đủ thành phần, cấp phiếu hẹn điện tử.",
    status: "done",
  },
  {
    id: "2",
    stage: "Phân công chuyên viên thụ lý",
    actor: "Chuyên viên Lê Thu Hà — Phòng Đào tạo",
    timestamp: "27/12/2026 · 14:05",
    note: "Đã đối chiếu sổ gốc cấp bằng khóa K64, dự thảo bản sao đạt yêu cầu.",
    status: "done",
  },
  {
    id: "3",
    stage: "Trình Lãnh đạo phê duyệt & Ký số CA",
    actor: "PGS.TS. Trần Văn Hải — Phó Hiệu trưởng",
    timestamp: "29/12/2026 · 08:30",
    note: "Đang chờ xác thực chữ ký số Ban Cơ yếu Chính phủ.",
    status: "active",
  },
  {
    id: "4",
    stage: "Đóng dấu văn thư & Trả kết quả",
    actor: "Văn thư cơ quan",
    timestamp: "Dự kiến 30/12/2026",
    note: "Phát hành bản điện tử lên Cổng DVC và gửi bưu chính công ích nếu yêu cầu.",
    status: "pending",
  },
];

export interface DossierTimelineProps {
  title?: string;
  events?: DossierTimelineEvent[];
  className?: string;
}

export function DossierTimeline({
  title = "Lịch sử Luân chuyển Hồ sơ / Văn bản",
  events = DEFAULT_EVENTS,
  className,
}: DossierTimelineProps) {
  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="relative border-l-2 border-[var(--gov-border-strong)] ml-2.5 space-y-5">
          {events.map((ev) => (
            <li key={ev.id} className="pl-5 relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-[var(--gov-surface)]",
                  ev.status === "done"
                    ? "bg-[var(--gov-success)]"
                    : ev.status === "active"
                      ? "bg-[var(--gov-primary)] ring-4 ring-[var(--gov-primary)]/20"
                      : "bg-[var(--gov-border-strong)]",
                )}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-semibold text-[var(--gov-text)]">{ev.stage}</div>
                <Badge
                  size="sm"
                  variant={
                    ev.status === "done"
                      ? "success"
                      : ev.status === "active"
                        ? "primary"
                        : "default"
                  }
                >
                  {ev.status === "done"
                    ? "Hoàn thành"
                    : ev.status === "active"
                      ? "Đang xử lý"
                      : "Chờ thực hiện"}
                </Badge>
              </div>
              <div className="text-xs text-[var(--gov-muted)] mt-0.5 flex flex-wrap gap-x-3">
                <span className="font-semibold text-[var(--gov-text)]">{ev.actor}</span>
                <span className="font-mono gov-tabular">{ev.timestamp}</span>
              </div>
              <p className="text-xs text-[var(--gov-muted)] mt-1 leading-relaxed">{ev.note}</p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
