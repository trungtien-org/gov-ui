/**
 * @registry name="audio-notice-player" type="block" title="Accessible Audio Notice Player" description="Assistive audio bulletin reader supporting visually impaired citizens with play/pause, speed control, and synchronized transcript." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { AudioReadIcon } from "../icons/GovIcon";

export interface AudioNoticePlayerProps {
  title?: string;
  transcript?: string;
  className?: string;
}

export function AudioNoticePlayer({
  title = "Bản tin Đọc tự động — Hướng dẫn Nộp Hồ sơ Dịch vụ công Mức độ 4",
  transcript = "Công dân sử dụng tài khoản định danh điện tử VNeID mức 2 để nộp hồ sơ trực tuyến 24 giờ trên 7 ngày. Kết quả có chữ ký số cơ quan có giá trị pháp lý tương đương bản giấy theo Nghị định 30.",
  className,
}: AudioNoticePlayerProps) {
  const [playing, setPlaying] = React.useState(false);
  const [rate, setRate] = React.useState(1);
  const [progress, setProgress] = React.useState(24);

  React.useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 4));
    }, 500);
    return () => window.clearInterval(id);
  }, [playing]);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AudioReadIcon size={18} className="text-[var(--gov-primary)]" />
            <CardTitle>{title}</CardTitle>
          </div>
          <Badge variant="info" size="sm">
            Hỗ trợ khiếm thị
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="primary" size="sm" onClick={() => setPlaying((p) => !p)}>
            {playing ? "❚❚ Tạm dừng đọc" : "▶ Nghe thông báo"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setRate((r) => (r === 1 ? 1.25 : r === 1.25 ? 0.85 : 1))}
          >
            Tốc độ: {rate}x
          </Button>
          <div className="flex-1 min-w-[140px] h-2 rounded-full bg-[var(--gov-surface-alt)] border border-[var(--gov-border)] overflow-hidden">
            <div
              className="h-full bg-[var(--gov-primary)] transition-[width] duration-[var(--gov-dur-slow)] ease-[var(--gov-ease-out)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs font-mono text-[var(--gov-muted)] gov-tabular">{progress}%</span>
        </div>
        <p className="text-xs text-[var(--gov-muted)] leading-relaxed border-l-2 border-[var(--gov-primary)] pl-3">
          <strong>Bản văn đồng bộ:</strong> {transcript}
        </p>
      </CardContent>
    </Card>
  );
}
