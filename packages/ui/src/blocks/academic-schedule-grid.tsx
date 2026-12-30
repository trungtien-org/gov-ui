/**
 * @registry name="academic-schedule-grid" type="block" title="Academic Schedule Grid" description="University weekly timetable and exam schedule organized by period, room, course code, and lecturer with Teaching/Exam view switcher." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { ToggleGroup } from "../components/toggle-group";

export interface ScheduleSession {
  id: string;
  day: "T2" | "T3" | "T4" | "T5" | "T6" | "T7";
  period: string;
  courseCode: string;
  courseName: string;
  room: string;
  lecturer: string;
  kind: "lecture" | "lab" | "exam";
}

const DEFAULT_SESSIONS: ScheduleSession[] = [
  {
    id: "s1",
    day: "T2",
    period: "Tiết 1–3 (07:00)",
    courseCode: "INT3306",
    courseName: "Phát triển Ứng dụng Web",
    room: "G2-304",
    lecturer: "TS. Lê Quang Minh",
    kind: "lecture",
  },
  {
    id: "s2",
    day: "T3",
    period: "Tiết 4–6 (09:45)",
    courseCode: "INT3401",
    courseName: "Trí tuệ Nhân tạo",
    room: "E3-201",
    lecturer: "PGS.TS. Phạm Bảo Sơn",
    kind: "lecture",
  },
  {
    id: "s3",
    day: "T4",
    period: "Tiết 7–9 (13:00)",
    courseCode: "INT3306-TH",
    courseName: "Thực hành Ứng dụng Web",
    room: "PM-402",
    lecturer: "ThS. Nguyễn Thu Trang",
    kind: "lab",
  },
  {
    id: "s4",
    day: "T5",
    period: "Tiết 1–3 (07:00)",
    courseCode: "MAT2034",
    courseName: "Xác suất Thống kê Ứng dụng",
    room: "GĐ2-105",
    lecturer: "TS. Vũ Hoàng Yến",
    kind: "lecture",
  },
  {
    id: "s5",
    day: "T6",
    period: "Tiết 7–8 (13:30)",
    courseCode: "INT3401-EXAM",
    courseName: "Thi cuối kỳ: Trí tuệ Nhân tạo",
    room: "Hội trường 10/12",
    lecturer: "Hội đồng thi Khoa CNTT",
    kind: "exam",
  },
];

const DAYS: Array<ScheduleSession["day"]> = ["T2", "T3", "T4", "T5", "T6", "T7"];

export interface AcademicScheduleGridProps {
  semester?: string;
  sessions?: ScheduleSession[];
  className?: string;
}

export function AcademicScheduleGrid({
  semester = "Học kỳ I — Năm học 2026–2027 (Tuần 15)",
  sessions = DEFAULT_SESSIONS,
  className,
}: AcademicScheduleGridProps) {
  const [filter, setFilter] = React.useState("all");

  const visible = sessions.filter((s) =>
    filter === "all" ? true : filter === "exam" ? s.kind === "exam" : s.kind !== "exam",
  );

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle>Thời khóa biểu & Lịch thi Đại học</CardTitle>
            <div className="text-xs text-[var(--gov-muted)] mt-0.5">{semester}</div>
          </div>
          <ToggleGroup
            value={filter}
            onValueChange={setFilter}
            ariaLabel="Chế độ xem lịch"
            options={[
              { value: "all", label: "Tất cả" },
              { value: "class", label: "Lịch học" },
              { value: "exam", label: "Lịch thi" },
            ]}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DAYS.map((day) => {
            const items = visible.filter((s) => s.day === day);
            return (
              <div
                key={day}
                className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/40 p-3 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between border-b border-[var(--gov-border)] pb-1.5">
                  <span className="text-xs font-semibold uppercase text-[var(--gov-primary-soft-fg)]">
                    Thứ {day.slice(1)}
                  </span>
                  <span className="text-[0.6875rem] font-mono text-[var(--gov-muted)]">
                    {items.length} ca
                  </span>
                </div>
                {items.length === 0 ? (
                  <div className="py-4 text-center text-xs text-[var(--gov-muted)]">
                    Không có lịch học / thi
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)] p-2.5 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-mono text-[0.6875rem] font-semibold text-[var(--gov-primary-soft-fg)]">
                          {item.courseCode}
                        </span>
                        <Badge
                          size="sm"
                          variant={
                            item.kind === "exam"
                              ? "danger"
                              : item.kind === "lab"
                                ? "info"
                                : "default"
                          }
                        >
                          {item.kind === "exam"
                            ? "Lịch thi"
                            : item.kind === "lab"
                              ? "Thực hành"
                              : "Lý thuyết"}
                        </Badge>
                      </div>
                      <div className="text-xs font-semibold text-[var(--gov-text)] leading-snug">
                        {item.courseName}
                      </div>
                      <div className="text-[0.6875rem] text-[var(--gov-muted)] gov-tabular">
                        {item.period} · Phòng <strong>{item.room}</strong>
                      </div>
                      <div className="text-[0.6875rem] text-[var(--gov-muted)]">
                        GV: {item.lecturer}
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
