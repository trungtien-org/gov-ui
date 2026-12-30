/**
 * @registry name="leaderboard" type="block" title="PAR Index & Faculty Leaderboard" description="Public Administration Reform (PAR Index) and Faculty/Institute performance ranking table with proportional score bars." dependencies=""
 */
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  tag: string;
}

const DEFAULT_ENTRIES: LeaderboardEntry[] = [
  { rank: 1, name: "Khoa Công nghệ — ĐH Minh họa (MHU)", score: 94.8, tag: "Xuất sắc" },
  { rank: 2, name: "Văn phòng Sở Hành chính Mẫu A", score: 93.2, tag: "Top PAR" },
  { rank: 3, name: "Trung tâm Chuyển đổi số Mẫu B", score: 91.6, tag: "Đúng hạn 99%" },
  { rank: 4, name: "Khoa Kinh tế & Quản lý Công (Mẫu)", score: 89.4, tag: "Tốt" },
];

export interface LeaderboardProps {
  title?: string;
  entries?: LeaderboardEntry[];
  className?: string;
}

export function Leaderboard({
  title = "Bảng xếp hạng Chỉ số Cải cách Hành chính (PAR Index)",
  entries = DEFAULT_ENTRIES,
  className,
}: LeaderboardProps) {
  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.rank}
            className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/40 p-3 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-6 w-6 rounded-[var(--gov-radius-sm)] bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] font-mono text-xs font-semibold inline-flex items-center justify-center shrink-0">
                  {entry.rank}
                </span>
                <span className="text-sm font-semibold text-[var(--gov-text)] truncate">
                  {entry.name}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge size="sm" variant="info">
                  {entry.tag}
                </Badge>
                <span className="font-mono text-sm font-semibold text-[var(--gov-primary-soft-fg)] gov-tabular">
                  {entry.score.toFixed(1)}
                </span>
              </div>
            </div>
            <div className="h-2 w-full rounded-full bg-[var(--gov-border)]/50 overflow-hidden">
              <div
                className="h-full bg-[var(--gov-primary)]"
                style={{ width: `${Math.min(100, entry.score)}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
