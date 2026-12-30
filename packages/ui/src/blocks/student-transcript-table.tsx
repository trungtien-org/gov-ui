/**
 * @registry name="student-transcript-table" type="block" title="Student Transcript Table" description="Vietnamese university credit transcript calculating 10-point scores, letter grades (A+ to F), 4.0 GPA, total credits, and academic standing in real time." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/table";

export interface TranscriptCourse {
  code: string;
  name: string;
  credits: number;
  score10: number;
}

const DEFAULT_COURSES: TranscriptCourse[] = [
  { code: "INT3306", name: "Phát triển Ứng dụng Web", credits: 3, score10: 9.2 },
  { code: "INT3401", name: "Trí tuệ Nhân tạo", credits: 3, score10: 8.6 },
  { code: "INT2204", name: "Cấu trúc Dữ liệu & Giải thuật", credits: 4, score10: 8.1 },
  { code: "MAT2034", name: "Xác suất Thống kê Ứng dụng", credits: 3, score10: 7.5 },
  { code: "PHI1006", name: "Pháp luật Đại cương", credits: 2, score10: 8.8 },
];

export function convertScoreToGpa(score10: number): { letter: string; gpa4: number } {
  if (score10 >= 9.0) return { letter: "A+", gpa4: 4.0 };
  if (score10 >= 8.5) return { letter: "A", gpa4: 3.7 };
  if (score10 >= 8.0) return { letter: "B+", gpa4: 3.5 };
  if (score10 >= 7.0) return { letter: "B", gpa4: 3.0 };
  if (score10 >= 6.5) return { letter: "C+", gpa4: 2.5 };
  if (score10 >= 5.5) return { letter: "C", gpa4: 2.0 };
  if (score10 >= 5.0) return { letter: "D+", gpa4: 1.5 };
  if (score10 >= 4.0) return { letter: "D", gpa4: 1.0 };
  return { letter: "F", gpa4: 0.0 };
}

function getStanding(gpa4: number) {
  if (gpa4 >= 3.6) return { label: "Xuất sắc", variant: "success" as const };
  if (gpa4 >= 3.2) return { label: "Giỏi", variant: "info" as const };
  if (gpa4 >= 2.5) return { label: "Khá", variant: "primary" as const };
  if (gpa4 >= 2.0) return { label: "Trung bình", variant: "warning" as const };
  return { label: "Cảnh báo học vụ", variant: "danger" as const };
}

export interface StudentTranscriptTableProps {
  studentName?: string;
  studentId?: string;
  courses?: TranscriptCourse[];
  className?: string;
}

export function StudentTranscriptTable({
  studentName = "Lê Hoàng Minh Anh",
  studentId = "23020418",
  courses = DEFAULT_COURSES,
  className,
}: StudentTranscriptTableProps) {
  const [rows, setRows] = React.useState(courses);

  const totalCredits = rows.reduce((sum, r) => sum + r.credits, 0);
  const weighted10 =
    rows.reduce((sum, r) => sum + r.score10 * r.credits, 0) / Math.max(1, totalCredits);
  const weighted4 =
    rows.reduce((sum, r) => sum + convertScoreToGpa(r.score10).gpa4 * r.credits, 0) /
    Math.max(1, totalCredits);
  const standing = getStanding(weighted4);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle>Bảng điểm Học phần Tín chỉ (Hệ 10 & Hệ 4)</CardTitle>
            <div className="text-xs text-[var(--gov-muted)] mt-0.5">
              Sinh viên: <strong>{studentName}</strong> · Mã SV:{" "}
              <span className="font-mono gov-tabular">{studentId}</span>
            </div>
          </div>
          <Badge variant={standing.variant}>Xếp loại: {standing.label}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-3">
            <div className="text-xs text-[var(--gov-muted)]">Tín chỉ tích lũy</div>
            <div className="text-xl font-mono font-semibold text-[var(--gov-text)] gov-tabular">
              {totalCredits} TC
            </div>
          </div>
          <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-3">
            <div className="text-xs text-[var(--gov-muted)]">Điểm TB hệ 10</div>
            <div className="text-xl font-mono font-semibold text-[var(--gov-text)] gov-tabular">
              {weighted10.toFixed(2)}
            </div>
          </div>
          <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-primary)]/40 bg-[var(--gov-primary-soft)] p-3">
            <div className="text-xs text-[var(--gov-primary-soft-fg)] font-semibold">GPA hệ 4.0</div>
            <div className="text-xl font-mono font-semibold text-[var(--gov-primary-soft-fg)] gov-tabular">
              {weighted4.toFixed(2)}
            </div>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mã HP</TableHead>
              <TableHead>Tên học phần</TableHead>
              <TableHead className="text-right">TC</TableHead>
              <TableHead className="text-right">Hệ 10 (thử sửa)</TableHead>
              <TableHead className="text-center">Điểm chữ</TableHead>
              <TableHead className="text-right">Hệ 4</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((course, idx) => {
              const conv = convertScoreToGpa(course.score10);
              return (
                <TableRow key={course.code}>
                  <TableCell className="font-mono font-semibold text-[var(--gov-primary-soft-fg)]">
                    {course.code}
                  </TableCell>
                  <TableCell className="font-medium">{course.name}</TableCell>
                  <TableCell className="text-right font-mono">{course.credits}</TableCell>
                  <TableCell className="text-right">
                    <input
                      type="number"
                      min={0}
                      max={10}
                      step={0.1}
                      aria-label={`Điểm hệ 10 môn ${course.name}`}
                      value={course.score10}
                      onChange={(e) => {
                        const val = Math.min(10, Math.max(0, Number(e.target.value) || 0));
                        setRows((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, score10: val } : item,
                          ),
                        );
                      }}
                      className="gov-input-surface w-16 px-2 py-1 text-right font-mono text-xs"
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge
                      size="sm"
                      variant={
                        conv.gpa4 >= 3.5
                          ? "success"
                          : conv.gpa4 >= 2.5
                            ? "info"
                            : conv.gpa4 >= 1.5
                              ? "warning"
                              : "danger"
                      }
                    >
                      {conv.letter}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold">
                    {conv.gpa4.toFixed(1)}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
